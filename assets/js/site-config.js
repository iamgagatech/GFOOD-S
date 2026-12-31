/* ==========================================================================
   GFOOD'S — SITE CONFIGURATION
   ==========================================================================
   This is the ONE place that holds the restaurant's real business details.
   Everything on the site reads from here, so you only ever edit this file.

   HOW TO USE
   1. Replace each placeholder value below with your real detail.
   2. Save the file. Every page updates at once — phone links, email links,
      WhatsApp link, and the printed address all use these values.
   3. Keep the format exactly as shown (including the leading + for phone and
      the full number for WhatsApp, with no spaces).

   A value left as a placeholder (e.g. "+123456789") keeps the site looking
   finished, but the link will not be a real contact point until it is replaced.
   ========================================================================== */

  var GFOOD_CONFIG = {

    /* ---------- Business identity ---------- */
    businessName:    "GFOOD'S",
    tagline:         "Delicious Local & International Dishes, Freshly Prepared.",

    /* ---------- Contact details ---------- */
    /* Phone: full international format, leading +, digits only. */
    phone:           "+123456789",

    /* Email: the inbox orders and enquiries should reach. */
    email:           "info@example.com",

    /* WhatsApp: the number in international format, digits only, no spaces. */
    whatsapp:        "",

    /* Full street address, including area, city and state. */
    addressLines: [
      "12 Wondamo Street",
      "Lagos, Lagos State",
      "Nigeria"
    ],

    /* ---------- Optional extras (leave alone unless you know the real value) ---------- */
    /* Do NOT publish anything here unless it is true for the business.
       Empty values are simply hidden on the site, so there is no harm in
       leaving these blank. */
    social: {
      instagram: "",
      facebook:  "",
      x:         "",
      tiktok:    ""
    },

    /* ---------- Navigation links ---------- */
    /* url is a local path or a full https link. */
    links: {
      menu:         "menu.html",
      cart:         "cart.html",
      about:        "index.html#about",
      contact:      "index.html#contact"
    }
  };

  /* Derived, ready-to-use values --------------------------------------------
     Consumers should read these, not the raw fields above.                  */
  GFOOD_CONFIG.telUrl       = GFOOD_CONFIG.phone ? "tel:" + GFOOD_CONFIG.phone.replace(/[^\d+]/g, "") : "#";
  GFOOD_CONFIG.mailUrl      = GFOOD_CONFIG.email ? "mailto:" + GFOOD_CONFIG.email : "#";
  GFOOD_CONFIG.whatsappUrl  = GFOOD_CONFIG.whatsapp ? "https://wa.me/" + GFOOD_CONFIG.whatsapp.replace(/[^\d]/g, "") : "#";
  GFOOD_CONFIG.address      = GFOOD_CONFIG.addressLines.filter(Boolean).join(", ");
  GFOOD_CONFIG.mapQuery     = encodeURIComponent(GFOOD_CONFIG.addressLines.filter(Boolean).join(" "));

  window.GFOOD_CONFIG = GFOOD_CONFIG;
