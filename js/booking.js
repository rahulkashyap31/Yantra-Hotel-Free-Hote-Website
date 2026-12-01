/**
 * Yantra Hotels — Fully Functional Client-Side Booking & Availability Engine
 * Handles date validation, overlapping reservation checks, pricing calculation,
 * promo codes, favorites, room comparison, and localStorage persistence.
 */

window.YantraBooking = (function () {
  "use strict";

  const STORAGE_BOOKINGS = "yantra_hotels_bookings_v1";
  const STORAGE_FAVORITES = "yantra_hotels_favorites_v1";
  const STORAGE_COMPARE = "yantra_hotels_compare_v1";

  /* --------------------------------------------------------------------------
     SAFE DATE HELPERS (Local timezone safe — avoids off-by-one UTC bugs)
     -------------------------------------------------------------------------- */
  function formatDateYMD(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function parseYMD(ymd) {
    if (!ymd || !/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return null;
    const [y, m, d] = ymd.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;
    return dt;
  }

  function getDefaultDates() {
    const today = new Date();
    const checkInDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
    const checkOutDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 3);
    return {
      today: formatDateYMD(today),
      checkIn: formatDateYMD(checkInDate),
      checkOut: formatDateYMD(checkOutDate)
    };
  }

  function calculateNights(checkInStr, checkOutStr) {
    const d1 = parseYMD(checkInStr);
    const d2 = parseYMD(checkOutStr);
    if (!d1 || !d2) return 0;
    const diff = Math.round((d2.getTime() - d1.getTime()) / 86400000);
    return diff > 0 ? diff : 0;
  }

  function formatDisplayDate(ymd) {
    const dt = parseYMD(ymd);
    if (!dt) return ymd || "";
    return dt.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  /* --------------------------------------------------------------------------
     BOOKING PERSISTENCE & AVAILABILITY ENGINE
     -------------------------------------------------------------------------- */
  function getBookings() {
    try {
      const raw = localStorage.getItem(STORAGE_BOOKINGS);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  function saveBookings(list) {
    localStorage.setItem(STORAGE_BOOKINGS, JSON.stringify(list));
  }

  function isRoomAvailable(roomId, checkInStr, checkOutStr) {
    const nights = calculateNights(checkInStr, checkOutStr);
    if (nights <= 0) return { available: false, reason: "Check-out date must be after check-in date." };

    const newIn = parseYMD(checkInStr).getTime();
    const newOut = parseYMD(checkOutStr).getTime();
    const todayStart = parseYMD(formatDateYMD(new Date())).getTime();

    if (newIn < todayStart) {
      return { available: false, reason: "Check-in date cannot be in the past." };
    }

    const activeBookings = getBookings().filter(
      (b) => b.status === "Confirmed" && b.roomId === roomId
    );

    for (const b of activeBookings) {
      const bIn = parseYMD(b.checkIn)?.getTime();
      const bOut = parseYMD(b.checkOut)?.getTime();
      if (bIn && bOut && bIn < newOut && newIn < bOut) {
        return {
          available: false,
          reason: `Already reserved (${formatDisplayDate(b.checkIn)} – ${formatDisplayDate(b.checkOut)}, Ref: ${b.ref}). Choose other dates or another suite.`
        };
      }
    }

    return { available: true, reason: "Available for your selected dates." };
  }

  /* --------------------------------------------------------------------------
     PRICING & PROMO CALCULATOR
     -------------------------------------------------------------------------- */
  const ADDON_RATES = {
    breakfast: { label: "Artisanal Breakfast ($25/night)", type: "per_night", price: 25 },
    airport: { label: "Private Airport Chauffeur ($45)", type: "flat", price: 45 },
    spa: { label: "Yantra Hydro-Spa Pass ($80)", type: "flat", price: 80 }
  };

  function resolvePromo(code) {
    const clean = (code || "").trim().toUpperCase();
    if (!clean) return null;
    const found = (window.YANTRA_DATA?.offers || []).find(
      (o) => o.code.toUpperCase() === clean
    );
    return found || null;
  }

  function computeQuote({ room, checkIn, checkOut, adults = 1, children = 0, addons = [], promoCode = "" }) {
    const nights = calculateNights(checkIn, checkOut);
    if (!room || nights <= 0) {
      return { valid: false, nights: 0, baseSubtotal: 0, addonsTotal: 0, discountAmount: 0, taxAmount: 0, grandTotal: 0 };
    }

    const baseSubtotal = room.price * nights;
    let addonsTotal = 0;
    const addonLabels = [];

    addons.forEach((key) => {
      const def = ADDON_RATES[key];
      if (!def) return;
      const cost = def.type === "per_night" ? def.price * nights : def.price;
      addonsTotal += cost;
      addonLabels.push(def.label);
    });

    const promo = resolvePromo(promoCode);
    const discountPercent = promo ? promo.discountPercent : 0;
    const discountAmount = Math.round((baseSubtotal * discountPercent) / 100);
    const taxable = Math.max(0, baseSubtotal - discountAmount + addonsTotal);
    const taxAmount = Math.round(taxable * 0.12);
    const grandTotal = taxable + taxAmount;

    const totalGuests = Number(adults) + Number(children);
    const capacityMax = room.maxAdults + room.maxChildren;

    return {
      valid: true,
      nights,
      nightlyRate: room.price,
      baseSubtotal,
      addonsTotal,
      addonLabels,
      promoApplied: promo ? promo.code : "",
      discountPercent,
      discountAmount,
      taxAmount,
      grandTotal,
      capacityWarning:
        totalGuests > capacityMax
          ? `Note: ${room.title} comfortably accommodates up to ${capacityMax} guests.`
          : ""
    };
  }

  function createBooking(payload) {
    const room = (window.YANTRA_DATA?.rooms || []).find((r) => r.id === payload.roomId);
    if (!room) return { ok: false, error: "Selected room was not found." };

    if (!payload.guestName || !payload.guestEmail || !payload.guestPhone) {
      return { ok: false, error: "Please enter your full name, email, and phone number." };
    }

    const avail = isRoomAvailable(room.id, payload.checkIn, payload.checkOut);
    if (!avail.available) {
      return { ok: false, error: avail.reason };
    }

    const quote = computeQuote({
      room,
      checkIn: payload.checkIn,
      checkOut: payload.checkOut,
      adults: payload.adults,
      children: payload.children,
      addons: payload.addons || [],
      promoCode: payload.promoCode || ""
    });

    if (!quote.valid) {
      return { ok: false, error: "Invalid stay dates selected." };
    }

    const ref = `YH-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const booking = {
      ref,
      status: "Confirmed",
      createdAt: new Date().toISOString(),
      roomId: room.id,
      roomTitle: room.title,
      roomImage: room.images[0],
      location: room.location,
      checkIn: payload.checkIn,
      checkOut: payload.checkOut,
      nights: quote.nights,
      adults: Number(payload.adults || 1),
      children: Number(payload.children || 0),
      infants: Number(payload.infants || 0),
      guestName: payload.guestName.trim(),
      guestEmail: payload.guestEmail.trim(),
      guestPhone: payload.guestPhone.trim(),
      specialRequests: (payload.specialRequests || "").trim(),
      promoApplied: quote.promoApplied,
      addons: quote.addonLabels,
      baseSubtotal: quote.baseSubtotal,
      discountAmount: quote.discountAmount,
      addonsTotal: quote.addonsTotal,
      taxAmount: quote.taxAmount,
      grandTotal: quote.grandTotal
    };

    const all = getBookings();
    all.unshift(booking);
    saveBookings(all);

    return { ok: true, booking };
  }

  function cancelBooking(ref) {
    const all = getBookings();
    const updated = all.map((b) => (b.ref === ref ? { ...b, status: "Cancelled" } : b));
    saveBookings(updated);
    return updated;
  }

  /* --------------------------------------------------------------------------
     FAVORITES & COMPARE HELPERS
     -------------------------------------------------------------------------- */
  function getFavorites() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_FAVORITES) || "[]");
    } catch {
      return [];
    }
  }

  function toggleFavorite(roomId) {
    const list = getFavorites();
    const idx = list.indexOf(roomId);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(roomId);
    localStorage.setItem(STORAGE_FAVORITES, JSON.stringify(list));
    return list;
  }

  function getCompareList() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_COMPARE) || "[]");
    } catch {
      return [];
    }
  }

  function toggleCompare(roomId) {
    let list = getCompareList();
    const idx = list.indexOf(roomId);
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      if (list.length >= 3) list = list.slice(1);
      list.push(roomId);
    }
    localStorage.setItem(STORAGE_COMPARE, JSON.stringify(list));
    return list;
  }

  /* --------------------------------------------------------------------------
     WHATSAPP CONCIERGE BRIDGE (Optional 1-click WhatsApp summary)
     -------------------------------------------------------------------------- */
  function buildWhatsAppLink(text) {
    const phone = (window.YANTRA_CONFIG?.whatsappNumber || "919557961806").replace(/\D/g, "");
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  }

  return {
    getDefaultDates,
    parseYMD,
    calculateNights,
    formatDisplayDate,
    getBookings,
    isRoomAvailable,
    resolvePromo,
    computeQuote,
    createBooking,
    cancelBooking,
    getFavorites,
    toggleFavorite,
    getCompareList,
    toggleCompare,
    buildWhatsAppLink
  };
})();
