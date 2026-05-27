/* Local Pages Workshop — default state + preset demo data */

const SOCIAL_PLATFORMS = [
  "Facebook", "Instagram", "TikTok", "X (Twitter)",
  "YouTube", "LinkedIn", "WhatsApp", "Pinterest"
];

const GOOGLE_FONTS = [
  "Open Sans", "Roboto", "Montserrat", "Poppins", "Lato",
  "Raleway", "Nunito", "Source Sans Pro", "Inter", "Playfair Display"
];

const REVIEW_PLATFORMS = [
  "Google", "Facebook", "TripAdvisor", "Zomato", "GoReview",
  "Wining and Dining", "Eat Out", "Hello Peter", "Booking.com",
  "Expedia", "Uber Eats", "Trustpilot", "Mr Delivery",
  "Customer Thermometer", "Yelp"
];

const RADIUS_OPTIONS = [3, 20, 50, 100];

const LOCATOR_LAYOUTS = [
  { label: "Map right, list left" },
  { label: "Map left, list right" },
  { label: "Map top, list below" },
  { label: "List only, no map" },
  { label: "Search centred, map full" },
  { label: "Conversational / form" },
];

const SEARCH_LAYOUTS = [
  { label: "Standard with filters bar" },
  { label: "Clean with inline filters" },
  { label: "Minimal, location button centred" },
  { label: "Compact, filters collapsed" },
];

const RESULTS_LAYOUTS = [
  { label: "Single column list" },
  { label: "Two column grid" },
];

const LOCATION_LAYOUTS = [
  { label: "Map left, details right" },
  { label: "Map right, details left" },
  { label: "Details only, no inline map" },
];

const ABOUT_LAYOUTS = [
  { label: "Title large left, description right" },
  { label: "Full-width centred" },
];

const REVIEW_LAYOUTS_OPTS = [
  { label: "Single column stacked" },
  { label: "Two column grid" },
];

const STEPS = [
  { id: 1, title: "Brand Setup",            short: "Brand basics" },
  { id: 2, title: "Brand Identity",         short: "Colours & font" },
  { id: 3, title: "Store Locator Layout",   short: "Locator layout" },
  { id: 4, title: "Search & Results",       short: "Search config" },
  { id: 5, title: "Local Page Layout",      short: "Page blocks" },
  { id: 6, title: "Reviews",                short: "Reviews" },
  { id: 7, title: "SEO Content Setup",      short: "SEO content" },
  { id: 8, title: "Analytics & Tracking",   short: "Analytics" },
  { id: 9, title: "Review & Timeline",      short: "Review" },
];

const DEFAULT_STATE = {
  // Step 1
  brandName: "",
  homepageUrl: "",
  subdomain: "",
  storeCount: "",

  // Step 2
  primaryColor: "#413A60",
  accentColor: "#B980D0",
  font: "Open Sans",
  socials: ["Facebook", "Instagram"],
  hasApp: false,
  appleUrl: "",
  googlePlayUrl: "",

  // Step 3
  locatorLayout: 0,
  watermark: false,

  // Step 4
  searchLayout: 0,
  searchTitle: "Find a store near you",
  searchSubtitle: "Search for your nearest location",
  useLocationText: "Use my location",
  searchPlaceholder: "E.g. Cape Town, South Africa",
  applyText: "Apply",
  resetText: "Reset",
  radii: [3, 20, 50, 100],
  defaultRadius: 20,
  showAttributesFilter: false,
  useGoogleAutocomplete: false,
  limitAutocomplete: true,
  resultsLayout: 0,
  resultsPerSearch: 5,
  resultButtonText: "View Location",
  noResultsText: "No locations found. Try adjusting your filters or searching a different area.",
  nameIsLink: true,
  showResultCount: true,
  showNearLocation: true,

  // Step 5 — blocks
  blocks: {
    breadcrumb: true,
    banner: true,
    aboutUs: true,
    locationBlock: true,
    reviews: true,
    nearbyLocations: true,
    faqs: true,
  },
  locationLayout: 0,
  showWeeklyHours: true,
  showSpecialHours: false,
  showPublicHolidays: true,
  hoursSeparator: "-",
  hoursDisplay: "List",
  specialHoursDisplay: "Replace",
  ctas: [
    { text: "Book Now", linkType: "Direct URL", url: "" }
  ],
  bannerTitle: "",
  bannerDesc: "Brief tagline for this brand",
  bannerCtaText: "Learn More",
  bannerCtaUrl: "",
  aboutLayout: 0,
  aboutTitle: "About [StoreName]",
  aboutSubtitle: "[StoreCity], [StoreCountry]",

  // Step 6
  reviewsOn: true,
  reviewsLayout: 0,
  reviewsTitle: "Review us on",
  minStars: 4,
  reviewPlatforms: [],

  // Step 7 — SEO approvals
  seoApprovals: {
    metaTitle: null,    // null | "approved" | "changes"
    metaDesc: null,
    h1: null,
    pageDesc: null,
    urlSlug: null,
  },
  seoNotes: {
    metaTitle: "",
    metaDesc: "",
    h1: "",
    pageDesc: "",
    urlSlug: "",
  },
  gscApproach: "self", // "self" | "sp"

  // Step 8
  facebookPixel: false,
  pixelId: "",
  gtm: false,
  gtmId: "",
};

// Demo preset — best-practice placeholder data
const DEMO_PRESET = {
  brandName: "Acme Stores",
  homepageUrl: "https://www.acmestores.co.za",
  subdomain: "stores.acmestores.co.za",
  storeCount: "248",
  primaryColor: "#2D6FDB",
  accentColor: "#FF8A3D",
  font: "Inter",
  socials: ["Facebook", "Instagram", "TikTok"],
  hasApp: true,
  appleUrl: "https://apps.apple.com/za/app/acme-stores",
  googlePlayUrl: "https://play.google.com/store/apps/details?id=za.acmestores",
  bannerTitle: "Acme Stores",
  ctas: [
    { text: "Book Now", linkType: "Direct URL", url: "https://www.acmestores.co.za/book" },
    { text: "View Menu", linkType: "Replacement Tag", url: "" },
  ],
  reviewPlatforms: ["Google", "Facebook", "TripAdvisor"],
  seoApprovals: {
    metaTitle: "approved",
    metaDesc: "approved",
    h1: "approved",
    pageDesc: "changes",
    urlSlug: "approved",
  },
  seoNotes: {
    metaTitle: "",
    metaDesc: "",
    h1: "",
    pageDesc: "Add reference to local landmarks where relevant.",
    urlSlug: "",
  },
  gscApproach: "sp",
  facebookPixel: true,
  pixelId: "284756192038475",
  gtm: true,
  gtmId: "GTM-K8X92LM",
};

// ============ SEO EXAMPLE GENERATOR ============
// Best-practice placeholder examples that swap [BrandName] when set

function brand(name) {
  return name && name.trim() ? name.trim() : "[BrandName]";
}

function seoExamples(brandName) {
  const b = brand(brandName);
  return {
    metaTitle: `${b} Sandton City | Mobile Phones & Data Plans`,
    metaDesc: `Visit ${b} Sandton City for the latest mobile phones, data plans, and SIM cards. Expert advice in-store. Find us today.`,
    h1: `Mobile Phones & Data Plans at ${b} Sandton City`,
    pageDesc: `${b} Sandton City offers the full range of mobile phones, contracts, and data plans. With expert in-store advice and same-day SIM activation, ${b} keeps Johannesburg connected.`,
    slug: (subdomain) => {
      const sub = (subdomain && subdomain.trim()) || "stores.[brand].co.za";
      const brandSlug = b.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") || "[brand]";
      return `${sub}/mobile-sandton-city-${brandSlug}-sandton`;
    },
  };
}

Object.assign(window, {
  SOCIAL_PLATFORMS, GOOGLE_FONTS, REVIEW_PLATFORMS, RADIUS_OPTIONS,
  LOCATOR_LAYOUTS, SEARCH_LAYOUTS, RESULTS_LAYOUTS,
  LOCATION_LAYOUTS, ABOUT_LAYOUTS, REVIEW_LAYOUTS_OPTS,
  STEPS, DEFAULT_STATE, DEMO_PRESET,
  seoExamples, brand,
});
