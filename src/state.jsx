/* Local Pages Workshop — default state + preset demo data */

const SOCIAL_PLATFORMS = [
  "Facebook", "Instagram", "TikTok", "X (Twitter)",
  "YouTube", "LinkedIn", "WhatsApp", "Pinterest"
];

const SOCIAL_PLACEHOLDERS = {
  "Facebook":    "e.g. https://www.facebook.com/brandname",
  "Instagram":   "e.g. https://www.instagram.com/brandname",
  "TikTok":      "e.g. https://www.tiktok.com/@brandname",
  "X (Twitter)": "e.g. https://x.com/brandname",
  "YouTube":     "e.g. https://www.youtube.com/@brandname",
  "LinkedIn":    "e.g. https://www.linkedin.com/company/brandname",
  "WhatsApp":    "e.g. https://wa.me/27821234567",
  "Pinterest":   "e.g. https://www.pinterest.com/brandname",
};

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

// ============ INDUSTRY LIST ============
const INDUSTRIES = [
  "Automotive",
  "Banking & Financial Services",
  "Beauty & Wellness",
  "Cinemas & Entertainment",
  "Education",
  "Fashion & Apparel",
  "Food & Beverage (Restaurant / QSR)",
  "Food & Beverage (Café / Coffee)",
  "Furniture & Home",
  "Grocery & Supermarket",
  "Hardware & Building Supplies",
  "Healthcare & Medical",
  "Insurance",
  "Mobile & Telecoms",
  "Optometry",
  "Pharmacy",
  "Property & Real Estate",
  "Retail (General)",
  "Retail (Electronics)",
  "Retail (Sporting Goods)",
  "Sports & Fitness",
  "Travel & Hospitality",
];

// Per-industry SEO content shapes
// Each entry: { service, slugCategory, locatorMetaDescTail }
const INDUSTRY_SEO = {
  "Automotive":                          { service: "Vehicle Sales & Servicing",     slug: "auto" },
  "Banking & Financial Services":        { service: "Banking & ATM Services",        slug: "banking" },
  "Beauty & Wellness":                   { service: "Beauty Treatments & Wellness",  slug: "beauty" },
  "Cinemas & Entertainment":             { service: "Cinema Tickets & Experiences",  slug: "cinema" },
  "Education":                           { service: "Courses & Enrolment",           slug: "education" },
  "Fashion & Apparel":                   { service: "Fashion & Clothing",            slug: "fashion" },
  "Food & Beverage (Restaurant / QSR)":  { service: "Restaurant & Takeaways",        slug: "restaurant" },
  "Food & Beverage (Café / Coffee)":     { service: "Coffee, Cake & Light Meals",    slug: "cafe" },
  "Furniture & Home":                    { service: "Furniture & Homeware",          slug: "furniture" },
  "Grocery & Supermarket":               { service: "Groceries & Fresh Produce",     slug: "grocery" },
  "Hardware & Building Supplies":        { service: "Hardware & Building Supplies",  slug: "hardware" },
  "Healthcare & Medical":                { service: "Medical Services & Consults",   slug: "medical" },
  "Insurance":                           { service: "Insurance Quotes & Advice",     slug: "insurance" },
  "Mobile & Telecoms":                   { service: "Mobile Phones & Data Plans",    slug: "mobile" },
  "Optometry":                           { service: "Eye Tests, Glasses & Contacts", slug: "optometry" },
  "Pharmacy":                            { service: "Pharmacy & Health",             slug: "pharmacy" },
  "Property & Real Estate":              { service: "Property & Rentals",            slug: "property" },
  "Retail (General)":                    { service: "Shopping & In-Store Services",  slug: "retail" },
  "Retail (Electronics)":                { service: "Electronics, Audio & Tech",     slug: "electronics" },
  "Retail (Sporting Goods)":             { service: "Sports Gear & Equipment",       slug: "sports" },
  "Sports & Fitness":                    { service: "Gym, Fitness & Training",       slug: "fitness" },
  "Travel & Hospitality":                { service: "Stays, Tours & Bookings",       slug: "travel" },
};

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

const DEFAULT_PRIMARY = "#413A60";
const DEFAULT_ACCENT  = "#B980D0";

const emptySocialUrls = () => {
  const o = {};
  SOCIAL_PLATFORMS.forEach(p => o[p] = "");
  return o;
};

const DEFAULT_STATE = {
  // Step 1
  brandName: "",
  homepageUrl: "",
  subdomain: "",
  industry: "",

  // Step 2
  primaryColor: DEFAULT_PRIMARY,
  accentColor: DEFAULT_ACCENT,
  font: "Open Sans",
  socials: ["Facebook", "Instagram"],
  socialUrls: emptySocialUrls(),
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
  bannerCtaImageUrl: "",
  bannerTextShadow: false,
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
  // Locator-page (Group 1)
  seoApprovals: {
    locMetaTitle: null,
    locMetaDesc: null,
    metaTitle: null,
    metaDesc: null,
    h1: null,
    pageDesc: null,
    urlSlug: null,
  },
  seoNotes: {
    locMetaTitle: "",
    locMetaDesc: "",
    metaTitle: "",
    metaDesc: "",
    h1: "",
    pageDesc: "",
    urlSlug: "",
  },
  // Per-card client edits. Empty = use auto example.
  seoEdits: {
    locMetaTitle: "",
    locMetaDesc: "",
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
  brandName: "Acme Mobile",
  homepageUrl: "https://www.acmemobile.co.za",
  subdomain: "stores.acmemobile.co.za",
  industry: "Mobile & Telecoms",
  primaryColor: "#2D6FDB",
  accentColor: "#FF8A3D",
  font: "Inter",
  socials: ["Facebook", "Instagram", "TikTok"],
  socialUrls: {
    ...emptySocialUrls(),
    "Facebook":  "https://www.facebook.com/acmemobile",
    "Instagram": "https://www.instagram.com/acmemobile",
    "TikTok":    "https://www.tiktok.com/@acmemobile",
  },
  hasApp: true,
  appleUrl: "https://apps.apple.com/za/app/acme-mobile",
  googlePlayUrl: "https://play.google.com/store/apps/details?id=za.acmemobile",
  bannerTitle: "Acme Mobile",
  bannerCtaText: "Shop Now",
  bannerCtaUrl: "https://www.acmemobile.co.za/shop",
  ctas: [
    { text: "Book Now", linkType: "Direct URL", url: "https://www.acmemobile.co.za/book" },
    { text: "View Deals", linkType: "Replacement Tag", url: "[OfferURL]" },
  ],
  reviewPlatforms: ["Google", "Facebook", "Hello Peter"],
  seoApprovals: {
    locMetaTitle: "approved",
    locMetaDesc: "approved",
    metaTitle: "approved",
    metaDesc: "approved",
    h1: "approved",
    pageDesc: "changes",
    urlSlug: "approved",
  },
  seoNotes: {
    locMetaTitle: "",
    locMetaDesc: "",
    metaTitle: "",
    metaDesc: "",
    h1: "",
    pageDesc: "Add reference to local landmarks where relevant.",
    urlSlug: "",
  },
  seoEdits: {
    locMetaTitle: "",
    locMetaDesc: "",
    metaTitle: "",
    metaDesc: "",
    h1: "",
    pageDesc: "Acme Mobile [Suburb] offers the latest smartphones, contracts, and data plans — with friendly local advice from our [Suburb] team. Walk in for SIM activation, upgrades, or expert help choosing your next phone. Open 7 days a week.",
    urlSlug: "",
  },
  gscApproach: "sp",
  facebookPixel: true,
  pixelId: "284756192038475",
  gtm: true,
  gtmId: "GTM-K8X92LM",
};

// ============ SEO EXAMPLE GENERATOR ============

function brand(name) {
  return name && name.trim() ? name.trim() : "[BrandName]";
}

function brandSlug(name) {
  const b = brand(name);
  return b.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") || "[brand]";
}

function industryShape(industry) {
  return INDUSTRY_SEO[industry] || { service: "[Primary Services]", slug: "[category]" };
}

function seoExamples(brandName, industry, subdomain) {
  const b = brand(brandName);
  const ind = industryShape(industry);
  const sub = (subdomain && subdomain.trim()) || "stores.[brand].co.za";
  const bSlug = brandSlug(brandName);

  return {
    // Locator-page (whole brand)
    locMetaTitle: `Find a ${b} Near You | ${ind.service}`,
    locMetaDesc:  `Use the ${b} store locator to find your nearest location. Get directions, trading hours, and contact details for all ${b} stores across South Africa.`,
    // Per-location page
    metaTitle:    `${b} Sandton City | ${ind.service}`,
    metaDesc:     `Visit ${b} Sandton City for ${ind.service.toLowerCase()}. Expert advice in-store. Find us today and get directions, hours, and contact details.`,
    h1:           `${ind.service} at ${b} Sandton City`,
    pageDesc:     `${b} Sandton City offers ${ind.service.toLowerCase()} for customers in Johannesburg. With expert in-store advice and same-day service, ${b} Sandton City keeps the community connected and well-served.`,
    urlSlug:      `${sub}/${ind.slug}-sandton-city-${bSlug}-sandton`,
  };
}

// Resolve final value for a SEO card: client edit (if any) else auto example
function resolveSeoValue(s, key) {
  const edit = (s.seoEdits[key] || "").trim();
  if (edit) return edit;
  const ex = seoExamples(s.brandName, s.industry, s.subdomain);
  return ex[key];
}

Object.assign(window, {
  SOCIAL_PLATFORMS, SOCIAL_PLACEHOLDERS, GOOGLE_FONTS, REVIEW_PLATFORMS, RADIUS_OPTIONS,
  INDUSTRIES, INDUSTRY_SEO,
  LOCATOR_LAYOUTS, SEARCH_LAYOUTS, RESULTS_LAYOUTS,
  LOCATION_LAYOUTS, ABOUT_LAYOUTS, REVIEW_LAYOUTS_OPTS,
  STEPS, DEFAULT_STATE, DEMO_PRESET,
  DEFAULT_PRIMARY, DEFAULT_ACCENT,
  seoExamples, brand, brandSlug, industryShape, resolveSeoValue,
});
