/**
 * Yantra Hotels — Shared Chrome (Header, Theme Switcher, Developer Popup, Pre-Footer, Footer)
 * Keeps navigation, dark/light theme persistence, booking badge, and footer consistent across all pages.
 */

(function () {
  const savedTheme = localStorage.getItem("yantra_theme_v1") || "light";
  if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  }
})();

window.YantraUI = (function () {
  "use strict";

  const THEME_KEY = "yantra_theme_v1";
  const DEV_POPUP_SEEN_KEY = "yantra_dev_popup_seen_v1";

  const NAV_ITEMS = [
    { key: "home", label: "Home", href: "./index.html" },
    { key: "rooms", label: "Rooms & Suites", href: "./rooms.html" },
    { key: "about", label: "About", href: "./about.html" },
    { key: "amenities", label: "Amenities", href: "./amenities.html" },
    { key: "offers", label: "Offers", href: "./offers.html" },
    { key: "faqs", label: "FAQs", href: "./faqs.html" },
    { key: "blog", label: "Blog", href: "./blog.html" },
    { key: "contact", label: "Contact", href: "./contact.html" }
  ];

  const LOGO_SVG = `
    <svg width="36" height="36" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="36" height="36" rx="8" fill="#148992"/>
      <path d="M12 11l8 10 8-10" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M20 21v9" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
      <circle cx="20" cy="10" r="2.2" fill="#FAEDCB"/>
    </svg>`;

  const SUN_SVG = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
  const MOON_SVG = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;

  function getActiveBookingCount() {
    if (!window.YantraBooking) return 0;
    return window.YantraBooking.getBookings().filter((b) => b.status === "Confirmed").length;
  }

  function isDark() {
    return document.documentElement.getAttribute("data-theme") === "dark";
  }

  function applyTheme(theme) {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    localStorage.setItem(THEME_KEY, theme);

    const btn = document.getElementById("themeToggleBtn");
    if (btn) {
      btn.innerHTML = theme === "dark" ? SUN_SVG : MOON_SVG;
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode");
      btn.title = theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
    }
    const mobileBtn = document.getElementById("mobileThemeToggleBtn");
    if (mobileBtn) {
      mobileBtn.textContent = theme === "dark" ? "Switch to Light Theme ☀" : "Switch to Dark Theme 🌙";
    }
  }

  function toggleTheme() {
    const next = isDark() ? "light" : "dark";
    applyTheme(next);
    showToast(next === "dark" ? "Dark theme enabled." : "Light theme enabled.");
  }

  function renderHeader(activeKey) {
    const header = document.getElementById("siteHeader");
    if (!header) return;

    const bookingCount = getActiveBookingCount();
    const compareCount = window.YantraBooking ? window.YantraBooking.getCompareList().length : 0;
    const dark = isDark();

    header.className = "site-header";
    header.innerHTML = `
      <div class="header-inner">
        <div class="header-left">
          <a href="./index.html" class="brand-logo" aria-label="Yantra Hotels Home">
            ${LOGO_SVG}
            <span class="brand-wordmark-stack">
              <span class="brand-wordmark-top">YANTRA</span>
              <span class="brand-wordmark-sub">HOTELS</span>
            </span>
          </a>

          <nav class="main-nav" aria-label="Primary Navigation">
            <ul class="nav-list">
              ${NAV_ITEMS.map(
                (item) => `
                <li>
                  <a href="${item.href}" class="nav-link ${item.key === activeKey ? "active" : ""}">
                    ${item.label}
                  </a>
                </li>`
              ).join("")}
            </ul>
          </nav>
        </div>

        <div class="header-right">
          <button type="button" class="theme-toggle-btn" id="themeToggleBtn" aria-label="${dark ? "Switch to Light Mode" : "Switch to Dark Mode"}" title="${dark ? "Switch to Light Mode" : "Switch to Dark Mode"}">
            ${dark ? SUN_SVG : MOON_SVG}
          </button>

          <button type="button" class="header-icon-btn" id="openCompareBtn" title="Compare Rooms" aria-label="Compare Rooms">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/></svg>
            <span class="badge-count" id="compareBadge" ${compareCount === 0 ? "hidden" : ""}>${compareCount}</span>
          </button>

          <a href="./booking.html" class="header-icon-btn" title="My Bookings" aria-label="My Bookings">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            <span class="badge-count" id="bookingsBadge" ${bookingCount === 0 ? "hidden" : ""}>${bookingCount}</span>
          </a>

          <a href="tel:+14805550103" class="header-phone">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#148992" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            ${window.YANTRA_CONFIG.phone}
          </a>

          <a href="./booking.html" class="btn-teal">Book A Stay</a>

          <button type="button" class="mobile-menu-btn" id="mobileMenuBtn" aria-expanded="false" aria-controls="mobileDrawer" aria-label="Open Menu">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            Menu
          </button>
        </div>
      </div>
    `;

    // Off-Canvas Backdrop + Slide-out Navigation Drawer (mounted to body for full-height stacking)
    const oldBackdrop = document.getElementById("offcanvasBackdrop");
    const oldDrawer = document.getElementById("mobileDrawer");
    if (oldBackdrop) oldBackdrop.remove();
    if (oldDrawer) oldDrawer.remove();

    const backdrop = document.createElement("div");
    backdrop.id = "offcanvasBackdrop";
    backdrop.className = "offcanvas-backdrop";

    const drawer = document.createElement("aside");
    drawer.id = "mobileDrawer";
    drawer.className = "mobile-drawer";
    drawer.setAttribute("aria-label", "Mobile Navigation");
    drawer.setAttribute("aria-hidden", "true");
    drawer.innerHTML = `
      <div class="offcanvas-header">
        <a href="./index.html" class="brand-logo" aria-label="Yantra Hotels Home">
          ${LOGO_SVG}
          <span class="brand-wordmark-stack">
            <span class="brand-wordmark-top">YANTRA</span>
            <span class="brand-wordmark-sub">HOTELS</span>
          </span>
        </a>
        <button type="button" class="offcanvas-close-btn" id="closeOffcanvasBtn" aria-label="Close Menu">&times;</button>
      </div>

      <div class="offcanvas-body">
        <ul class="mobile-nav-list">
          ${NAV_ITEMS.map(
            (item) => `
            <li>
              <a href="${item.href}" class="mobile-nav-link ${item.key === activeKey ? "active" : ""}">
                <span>${item.label}</span>
                <span aria-hidden="true" style="opacity:0.45;">&rsaquo;</span>
              </a>
            </li>`
          ).join("")}
        </ul>

        <div class="offcanvas-footer">
          <button type="button" class="btn-outline-teal" id="mobileThemeToggleBtn" style="width:100%;">
            ${dark ? "Switch to Light Theme ☀" : "Switch to Dark Theme 🌙"}
          </button>
          <a href="./booking.html" class="btn-teal" style="width:100%;">Book A Stay / My Bookings (${bookingCount})</a>
          <button type="button" class="btn-outline-teal" id="mobileDevInfoBtn" style="width:100%;">Developer Info (Rahul Kashyap)</button>
          <a href="tel:+14805550103" style="text-align:center;font-weight:700;color:var(--teal);font-size:15px;padding-top:4px;">
            ${window.YANTRA_CONFIG.phone}
          </a>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    const menuBtn = document.getElementById("mobileMenuBtn");
    const closeBtn = document.getElementById("closeOffcanvasBtn");

    function setOffcanvasOpen(open) {
      drawer.classList.toggle("open", open);
      backdrop.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      if (menuBtn) menuBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    if (menuBtn) menuBtn.addEventListener("click", () => setOffcanvasOpen(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setOffcanvasOpen(false));
    backdrop.addEventListener("click", () => setOffcanvasOpen(false));
    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOffcanvasOpen(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) setOffcanvasOpen(false);
    });

    const mobileDevBtn = document.getElementById("mobileDevInfoBtn");
    if (mobileDevBtn) {
      mobileDevBtn.addEventListener("click", () => {
        setOffcanvasOpen(false);
        openDeveloperPopup();
      });
    }

    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

    const mobileThemeBtn = document.getElementById("mobileThemeToggleBtn");
    if (mobileThemeBtn) mobileThemeBtn.addEventListener("click", toggleTheme);

    const compareBtn = document.getElementById("openCompareBtn");
    if (compareBtn) compareBtn.addEventListener("click", openCompareModal);
  }

  function updateHeaderBadges() {
    const bEl = document.getElementById("bookingsBadge");
    const cEl = document.getElementById("compareBadge");
    if (bEl) {
      const n = getActiveBookingCount();
      bEl.textContent = n;
      bEl.hidden = n === 0;
    }
    if (cEl && window.YantraBooking) {
      const c = window.YantraBooking.getCompareList().length;
      cEl.textContent = c;
      cEl.hidden = c === 0;
    }
  }

  /* --------------------------------------------------------------------------
     PRE-FOOTER RESERVATION BANNER (Balanced spacing above footer)
     -------------------------------------------------------------------------- */
  function renderPrefooter() {
    const el = document.getElementById("prefooterBanner");
    if (!el) return;

    const defs = window.YantraBooking.getDefaultDates();
    const rooms = window.YANTRA_DATA.rooms;
    const locations = window.YANTRA_DATA.locations;

    el.className = "prefooter-section";
    el.style.backgroundImage = "url('./assets/images/hero-hotel.jpg')";
    el.innerHTML = `
      <div class="prefooter-overlay"></div>
      <div class="container prefooter-grid">
        <div>
          <h2 class="prefooter-title">Make your reservation today and create lasting memories</h2>
          <p class="prefooter-lead">
            Reserve directly on Yantra Hotels for best-rate guarantees, instant confirmation, and complimentary welcome amenities.
          </p>
        </div>

        <div class="reservation-float-card">
          <h3 class="reservation-card-title">Book your extraordinary stay today</h3>
          <p class="reservation-card-sub">Check live room availability and lock in your dates instantly.</p>

          <form class="booking-form-grid" id="prefooterBookingForm">
            <div class="field-box full">
              <label for="pfLocation">Destination / Wing</label>
              <select id="pfLocation">
                <option value="all">All Yantra Destinations</option>
                ${locations.map((loc) => `<option value="${loc}">${loc}</option>`).join("")}
              </select>
            </div>
            <div class="field-box">
              <label for="pfCheckIn">Check In</label>
              <input type="date" id="pfCheckIn" min="${defs.today}" value="${defs.checkIn}" required />
            </div>
            <div class="field-box">
              <label for="pfCheckOut">Check Out</label>
              <input type="date" id="pfCheckOut" min="${defs.checkIn}" value="${defs.checkOut}" required />
            </div>
            <div class="field-box">
              <label for="pfRoom">Suite / Room Type</label>
              <select id="pfRoom">
                ${rooms.map((r) => `<option value="${r.id}">${r.title} ($${r.price}/night)</option>`).join("")}
              </select>
            </div>
            <div class="field-box">
              <label for="pfGuests">Guests</label>
              <select id="pfGuests">
                <option value="1">1 Adult</option>
                <option value="2" selected>2 Adults</option>
                <option value="3">2 Adults, 1 Child</option>
                <option value="4">4 Guests (Family)</option>
              </select>
            </div>
            <div class="field-box full">
              <button type="submit" class="btn-teal" style="width:100%; height:50px;">Check Availability &amp; Reserve</button>
            </div>
          </form>
        </div>
      </div>
    `;

    const checkInEl = document.getElementById("pfCheckIn");
    const checkOutEl = document.getElementById("pfCheckOut");
    checkInEl.addEventListener("change", () => {
      if (checkOutEl.value <= checkInEl.value) {
        const dt = window.YantraBooking.parseYMD(checkInEl.value);
        if (dt) {
          dt.setDate(dt.getDate() + 1);
          const y = dt.getFullYear();
          const m = String(dt.getMonth() + 1).padStart(2, "0");
          const d = String(dt.getDate()).padStart(2, "0");
          checkOutEl.value = `${y}-${m}-${d}`;
        }
      }
    });

    document.getElementById("prefooterBookingForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const params = new URLSearchParams({
        room: document.getElementById("pfRoom").value,
        checkIn: checkInEl.value,
        checkOut: checkOutEl.value,
        adults: document.getElementById("pfGuests").value
      });
      window.location.href = `./booking.html?${params.toString()}`;
    });
  }

  /* --------------------------------------------------------------------------
     FOOTER & BACK TO TOP
     -------------------------------------------------------------------------- */
  function renderFooter(hasOverlapPrefooter) {
    const footer = document.getElementById("siteFooter");
    if (!footer) return;

    footer.className = `site-footer ${hasOverlapPrefooter ? "" : "no-overlap"}`;
    footer.innerHTML = `
      <div class="container">
        <div class="footer-top-row">
          <div class="footer-nav-group">
            <a href="./index.html" class="brand-logo" aria-label="Yantra Hotels">
              ${LOGO_SVG}
              <span class="brand-wordmark-stack">
                <span class="brand-wordmark-top">YANTRA</span>
                <span class="brand-wordmark-sub">HOTELS</span>
              </span>
            </a>

            <ul class="footer-nav-links">
              <li><a href="./rooms.html">Rooms</a></li>
              <li><a href="./about.html">About</a></li>
              <li><a href="./amenities.html">Amenities</a></li>
              <li><a href="./offers.html">Offers</a></li>
              <li><a href="./faqs.html">FAQs</a></li>
              <li><a href="./blog.html">Blog</a></li>
              <li><a href="./contact.html">Contact</a></li>
            </ul>
          </div>

          <div class="footer-contact-inline">
            <a href="mailto:${window.YANTRA_CONFIG.email}">${window.YANTRA_CONFIG.email}</a>
            <span class="footer-divider" aria-hidden="true"></span>
            <a href="tel:+14805550103">${window.YANTRA_CONFIG.phone}</a>
          </div>
        </div>

        <div class="footer-bottom-row">
          <div>
            &copy; ${new Date().getFullYear()} Yantra Hotels. All Rights Reserved.
            &nbsp;&middot;&nbsp;
            Developed by <a href="${window.YANTRA_CONFIG.developer.githubUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--teal);font-weight:700;text-decoration:underline;">${window.YANTRA_CONFIG.developer.name}</a>
          </div>

          <div class="footer-socials" style="padding-right:52px;">
            <a href="./booking.html" title="My Bookings">My Bookings</a>
            <button type="button" id="footerDevPopupBtn" style="background:none;border:none;color:inherit;font-size:14px;cursor:pointer;padding:0;">Dev Info</button>
            <a href="${window.YANTRA_CONFIG.developer.githubUrl}" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="Developer GitHub">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
            </a>
          </div>
        </div>
      </div>

      <a href="#top" class="back-to-top" id="backToTop" aria-label="Scroll to top">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><polyline points="18 15 12 9 6 15"/></svg>
      </a>
    `;

    const topBtn = document.getElementById("backToTop");
    window.addEventListener("scroll", () => {
      if (topBtn) topBtn.classList.toggle("visible", window.scrollY > 320);
    });

    const footerDevBtn = document.getElementById("footerDevPopupBtn");
    if (footerDevBtn) footerDevBtn.addEventListener("click", openDeveloperPopup);
  }

  /* --------------------------------------------------------------------------
     DEVELOPER CONTACT POPUP & STICKY PILL (Matches Yantra Design System)
     -------------------------------------------------------------------------- */
  function renderDeveloperPopupChrome() {
    if (!document.getElementById("openDevPopupPill")) {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.id = "openDevPopupPill";
      pill.className = "sticky-dev-pill";
      pill.title = "Developer Contact Info";
      pill.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
        <span>Dev Info</span>
      `;
      pill.addEventListener("click", openDeveloperPopup);
      document.body.appendChild(pill);
    }

    if (!document.getElementById("yantraDevModal")) {
      const modal = document.createElement("div");
      modal.id = "yantraDevModal";
      modal.className = "modal-backdrop";
      modal.hidden = true;
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-labelledby", "yantraDevTitle");
      modal.innerHTML = `
        <div class="modal-box dev-popup-box">
          <button type="button" class="modal-close-btn" id="closeDevPopupBtn" aria-label="Close popup">&times;</button>
          <span class="dev-popup-kicker">Open Source Hotel Theme</span>
          <h3 id="yantraDevTitle" style="margin:0 0 8px;font-size:26px;line-height:1.25;">If you wish to develop a website, contact me</h3>
          <p style="margin:0;color:var(--text-muted);font-size:15px;">
            Looking for a custom hotel booking website, hospitality portal, or modern web application? Let&rsquo;s build it together.
          </p>

          <div class="dev-profile-box">
            <div class="dev-avatar-badge">RK</div>
            <div>
              <div style="font-size:16px;">Developed by <strong>Rahul Kashyap</strong></div>
              <div style="font-size:14px;margin:2px 0;">
                Contact Number: <a href="tel:+919557961806" style="color:var(--teal);font-weight:700;">9557961806</a>
              </div>
              <a href="https://github.com/rahulkashyap31" target="_blank" rel="noopener noreferrer" style="font-size:13px;color:var(--text-muted);text-decoration:underline;">
                github.com/rahulkashyap31 &nearr;
              </a>
            </div>
          </div>

          <form id="yantraDevInquiryForm" style="display:flex;flex-direction:column;gap:10px;">
            <div class="booking-form-grid">
              <div class="field-box">
                <input type="text" id="devGuestName" placeholder="Your Name *" required />
              </div>
              <div class="field-box">
                <input type="text" id="devGuestType" placeholder="Project (e.g. Hotel Website)" />
              </div>
            </div>
            <button type="submit" class="btn-teal" style="width:100%;height:46px;">
              Contact on WhatsApp (9557961806)
            </button>
            <a href="https://github.com/rahulkashyap31" target="_blank" rel="noopener noreferrer" class="btn-outline-teal" style="width:100%;padding:10px 16px;">
              View GitHub Profile
            </a>
          </form>
        </div>
      `;
      document.body.appendChild(modal);

      function closeDev() {
        modal.hidden = true;
        sessionStorage.setItem(DEV_POPUP_SEEN_KEY, "1");
      }

      document.getElementById("closeDevPopupBtn").addEventListener("click", closeDev);
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeDev();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modal.hidden) closeDev();
      });

      document.getElementById("yantraDevInquiryForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const visitor = document.getElementById("devGuestName").value.trim();
        const project = document.getElementById("devGuestType").value.trim() || "Hotel / Custom Website";
        const msg = `Hello Rahul Kashyap! My name is ${visitor}. I saw Yantra Hotels and wish to develop a website (${project}).`;
        const waUrl = window.YantraBooking.buildWhatsAppLink(msg);
        closeDev();
        window.open(waUrl, "_blank", "noopener,noreferrer");
        showToast("Opening WhatsApp to message Rahul Kashyap...");
        e.target.reset();
      });
    }

    if (!sessionStorage.getItem(DEV_POPUP_SEEN_KEY)) {
      setTimeout(() => {
        const devModal = document.getElementById("yantraDevModal");
        const anyOtherOpen = Array.from(document.querySelectorAll(".modal-backdrop")).some((m) => !m.hidden);
        if (devModal && !anyOtherOpen && !sessionStorage.getItem(DEV_POPUP_SEEN_KEY)) {
          sessionStorage.setItem(DEV_POPUP_SEEN_KEY, "1");
          devModal.hidden = false;
        }
      }, 3800);
    }
  }

  function openDeveloperPopup() {
    const modal = document.getElementById("yantraDevModal");
    if (modal) modal.hidden = false;
  }

  /* --------------------------------------------------------------------------
     COMPARE MODAL & TOAST
     -------------------------------------------------------------------------- */
  function openCompareModal() {
    let modal = document.getElementById("compareModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "compareModal";
      modal.className = "modal-backdrop";
      modal.hidden = true;
      document.body.appendChild(modal);
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.hidden = true;
      });
    }

    const ids = window.YantraBooking.getCompareList();
    const rooms = ids
      .map((id) => window.YANTRA_DATA.rooms.find((r) => r.id === id))
      .filter(Boolean);

    modal.innerHTML = `
      <div class="modal-box" style="max-width:860px;">
        <button type="button" class="modal-close-btn" id="closeCompareModal" aria-label="Close">&times;</button>
        <h3 style="margin:0 0 6px;font-size:26px;">Compare Suites &amp; Rooms</h3>
        <p style="margin:0 0 20px;color:var(--text-muted);">Select up to 3 rooms using the compare icon on any listing card.</p>
        ${
          rooms.length === 0
            ? `<p style="padding:24px;background:var(--teal-tint);border-radius:8px;text-align:center;">No rooms added to compare yet. <a href="./rooms.html" style="color:var(--teal);font-weight:700;text-decoration:underline;">Browse Rooms &rarr;</a></p>`
            : `<div style="display:grid;grid-template-columns:repeat(${rooms.length}, 1fr);gap:16px;">
                ${rooms
                  .map(
                    (r) => `
                  <div style="border:1px solid var(--border-light);border-radius:10px;overflow:hidden;">
                    <img src="${r.images[0]}" alt="${r.title}" style="width:100%;height:140px;object-fit:cover;" />
                    <div style="padding:14px;">
                      <h4 style="margin:0 0 4px;font-size:18px;">${r.title}</h4>
                      <div style="color:var(--teal);font-weight:700;margin-bottom:10px;">$${r.price} / night</div>
                      <div style="font-size:13px;color:var(--text-muted);margin-bottom:4px;"><strong>Size:</strong> ${r.size}</div>
                      <div style="font-size:13px;color:var(--text-muted);margin-bottom:4px;"><strong>Beds:</strong> ${r.beds}</div>
                      <div style="font-size:13px;color:var(--text-muted);margin-bottom:12px;"><strong>Capacity:</strong> ${r.maxAdults} Adults, ${r.maxChildren} Children</div>
                      <a href="./room-detail.html?id=${r.id}" class="btn-teal" style="width:100%;padding:9px 12px;font-size:14px;">View &amp; Book</a>
                    </div>
                  </div>`
                  )
                  .join("")}
              </div>`
        }
      </div>`;

    modal.hidden = false;
    document.getElementById("closeCompareModal").addEventListener("click", () => {
      modal.hidden = true;
    });
  }

  let toastTimeout = null;
  function showToast(msg) {
    let toast = document.getElementById("yantraToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "yantraToast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.hidden = true;
    }, 3500);
  }

  function initPage({ activeKey, hasPrefooter = true }) {
    document.body.id = "top";
    renderHeader(activeKey);
    if (hasPrefooter) renderPrefooter();
    renderFooter(hasPrefooter);
    renderDeveloperPopupChrome();
  }

  return {
    initPage,
    updateHeaderBadges,
    openDeveloperPopup,
    toggleTheme,
    showToast
  };
})();
