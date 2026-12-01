/**
 * Yantra Hotels — Site Configuration & Rich Hotel Content
 * Inspired by https://ultra.realhomes.io/hotel
 */

window.YANTRA_CONFIG = {
  brandName: "Yantra Hotels",
  shortName: "YANTRA HOTELS",
  tagline: "Where timeless hospitality meets architectural serenity.",
  phone: "(480) 555-0103",
  whatsappNumber: "919557961806",
  email: "concierge@yantrahotels.com",
  address: "1889 NW 79th St, Coral Gables, Miami, FL 33134",
  developer: {
    name: "Rahul Kashyap",
    githubUrl: "https://github.com/rahulkashyap31"
  }
};

window.YANTRA_DATA = {
  locations: ["Coral Gables", "Miami", "Doral", "Little Havana"],

  stats: [
    { value: "100K+", label: "Served Clients", bg: "#FAEDCB", icon: "users" },
    { value: "120+", label: "Staff Members", bg: "#D9EEE9", icon: "staff" },
    { value: "50+", label: "Global Destinations", bg: "#D9E9FA", icon: "map" },
    { value: "428+", label: "Available Rooms", bg: "#EADFFB", icon: "bed" }
  ],

  rooms: [
    {
      id: "family-suite",
      title: "Family Suite",
      category: "Suite",
      location: "Coral Gables",
      price: 245,
      rating: 4.9,
      maxAdults: 4,
      maxChildren: 3,
      beds: "2 King Beds",
      size: "780 sq ft",
      featured: true,
      photoCount: 11,
      videoCount: 1,
      shortDesc: "Expansive two-bedroom sanctuary with private dining nook, panoramic garden balcony, and adjoining kids' lounge.",
      description: "Designed for effortless family gatherings, the Family Suite at Yantra Hotels pairs generous sunlit living quarters with two plush king bedrooms, marble dual-vanity bathrooms, and bespoke concierge care. Enjoy complimentary artisan breakfast and evening turndown treats.",
      highlights: ["5G Internet", "Breakfast & Dinner", "Smart TV 60\""],
      amenities: [
        "High-speed 5G Wi-Fi",
        "Complimentary Breakfast & Dinner",
        "60\" 4K Smart TV",
        "Private Garden Terrace",
        "Espresso & Tea Bar",
        "24/7 Butler Desk",
        "Soaking Tub & Rain Shower",
        "In-Suite Safe & Workspace"
      ],
      rules: [
        "Check-in from 2:00 PM · Check-out until 12:00 PM",
        "Complimentary stay for infants under 2 years",
        "100% smoke-free suite environment",
        "Free cancellation up to 48 hours prior to arrival"
      ],
      images: [
        "./assets/images/suite-presidential.jpg",
        "./assets/images/hero-hotel.jpg",
        "./assets/images/room-deluxe.jpg",
        "./assets/images/amenity-pool.jpg"
      ]
    },
    {
      id: "presidential-suite",
      title: "Presidential Suite",
      category: "Suite",
      location: "Miami",
      price: 480,
      rating: 5.0,
      maxAdults: 4,
      maxChildren: 2,
      beds: "1 Grand King + Terrace",
      size: "1,450 sq ft",
      featured: true,
      photoCount: 14,
      videoCount: 1,
      shortDesc: "Crown-floor penthouse retreat featuring wraparound skyline views, private dining salon, and dedicated butler service.",
      description: "Our signature Presidential Suite spans 1,450 square feet of bespoke timber, travertine stone, and curated artwork. Host private sunset cocktails on your wraparound terrace, unwind in the freestanding limestone bath, or request in-suite chef dining at any hour.",
      highlights: ["Private Butler", "Breakfast 7-9 AM", "Smart TV 65\""],
      amenities: [
        "Dedicated 24/7 Butler",
        "Private Dining Room for 6",
        "65\" OLED Cinema Display",
        "Wraparound Skyline Terrace",
        "Complimentary Airport Limo",
        "Private Steam & Limestone Bath",
        "Curated Wine Chiller",
        "Priority Spa Reservations"
      ],
      rules: [
        "Flexible early check-in subject to availability",
        "Private events allowed up to 8 guests with prior notice",
        "Complimentary valet parking included",
        "Free cancellation up to 72 hours prior to arrival"
      ],
      images: [
        "./assets/images/hero-hotel.jpg",
        "./assets/images/suite-presidential.jpg",
        "./assets/images/amenity-dining.jpg",
        "./assets/images/amenity-spa.jpg"
      ]
    },
    {
      id: "executive-suite",
      title: "Executive Suite",
      category: "Suite",
      location: "Coral Gables",
      price: 310,
      rating: 4.8,
      maxAdults: 3,
      maxChildren: 2,
      beds: "1 King + Executive Lounge",
      size: "920 sq ft",
      featured: true,
      photoCount: 9,
      videoCount: 1,
      shortDesc: "Tailored for modern travelers with a quiet walnut study, separate parlor, and full Executive Club privileges.",
      description: "Balance focused productivity with coastal relaxation in the Executive Suite. Thoughtful acoustics, ergonomic designer seating, and private Executive Club access for evening canapes make it ideal for corporate retreats and extended luxury stays.",
      highlights: ["5G Internet", "Club Lounge", "Smart TV 55\""],
      amenities: [
        "Dedicated Fiber 5G Internet",
        "Executive Club Lounge Access",
        "55\" Smart TV & Soundbar",
        "Ergonomic Study Desk",
        "Complimentary Pressing (2 Items/Day)",
        "Nespresso Vertuo Station",
        "Walk-in Rain Shower"
      ],
      rules: [
        "Check-in from 2:00 PM · Check-out until 12:00 PM",
        "Quiet hours observed from 10:00 PM",
        "Small pets welcome upon advance registration",
        "Free cancellation up to 48 hours prior to arrival"
      ],
      images: [
        "./assets/images/suite-presidential.jpg",
        "./assets/images/room-deluxe.jpg",
        "./assets/images/amenity-dining.jpg",
        "./assets/images/hero-hotel.jpg"
      ]
    },
    {
      id: "royal-courtyard-suite",
      title: "Royal Courtyard Suite",
      category: "Studio",
      location: "Miami",
      price: 360,
      rating: 4.9,
      maxAdults: 2,
      maxChildren: 1,
      beds: "1 Canopy King Bed",
      size: "1,100 sq ft",
      featured: true,
      photoCount: 12,
      videoCount: 1,
      shortDesc: "Intimate sanctuary opening directly onto lush courtyard palms with private plunge terrace and aromatherapy bath.",
      description: "Tucked within the quietest wing of Yantra Hotels, the Royal Courtyard Suite immerses couples in tropical serenity. Step out onto your private stone veranda each morning or book an in-terrace couples massage curated by Yantra Wellness.",
      highlights: ["Private Terrace", "Spa Credit", "Smart TV 60\""],
      amenities: [
        "Private Walled Courtyard",
        "$50 Daily Spa Credit Included",
        "Aromatherapy Soaking Tub",
        "Organic Cotton Bedding",
        "Acoustic Soundproofing",
        "Complimentary Welcome Champagne"
      ],
      rules: [
        "Ideal for couples & wellness retreats",
        "Check-in from 2:00 PM · Late check-out 1:00 PM",
        "Free cancellation up to 48 hours prior to arrival"
      ],
      images: [
        "./assets/images/amenity-pool.jpg",
        "./assets/images/hero-hotel.jpg",
        "./assets/images/amenity-spa.jpg",
        "./assets/images/suite-presidential.jpg"
      ]
    },
    {
      id: "twin-room",
      title: "Twin Room",
      category: "Twin",
      location: "Coral Gables",
      price: 92,
      rating: 4.7,
      maxAdults: 2,
      maxChildren: 1,
      beds: "2 Plush Twin Beds",
      size: "410 sq ft",
      featured: false,
      photoCount: 10,
      videoCount: 1,
      shortDesc: "Crisp architectural comfort featuring twin artisan oak beds, sunlit balcony seating, and rainfall shower.",
      description: "Thoughtfully proportioned for friends or traveling colleagues, our Twin Room pairs breathable Egyptian cotton linens with dual reading sconces, generous luggage storage, and views over the tranquil palm promenade.",
      highlights: ["5G Internet", "Breakfast Option", "Smart TV 54\""],
      amenities: [
        "Two Custom Orthopedic Twin Beds",
        "High-Speed 5G Wi-Fi",
        "54\" Smart TV",
        "Walk-in Rainfall Shower",
        "Private Juliet Balcony",
        "Mini Refreshment Bar"
      ],
      rules: [
        "Check-in from 2:00 PM · Check-out until 11:00 AM",
        "Rollaway crib available on request",
        "Free cancellation up to 24 hours prior to arrival"
      ],
      images: [
        "./assets/images/room-deluxe.jpg",
        "./assets/images/hero-hotel.jpg",
        "./assets/images/amenity-pool.jpg",
        "./assets/images/amenity-dining.jpg"
      ]
    },
    {
      id: "deluxe-room",
      title: "Deluxe Room",
      category: "Room",
      location: "Miami",
      price: 72,
      rating: 4.8,
      maxAdults: 2,
      maxChildren: 1,
      beds: "1 Signature Queen Bed",
      size: "460 sq ft",
      featured: false,
      photoCount: 11,
      videoCount: 1,
      shortDesc: "Warm contemporary elegance with oak millwork, sunlit terrace doors, and serene resort pool vistas.",
      description: "Our beloved Deluxe Room delivers signature Yantra hospitality at exceptional value. Wake up to filtered coastal sunlight, brew fresh single-origin coffee at your desk, and enjoy seamless access to our infinity pool and fitness studio.",
      highlights: ["5G Internet", "Pool View", "Smart TV 54\""],
      amenities: [
        "Signature Queen Bed",
        "High-Speed 5G Wi-Fi",
        "54\" Smart TV",
        "Poolside Balcony",
        "Bathrobe & Botanical Toiletries",
        "24-Hour Room Service"
      ],
      rules: [
        "Check-in from 2:00 PM · Check-out until 11:00 AM",
        "Non-smoking room",
        "Free cancellation up to 24 hours prior to arrival"
      ],
      images: [
        "./assets/images/room-deluxe.jpg",
        "./assets/images/suite-presidential.jpg",
        "./assets/images/amenity-spa.jpg",
        "./assets/images/amenity-pool.jpg"
      ]
    }
  ],

  amenities: [
    {
      id: "spa",
      name: "Spa & Wellness",
      hours: "Open Daily · 8 AM – 9 PM",
      icon: "spa",
      summary: "Heated stone hydrotherapy pools, Ayurvedic rituals, eucalyptus steam rooms, and quiet meditation suites.",
      gallery: [
        "./assets/images/amenity-spa.jpg",
        "./assets/images/amenity-pool.jpg",
        "./assets/images/hero-hotel.jpg",
        "./assets/images/suite-presidential.jpg"
      ]
    },
    {
      id: "restaurant",
      name: "Restaurant",
      hours: "Breakfast & Dinner · 7 AM – 11 PM",
      icon: "dining",
      summary: "Seasonal coastal-botanical cuisine crafted with local organic produce, artisan cellar pairings, and terrace dining.",
      gallery: [
        "./assets/images/amenity-dining.jpg",
        "./assets/images/suite-presidential.jpg",
        "./assets/images/amenity-pool.jpg",
        "./assets/images/room-deluxe.jpg"
      ]
    },
    {
      id: "pool",
      name: "Swimming Pool",
      hours: "Open Daily · 6 AM – 10 PM",
      icon: "pool",
      summary: "Temperature-controlled salt-water infinity pool flanked by private cabanas, sun loungers, and poolside tonic bar.",
      gallery: [
        "./assets/images/amenity-pool.jpg",
        "./assets/images/amenity-spa.jpg",
        "./assets/images/room-deluxe.jpg",
        "./assets/images/hero-hotel.jpg"
      ]
    },
    {
      id: "gym",
      name: "Gym & Fitness",
      hours: "Open 24 Hours",
      icon: "gym",
      summary: "Technogym strength & cardio studio, sunrise rooftop yoga deck, and private personal training sessions.",
      gallery: [
        "./assets/images/room-deluxe.jpg",
        "./assets/images/amenity-pool.jpg",
        "./assets/images/amenity-spa.jpg",
        "./assets/images/amenity-dining.jpg"
      ]
    },
    {
      id: "cinema",
      name: "Digital Cinema",
      hours: "2 Shows Daily · 6 PM & 9 PM",
      icon: "cinema",
      summary: "Intimate 24-seat acoustic velvet screening room featuring 4K laser projection and gourmet truffle popcorn service.",
      gallery: [
        "./assets/images/suite-presidential.jpg",
        "./assets/images/hero-hotel.jpg",
        "./assets/images/amenity-dining.jpg",
        "./assets/images/amenity-spa.jpg"
      ]
    }
  ],

  offers: [
    {
      id: "weekend-getaway",
      code: "WEEKEND20",
      discountText: "20% Off",
      discountPercent: 20,
      title: "Weekend Getaway Package",
      subtitle: "Includes complimentary artisanal breakfast for two and 2 PM late check-out on Sundays.",
      validUntil: "Valid through March 2027",
      image: "./assets/images/amenity-pool.jpg"
    },
    {
      id: "family-vacation",
      code: "FAMILY35",
      discountText: "35% Off",
      discountPercent: 35,
      title: "Family Vacation Deal",
      subtitle: "Save 35% on 3+ night stays in our Family or Presidential Suites with complimentary kids' dining.",
      validUntil: "Valid on 3+ night stays",
      image: "./assets/images/suite-presidential.jpg"
    },
    {
      id: "honeymoon-retreat",
      code: "HONEYMOON25",
      discountText: "25% Off",
      discountPercent: 25,
      title: "Couples Spa & Romance Retreat",
      subtitle: "Private candlelit dinner, 60-minute couples hydro-massage, and chilled sparkling welcome.",
      validUntil: "Year-round romance escape",
      image: "./assets/images/amenity-spa.jpg"
    },
    {
      id: "executive-workation",
      code: "WORKATION15",
      discountText: "15% Off",
      discountPercent: 15,
      title: "Executive Extended Workation",
      subtitle: "Dedicated 5G fiber workspace, unlimited espresso bar, and private meeting pod hours.",
      validUntil: "Valid on 5+ night stays",
      image: "./assets/images/amenity-dining.jpg"
    }
  ],

  testimonials: [
    {
      quote: "From the moment our driver arrived to the candlelit courtyard welcome, Yantra Hotels felt like a private residence. The Family Suite balcony and morning breakfast service were unforgettable.",
      name: "Melisa Adam",
      country: "United States",
      initials: "MA",
      color: "#148992"
    },
    {
      quote: "Booking our Presidential Suite took under two minutes, and the concierge remembered every detail—from firm pillows to our anniversary tasting menu at the terrace restaurant.",
      name: "Ricky Smith",
      country: "France",
      initials: "RS",
      color: "#063336"
    },
    {
      quote: "The heated stone hydrotherapy spa and tranquil infinity pool make Yantra Hotels my sanctuary whenever I visit Miami. Truly unmatched warmth and architectural calm.",
      name: "Leslie M. Jay",
      country: "United Kingdom",
      initials: "LJ",
      color: "#2B6266"
    }
  ],

  nearbyDistances: [
    { place: "Coral Gables Mile", distance: "1.2 KM" },
    { place: "Closest Airport (MIA)", distance: "9.2 KM" },
    { place: "Public Transport Hub", distance: "1.0 KM" },
    { place: "Miami City Center", distance: "1.4 KM" },
    { place: "Central Railway Station", distance: "1.8 KM" },
    { place: "Botanical Gardens & Cinema", distance: "2.7 KM" }
  ],

  faqs: [
    {
      category: "Reservations",
      q: "What are your standard check-in and check-out times?",
      a: "Standard check-in begins at 2:00 PM and check-out is at 12:00 PM (Suites) or 11:00 AM (Rooms). Early check-in and late check-out can be requested during booking and are prioritized for direct website reservations."
    },
    {
      category: "Reservations",
      q: "How does your flexible cancellation policy work?",
      a: "All standard rooms offer free cancellation up to 24 hours before arrival, and suites up to 48 hours before arrival. You can view or cancel any confirmed reservation instantly on the My Bookings page."
    },
    {
      category: "Amenities",
      q: "Is breakfast included with my room reservation?",
      a: "Signature Suites include complimentary daily breakfast. For Twin and Deluxe rooms, you can add artisanal breakfast for $25/night right inside the reservation calculator."
    },
    {
      category: "Amenities",
      q: "Do you provide private airport transfers?",
      a: "Yes! Private chauffeur sedan transfers from Miami International Airport (9.2 KM away) can be added directly during checkout for $45, or complimentary with our Presidential Suite."
    },
    {
      category: "Stay Policies",
      q: "Can I apply special offer promo codes when booking online?",
      a: "Absolutely. Enter codes such as WEEKEND20 (20% off) or FAMILY35 (35% off) in the booking summary or select any package on the Special Offers page to auto-apply it."
    },
    {
      category: "Stay Policies",
      q: "Is parking and high-speed Wi-Fi included?",
      a: "Every guest receives complimentary high-speed 5G fiber Wi-Fi across suites, lounges, and poolside cabanas. Valet parking is also available on-site."
    }
  ],

  blogPosts: [
    {
      id: "blog-1",
      date: "November 18, 2026",
      category: "Hospitality",
      author: "Elena Vance",
      readTime: "4 min read",
      title: "5 Architectural Details That Make a Boutique Hotel Feel Like Home",
      excerpt: "Warm travertine textures, diffused golden lighting, and quiet acoustic zoning transform how travelers rest and recharge.",
      image: "./assets/images/hero-hotel.jpg",
      content: "True luxury rarely shouts. At Yantra Hotels, our design philosophy begins with tactile natural materials—brushed oak, honed limestone, and hand-woven linen—paired with layered warm lighting that transitions effortlessly from sunlit mornings to restorative evenings."
    },
    {
      id: "blog-2",
      date: "November 09, 2026",
      category: "Wellness",
      author: "Dr. Aravind Rao",
      readTime: "5 min read",
      title: "Designing a Restorative Wellness Itinerary for a 48-Hour City Escape",
      excerpt: "Combine contrast hydrotherapy, sunrise breathwork by the infinity pool, and seasonal botanical dining for complete renewal.",
      image: "./assets/images/amenity-spa.jpg",
      content: "Even a brief two-night getaway can reset your nervous system when paced intentionally. Begin your morning with mineral hydration and gentle laps in our saltwater pool, book a mid-afternoon stone hydrotherapy circuit, and savor light coastal fare before sunset."
    },
    {
      id: "blog-3",
      date: "October 27, 2026",
      category: "Culinary",
      author: "Chef Mateo Rossi",
      readTime: "4 min read",
      title: "Inside Yantra Kitchen: Coastal Harvest & Slow-Crafted Mornings",
      excerpt: "How our culinary team sources day-boat seafood, heirloom citrus, and single-estate coffee within 60 miles of Miami.",
      image: "./assets/images/amenity-dining.jpg",
      content: "Great hospitality starts at the breakfast table. Every morning at Yantra Restaurant, pastry chefs laminate sourdough croissants while local growers deliver heirloom tomatoes, avocados, and fragrant herbs straight to our open hearth kitchen."
    },
    {
      id: "blog-4",
      date: "October 14, 2026",
      category: "Travel Guide",
      author: "Sophia Lin",
      readTime: "6 min read",
      title: "A Local’s Weekend Guide to Coral Gables & Miami’s Hidden Courtyards",
      excerpt: "From historic banyan-shaded avenues and botanical conservatories to sunset waterfront promenades minutes from our doors.",
      image: "./assets/images/amenity-pool.jpg",
      content: "Just steps from Yantra Hotels, Coral Gables offers canopy-lined boulevards, Mediterranean Revival galleries, and serene waterfront parks. Ask our concierge desk for our curated walking map and private gallery passes."
    }
  ],

  team: [
    {
      name: "Vikramaditya Sen",
      role: "Managing Director & Founder",
      bio: "22 years curating boutique luxury resorts across Asia, Europe, and North America.",
      initials: "VS"
    },
    {
      name: "Camille Laurent",
      role: "Director of Guest Experience",
      bio: "Former palace concierge dedicated to effortless, warm, personalized stays.",
      initials: "CL"
    },
    {
      name: "Chef Mateo Rossi",
      role: "Executive Culinary Director",
      bio: "Champion of sustainable farm-to-table coastal gastronomy and artisan baking.",
      initials: "MR"
    },
    {
      name: "Ananya Kapoor",
      role: "Head of Yantra Wellness",
      bio: "Integrates Ayurvedic hydrotherapy and modern recovery science into every treatment.",
      initials: "AK"
    }
  ]
};
