/* Local Pages Workshop — Step 9 (Review & Timeline) + 3-tab brief output */

const TIMELINE = [
  { label: "CName & SSL",            time: "~3 days (72-hr window)" },
  { label: "Platform Configuration", time: "~3–5 days" },
  { label: "SEO Content & Approval", time: "~1–2 weeks" },
  { label: "Go-Live & GSC",          time: "~1 week" },
];

function statusLabel(st) {
  if (st === "approved") return <span className="status-pill approved"><Icon.Check size={11} /> Approved</span>;
  if (st === "changes") return <span className="status-pill changes"><Icon.X size={11} /> Needs changes</span>;
  return <span className="status-pill off">Pending</span>;
}

function onOff(v) {
  return v
    ? <span className="status-pill on">On</span>
    : <span className="status-pill off">Off</span>;
}

function coloursUnconfirmed(s) {
  const norm = (h) => (h || "").trim().toUpperCase();
  const dp = (window.DEFAULT_PRIMARY || "#413A60").toUpperCase();
  const da = (window.DEFAULT_ACCENT || "#B980D0").toUpperCase();
  return norm(s.primaryColor) === dp && norm(s.accentColor) === da;
}

function downloadSummary(s) {
  const safeBrand = (s.brandName || "Brand").replace(/[^a-zA-Z0-9]+/g, "");
  const d = new Date();
  const datePart = `${String(d.getDate()).padStart(2, "0")}${d.toLocaleString("en-GB", { month: "short" })}${d.getFullYear()}`;
  const filename = `LocalPages_Summary_${safeBrand}_${datePart}`;
  const originalTitle = document.title;
  document.title = filename;
  const restore = () => {
    document.title = originalTitle;
    window.removeEventListener("afterprint", restore);
  };
  window.addEventListener("afterprint", restore);
  // Belt and braces — also restore on a delay (Safari sometimes doesn't fire afterprint)
  setTimeout(() => { if (document.title === filename) restore(); }, 5000);
  window.print();
}

function Step9_Review({ s, set }) {
  const enabledBlocks = BLOCKS.filter(b => b.fixed || s.blocks[b.key]).map(b => b.label);

  const apList = [
    { label: "Locator Meta Title",       key: "locMetaTitle" },
    { label: "Locator Meta Description", key: "locMetaDesc" },
    { label: "Location Meta Title",      key: "metaTitle" },
    { label: "Location Meta Description",key: "metaDesc" },
    { label: "H1 Tag",                   key: "h1" },
    { label: "Page Description",         key: "pageDesc" },
    { label: "URL Slug format",          key: "urlSlug" },
  ];

  const printDate = (() => {
    const d = new Date();
    return d.toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" });
  })();

  return (
    <>
      <div className="summary-toolbar print-hide">
        <span className="summary-toolbar-title">
          Review the workshop selections below, then download a summary PDF for your records.
        </span>
        <button
          type="button"
          className="btn btn-pink"
          onClick={() => downloadSummary(s)}
        >
          <Icon.Download size={16} />
          Download Summary
        </button>
      </div>

      <div className="print-region">
        {/* Page 1 chrome — appears at the top of the printed PDF */}
        <div className="print-header">
          <img src="assets/logo-primary.png" alt="Social Places" />
          <div className="print-header-meta">
            <strong>{s.brandName || "Unnamed brand"}</strong>
            <span>Local Pages Workshop · {printDate}</span>
          </div>
        </div>
        <span className="print-title">Local Pages Workshop Summary</span>
        <span className="print-subtitle">Review of all workshop selections and production timeline.</span>

      <div className="summary-grid">
        <div className="summary-card">
          <p className="summary-card-title">Brand</p>
          <dl>
            <dt>Name</dt>           <dd>{s.brandName || "—"}</dd>
            <dt>Industry</dt>       <dd>{s.industry || <span style={{ color: "var(--sp-pink)" }}>Not set</span>}</dd>
            <dt>Subdomain</dt>      <dd className="mono" style={{ fontSize: 12 }}>{s.subdomain || "—"}</dd>
            <dt>Homepage</dt>       <dd className="mono" style={{ fontSize: 12 }}>{s.homepageUrl || "—"}</dd>
          </dl>
        </div>

        <div className="summary-card">
          <p className="summary-card-title">Identity</p>
          <dl>
            <dt>Primary</dt>
            <dd>
              <span className="brief-swatch">
                <span className="brief-swatch-box" style={{ background: s.primaryColor }}></span>
                <span className="mono" style={{ fontSize: 12 }}>{s.primaryColor.toUpperCase()}</span>
              </span>
            </dd>
            <dt>Accent</dt>
            <dd>
              <span className="brief-swatch">
                <span className="brief-swatch-box" style={{ background: s.accentColor }}></span>
                <span className="mono" style={{ fontSize: 12 }}>{s.accentColor.toUpperCase()}</span>
              </span>
            </dd>
            <dt>Font</dt>           <dd>{s.font}</dd>
            <dt>Social</dt>         <dd>{s.socials.length ? s.socials.join(", ") : "—"}</dd>
            <dt>Mobile app</dt>     <dd>{s.hasApp ? "Yes" : "No"}</dd>
          </dl>
        </div>

        <div className="summary-card">
          <p className="summary-card-title">Store Locator</p>
          <dl>
            <dt>Page layout</dt>    <dd>{LOCATOR_LAYOUTS[s.locatorLayout].label}</dd>
            <dt>Search layout</dt>  <dd>{SEARCH_LAYOUTS[s.searchLayout].label}</dd>
            <dt>Results layout</dt> <dd>{RESULTS_LAYOUTS[s.resultsLayout].label}</dd>
            <dt>Watermark</dt>      <dd>{onOff(s.watermark)}</dd>
          </dl>
        </div>

        <div className="summary-card">
          <p className="summary-card-title">Local Page blocks</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {enabledBlocks.map(b => (
              <span key={b} className="status-pill on">{b}</span>
            ))}
          </div>
        </div>

        <div className="summary-card" style={{ gridColumn: "1 / -1" }}>
          <p className="summary-card-title">SEO content approvals</p>
          <table className="approval-table">
            <thead>
              <tr><th>Element</th><th>Status</th><th>Notes</th></tr>
            </thead>
            <tbody>
              {apList.map(a => (
                <tr key={a.key}>
                  <td>{a.label}</td>
                  <td>{statusLabel(s.seoApprovals[a.key])}</td>
                  <td style={{ color: "var(--text-muted)" }}>{s.seoNotes[a.key] || "—"}</td>
                </tr>
              ))}
              <tr>
                <td>GSC approach</td>
                <td colSpan="2">
                  <span className="status-pill on">
                    {s.gscApproach === "self" ? "Client self-serve (domain verification)" : "SP with access (we verify the domain)"}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="summary-card" style={{ gridColumn: "1 / -1" }}>
          <p className="summary-card-title">Analytics</p>
          <dl style={{ gridTemplateColumns: "max-content 1fr max-content 1fr" }}>
            <dt>SP Analytics</dt>   <dd><span className="status-pill on">Always on</span></dd>
            <dt>Facebook Pixel</dt> <dd>{s.facebookPixel ? <span className="mono">{s.pixelId || "(no ID)"}</span> : "None"}</dd>
            <dt>GTM</dt>            <dd>{s.gtm ? <span className="mono">{s.gtmId || "(no ID)"}</span> : "None"}</dd>
          </dl>
        </div>
      </div>

      <Section title="Production timeline" subtitle="What happens between approval here and your Local Pages going live." style={{ marginTop: 24 }}>
        <div className="print-page-break"></div>
        <div className="timeline">
          {TIMELINE.map((t, i) => (
            <div key={i} className="timeline-stage">
              <span className="timeline-stage-num">{i + 1}</span>
              <span className="timeline-stage-label">{t.label}</span>
              <span className="timeline-stage-time">{t.time}</span>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 13, color: "var(--text-muted)", margin: "8px 0 0" }}>
          <strong style={{ color: "var(--sp-violet)" }}>Total: 2–4 weeks</strong> to full production launch.
        </p>
      </Section>

      <Callout kind="warning">
        <strong>Your website must NOT link to Local Pages until we give you the go-ahead.</strong> If Google crawls the pages before SEO content is ready, the first impression is very hard to undo.
      </Callout>

        {/* Print footer — repeats on every printed page */}
        <div className="print-footer">
          <span>Local Pages Workshop — Confidential</span>
          <span>{s.brandName || "—"} · {printDate}</span>
        </div>
      </div>

      <div className="print-hide" style={{ marginTop: 24, padding: 24, background: "var(--sp-violet-deep)", borderRadius: "var(--r-lg)", color: "white", textAlign: "center" }}>
        <p style={{ margin: 0, fontSize: 14, opacity: 0.7, letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 500 }}>You're ready</p>
        <p style={{ margin: "8px 0 16px", fontSize: 22, fontWeight: 500 }}>
          Generate your Production Brief →
        </p>
        <p style={{ margin: 0, fontSize: 13, opacity: 0.7, maxWidth: 540, marginLeft: "auto", marginRight: "auto" }}>
          The brief is split into three tabs — one for each team that owns part of the build: Tech Team, Product Team, and Listings Team.
        </p>
      </div>
    </>
  );
}

// ============ BRIEF OUTPUT — 3 AUDIENCE TABS ============

function formatDate() {
  const d = new Date();
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" });
}

const div = "━━━━━━━━━━━━━━━━━━━━━━━━━━";

// Resolve any seo card final text (client edit or auto-generated)
function effSeo(s) {
  const ex = seoExamples(s.brandName, s.industry, s.subdomain);
  const out = {};
  for (const k of Object.keys(ex)) {
    const edit = (s.seoEdits[k] || "").trim();
    out[k] = edit || ex[k];
  }
  return out;
}

function approvalText(s, key) {
  const st = s.seoApprovals[key];
  const note = s.seoNotes[key];
  if (st === "approved") return "APPROVED";
  if (st === "changes") return `NEEDS CHANGES — ${note || "(no notes)"}`;
  return "PENDING";
}

// ============ TAB 1: TECH TEAM ============
function buildTechPlain(s) {
  const socials = s.socials.map(p => `${p}: ${s.socialUrls[p] || "(to be confirmed)"}`).join("\n                       ");
  return `LOCAL PAGES — TECH TEAM BRIEF
Generated: ${formatDate()}
Brand: ${s.brandName || "—"}

${div}
DOMAIN & DNS
${div}
Brand homepage:        ${s.homepageUrl || "—"}
Requested subdomain:   ${s.subdomain || "—"}
DNS owner:             To be confirmed by client
CName setup:           Required (Tech Team to provide value)
SSL:                   Handled by Tech Team

${div}
PLATFORM CONFIG (handover to Product Team)
${div}
Primary colour:        ${s.primaryColor.toUpperCase()}
Accent colour:         ${s.accentColor.toUpperCase()}
Font:                  ${s.font}
Locator page layout:   ${LOCATOR_LAYOUTS[s.locatorLayout].label}
Search layout:         ${SEARCH_LAYOUTS[s.searchLayout].label}
Results layout:        ${RESULTS_LAYOUTS[s.resultsLayout].label}
Watermark:             ${s.watermark ? "On" : "Off"}
Google autocomplete:   ${s.useGoogleAutocomplete ? `On${s.limitAutocomplete ? " (limited to linked countries)" : ""} — Tech Team to provision Maps API key` : "Off"}

${div}
ANALYTICS / TRACKING
${div}
SP Analytics:          Always on (automatic)
Facebook Pixel:        ${s.facebookPixel ? (s.pixelId || "(no ID provided)") : "None"}
Google Tag Manager:    ${s.gtm ? (s.gtmId || "(no ID provided)") : "None"}

${div}
GOOGLE SEARCH CONSOLE
${div}
Verification approach: ${s.gscApproach === "self" ? "Client self-serves" : "SP has GSC access"}
Verification method:   DNS TXT record on root domain (${(s.homepageUrl || "—").replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "") || "[brand].co.za"})
                       — covers all subdomains including ${s.subdomain || "stores.[brand].co.za"}
Sitemap:               Auto-generated at /sitemap.xml — submit after verification

${div}
SOCIAL & APP LINKS (for footer)
${div}
Platforms:             ${socials || "(none)"}
Mobile app:            ${s.hasApp ? `Yes — iOS: ${s.appleUrl || "(no URL)"} | Android: ${s.googlePlayUrl || "(no URL)"}` : "No"}

${div}
NEXT STEPS
${div}
1. Confirm DNS provider with client
2. Issue CName instructions; client to add record
3. Provision SSL after CName resolves
4. If Google autocomplete is on: provision Maps API key
5. ${s.gscApproach === "self" ? "Send GSC verification instructions to client" : "Request GSC access from client"}
`;
}

// ============ TAB 2: PRODUCT TEAM ============
function buildProductPlain(s) {
  const enabled = BLOCKS.filter(b => b.fixed || s.blocks[b.key]).map(b => b.label).join(", ");
  const ctas = s.ctas.filter(c => c.text).map(c => `  ${c.text} → ${c.linkType === "Direct URL" ? (c.url || "(no URL)") : c.url || "(replacement tag)"}`).join("\n") || "  (none)";
  const radii = s.radii.map(r => `${r}km`).join(", ");
  const socials = s.socials.map(p => `  ${p.padEnd(14, " ")}${s.socialUrls[p] || "(to be confirmed)"}`).join("\n");
  return `LOCAL PAGES — PRODUCT TEAM BRIEF
Generated: ${formatDate()}
Brand: ${s.brandName || "—"}

${coloursUnconfirmed(s) ? `⚠️  BRAND COLOURS NOT CONFIRMED DURING WORKSHOP.
    Please colour-pick primary and accent from the client's website
    (${s.homepageUrl || "[homepage URL]"}) before configuring the theme.

` : ""}${div}
THEME
${div}
Primary colour:        ${s.primaryColor.toUpperCase()}${coloursUnconfirmed(s) ? "  (SP default — UNCONFIRMED)" : ""}
Accent colour:         ${s.accentColor.toUpperCase()}${coloursUnconfirmed(s) ? "  (SP default — UNCONFIRMED)" : ""}
Font:                  ${s.font}
Watermark:             ${s.watermark ? "On" : "Off"}

${div}
STORE LOCATOR PAGE
${div}
Page layout:           Option ${s.locatorLayout + 1} — ${LOCATOR_LAYOUTS[s.locatorLayout].label}
Search layout:         Option ${s.searchLayout + 1} — ${SEARCH_LAYOUTS[s.searchLayout].label}
Results layout:        Option ${s.resultsLayout + 1} — ${RESULTS_LAYOUTS[s.resultsLayout].label}
Search radii:          ${radii} (default ${s.defaultRadius}km)
Results per search:    ${s.resultsPerSearch}
Result button text:    ${s.resultButtonText}

Search copy:
  Title:               ${s.searchTitle}
  Subtitle:            ${s.searchSubtitle}
  Location btn text:   ${s.useLocationText}
  Search placeholder:  ${s.searchPlaceholder}
  Apply / Reset:       ${s.applyText} / ${s.resetText}

Behaviour:
  Attributes filter:   ${s.showAttributesFilter ? "Show" : "Hide"}
  Google autocomplete: ${s.useGoogleAutocomplete ? "On" : "Off"}${s.useGoogleAutocomplete && s.limitAutocomplete ? " (limited to linked countries)" : ""}
  Name as link:        ${s.nameIsLink ? "Yes" : "No"}
  Show result count:   ${s.showResultCount ? "Yes" : "No"}
  Show user location:  ${s.showNearLocation ? "Yes" : "No"}

${div}
INDIVIDUAL LOCATION PAGES
${div}
Blocks enabled:        ${enabled}

Location block:        ${s.blocks.locationBlock ? `Layout ${s.locationLayout + 1} — ${LOCATION_LAYOUTS[s.locationLayout].label}` : "Off"}
  Weekly hours:        ${s.showWeeklyHours ? "Show" : "Hide"}
  Special hours:       ${s.showSpecialHours ? "Show" : "Hide"} (display style: ${s.specialHoursDisplay})
  Public holidays:     ${s.showPublicHolidays ? "Show" : "Hide"}
  Hours separator:     "${s.hoursSeparator}"
  Display style:       ${s.hoursDisplay}

Location CTAs:
${ctas}

Banner:                ${s.blocks.banner ? "On" : "Off"}
  Title:               ${s.bannerTitle || s.brandName || "[BrandName]"}
  Description:         ${s.bannerDesc}
  CTA text:            ${s.bannerCtaText}
  CTA link:            ${s.bannerCtaUrl || "(no URL)"}
  CTA button image:    ${s.bannerCtaImageUrl || "(text button)"}
  Text shadow:         ${s.bannerTextShadow ? "On" : "Off"}

About Us:              ${s.blocks.aboutUs ? `Layout ${s.aboutLayout + 1} — ${ABOUT_LAYOUTS[s.aboutLayout].label}` : "Off"}
  Section title:       ${s.aboutTitle}
  Subtitle:            ${s.aboutSubtitle}

Reviews:               ${s.reviewsOn ? `On — Layout ${s.reviewsLayout + 1} (${REVIEW_LAYOUTS_OPTS[s.reviewsLayout].label})` : "Off"}
  Section title:       ${s.reviewsTitle}
  Min star rating:     ${s.minStars}★
  Platforms:           ${s.reviewPlatforms.length ? s.reviewPlatforms.join(", ") : "All qualifying platforms"}

${div}
SOCIAL & APP LINKS (footer)
${div}
${socials || "  (none)"}
Mobile app:            ${s.hasApp ? `Yes — iOS: ${s.appleUrl || "(no URL)"} | Android: ${s.googlePlayUrl || "(no URL)"}` : "No"}

${div}
NEXT STEPS
${div}
1. ${coloursUnconfirmed(s) ? "Colour-pick brand from client website BEFORE theme configuration" : "Configure theme using brand colours above"}
2. Apply locator + search + results layouts per this brief
3. Configure each location-page block per the settings above
4. Notify AM when staging is ready for client review
`;
}

// ============ TAB 3: LISTINGS TEAM ============
function buildListingsPlain(s) {
  const ev = effSeo(s);
  const ap = (k) => approvalText(s, k);
  const indDisplay = s.industry || "(NOT SET — please confirm with AM)";

  return `LOCAL PAGES — LISTINGS TEAM BRIEF
Generated: ${formatDate()}
Brand: ${s.brandName || "—"}

${div}
INDUSTRY / CATEGORY
${div}
${indDisplay}
(Used to populate all service keywords across SEO content.)

${div}
STORE LOCATOR PAGE
${div}
The store locator search page itself — one set of meta data for the whole brand.

Meta title:            ${ap("locMetaTitle")}
  Value:               ${ev.locMetaTitle}

Meta description:      ${ap("locMetaDesc")}
  Value:               ${ev.locMetaDesc}

${div}
INDIVIDUAL LOCATION PAGES
${div}
One template that applies to every location — placeholders ([Suburb], [StoreName], etc) populate per store. SEO writers should produce per-store variants based on these formats.

Meta title format:     ${ap("metaTitle")}
  Value:               ${ev.metaTitle}

Meta description fmt:  ${ap("metaDesc")}
  Value:               ${ev.metaDesc}

H1 format:             ${ap("h1")}
  Value:               ${ev.h1}

Page description:      ${ap("pageDesc")}
  Value:               ${ev.pageDesc}

URL slug format:       ${ap("urlSlug")}
  Value:               ${ev.urlSlug}

${div}
NEXT STEPS
${div}
1. Review approved formats above
2. For anything marked NEEDS CHANGES, apply notes and re-submit to AM
3. Once all elements are APPROVED, brief writers to produce per-store variants
4. Each location must have UNIQUE content — duplicates harm Google rankings
`;
}

// ============ DESIGNED RENDERERS ============

function BriefSection({ title, children }) {
  return (
    <div className="brief-section">
      <h3 className="brief-section-title">{title}</h3>
      {children}
    </div>
  );
}

function TechDesigned({ s }) {
  const rootDomain = (s.homepageUrl || "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "") || "[brand].co.za";
  return (
    <>
      <BriefSection title="Domain & DNS">
        <dl className="brief-kv">
          <dt>Brand homepage</dt>      <dd className="mono">{s.homepageUrl || "—"}</dd>
          <dt>Requested subdomain</dt> <dd className="mono">{s.subdomain || "—"}</dd>
          <dt>CName setup</dt>         <dd>Required — Tech Team to provide value</dd>
          <dt>SSL</dt>                 <dd>Handled by Tech Team</dd>
        </dl>
      </BriefSection>

      <BriefSection title="Platform config (handover to Product Team)">
        <dl className="brief-kv">
          <dt>Primary colour</dt>
          <dd>
            <span className="brief-swatch">
              <span className="brief-swatch-box" style={{ background: s.primaryColor }}></span>
              <span className="mono">{s.primaryColor.toUpperCase()}</span>
            </span>
          </dd>
          <dt>Accent colour</dt>
          <dd>
            <span className="brief-swatch">
              <span className="brief-swatch-box" style={{ background: s.accentColor }}></span>
              <span className="mono">{s.accentColor.toUpperCase()}</span>
            </span>
          </dd>
          <dt>Font</dt>                  <dd>{s.font}</dd>
          <dt>Locator layout</dt>        <dd>{LOCATOR_LAYOUTS[s.locatorLayout].label}</dd>
          <dt>Google autocomplete</dt>   <dd>{s.useGoogleAutocomplete ? <>On <span style={{ color: "var(--sp-pink)" }}>— provision Maps API key</span></> : "Off"}</dd>
        </dl>
      </BriefSection>

      <BriefSection title="Google Search Console">
        <dl className="brief-kv">
          <dt>Verification</dt>          <dd><span className="status-pill on">{s.gscApproach === "self" ? "Client self-serves" : "SP has GSC access"}</span></dd>
          <dt>Method</dt>                <dd>DNS TXT record on <span className="mono">{rootDomain}</span> — covers all subdomains</dd>
          <dt>Sitemap</dt>               <dd className="mono">/sitemap.xml — auto-generated</dd>
        </dl>
      </BriefSection>

      <BriefSection title="Analytics">
        <dl className="brief-kv">
          <dt>SP Analytics</dt>          <dd><span className="status-pill on">Always on</span></dd>
          <dt>Facebook Pixel</dt>        <dd>{s.facebookPixel ? <span className="mono">{s.pixelId || "(no ID)"}</span> : "None"}</dd>
          <dt>Google Tag Manager</dt>    <dd>{s.gtm ? <span className="mono">{s.gtmId || "(no ID)"}</span> : "None"}</dd>
        </dl>
      </BriefSection>

      <BriefSection title="Next steps">
        <ol style={{ paddingLeft: 20, margin: 0, fontSize: 14, lineHeight: 1.8, color: "var(--sp-violet-deep)" }}>
          <li>Confirm DNS provider with client</li>
          <li>Issue CName instructions; client adds record</li>
          <li>Provision SSL after CName resolves</li>
          {s.useGoogleAutocomplete && <li>Provision Maps API key for autocomplete</li>}
          <li>{s.gscApproach === "self" ? "Send GSC verification instructions to client" : "Request GSC access from client and verify domain on their behalf"}</li>
        </ol>
      </BriefSection>
    </>
  );
}

function ProductDesigned({ s }) {
  const enabled = BLOCKS.filter(b => b.fixed || s.blocks[b.key]);
  const unconfirmed = coloursUnconfirmed(s);
  return (
    <>
      {unconfirmed && (
        <div style={{ marginBottom: 24 }}>
          <Callout kind="warning">
            <strong>Brand colours not confirmed during workshop.</strong> Please colour-pick primary and accent from the client's website ({s.homepageUrl || "[homepage]"}) before configuring the theme.
          </Callout>
        </div>
      )}

      <BriefSection title="Theme">
        <dl className="brief-kv">
          <dt>Primary colour</dt>
          <dd>
            <span className="brief-swatch">
              <span className="brief-swatch-box" style={{ background: s.primaryColor }}></span>
              <span className="mono">{s.primaryColor.toUpperCase()}</span>
              {unconfirmed && <span style={{ color: "var(--sp-pink)", fontSize: 12, marginLeft: 8 }}>UNCONFIRMED</span>}
            </span>
          </dd>
          <dt>Accent colour</dt>
          <dd>
            <span className="brief-swatch">
              <span className="brief-swatch-box" style={{ background: s.accentColor }}></span>
              <span className="mono">{s.accentColor.toUpperCase()}</span>
              {unconfirmed && <span style={{ color: "var(--sp-pink)", fontSize: 12, marginLeft: 8 }}>UNCONFIRMED</span>}
            </span>
          </dd>
          <dt>Font</dt>                  <dd>{s.font}</dd>
          <dt>Watermark</dt>             <dd>{onOff(s.watermark)}</dd>
        </dl>
      </BriefSection>

      <BriefSection title="Store Locator page">
        <dl className="brief-kv">
          <dt>Page layout</dt>           <dd>Option {s.locatorLayout + 1} — {LOCATOR_LAYOUTS[s.locatorLayout].label}</dd>
          <dt>Search layout</dt>         <dd>Option {s.searchLayout + 1} — {SEARCH_LAYOUTS[s.searchLayout].label}</dd>
          <dt>Results layout</dt>        <dd>Option {s.resultsLayout + 1} — {RESULTS_LAYOUTS[s.resultsLayout].label}</dd>
          <dt>Search radii</dt>          <dd>{s.radii.map(r => `${r}km`).join(", ")} <span style={{ color: "var(--text-muted)" }}>(default {s.defaultRadius}km)</span></dd>
          <dt>Results per search</dt>    <dd>{s.resultsPerSearch}</dd>
          <dt>Search copy</dt>
          <dd>
            <div style={{ fontSize: 13, lineHeight: 1.6 }}>
              <div>Title: <strong>{s.searchTitle}</strong></div>
              <div>Subtitle: {s.searchSubtitle}</div>
              <div style={{ color: "var(--text-muted)" }}>"{s.useLocationText}" · "{s.searchPlaceholder}" · {s.applyText}/{s.resetText}</div>
            </div>
          </dd>
        </dl>
      </BriefSection>

      <BriefSection title="Individual Location Pages">
        <div style={{ marginBottom: 14, display: "flex", flexWrap: "wrap", gap: 6 }}>
          {enabled.map(b => (
            <span key={b.label} className="status-pill on">{b.label}</span>
          ))}
        </div>
        <dl className="brief-kv">
          {s.blocks.locationBlock && (
            <>
              <dt>Location block</dt>
              <dd>
                Layout {s.locationLayout + 1} — {LOCATION_LAYOUTS[s.locationLayout].label}
                <div style={{ marginTop: 6, fontSize: 12, color: "var(--text-muted)" }}>
                  CTAs: {s.ctas.filter(c => c.text).map((c, i) =>
                    <span key={i}>{i > 0 && " · "}{c.text} → {c.linkType === "Direct URL" ? (c.url || "(no URL)") : c.url || "(replacement tag)"}</span>
                  )}
                  {s.ctas.filter(c => c.text).length === 0 && "(none configured)"}
                </div>
              </dd>
            </>
          )}
          {s.blocks.banner && (
            <>
              <dt>Banner</dt>
              <dd>
                "{s.bannerCtaText}" → <span className="mono">{s.bannerCtaUrl || "(no URL)"}</span>
                {s.bannerCtaImageUrl && <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>Image button: <span className="mono">{s.bannerCtaImageUrl}</span></div>}
                {s.bannerTextShadow && <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>Text shadow: on</div>}
              </dd>
            </>
          )}
          {s.blocks.aboutUs && (
            <>
              <dt>About Us</dt>
              <dd>Layout {s.aboutLayout + 1} — {ABOUT_LAYOUTS[s.aboutLayout].label}</dd>
            </>
          )}
          {s.reviewsOn && (
            <>
              <dt>Reviews</dt>
              <dd>
                {s.reviewPlatforms.length ? s.reviewPlatforms.join(", ") : "All qualifying platforms"}
                <span style={{ color: "var(--text-muted)" }}> · min {s.minStars}★</span>
              </dd>
            </>
          )}
        </dl>
      </BriefSection>

      <BriefSection title="Social & app links (footer)">
        <dl className="brief-kv">
          {s.socials.length === 0 && <><dt>—</dt><dd>(none selected)</dd></>}
          {s.socials.map(p => (
            <React.Fragment key={p}>
              <dt>{p}</dt>
              <dd>
                {s.socialUrls[p]
                  ? <span className="mono" style={{ fontSize: 13 }}>{s.socialUrls[p]}</span>
                  : <span style={{ color: "var(--sp-pink)" }}>To be confirmed</span>}
              </dd>
            </React.Fragment>
          ))}
          <dt>Mobile app</dt>
          <dd>
            {s.hasApp
              ? <>
                  <div className="mono" style={{ fontSize: 12 }}>iOS: {s.appleUrl || "(no URL)"}</div>
                  <div className="mono" style={{ fontSize: 12 }}>Android: {s.googlePlayUrl || "(no URL)"}</div>
                </>
              : "No"}
          </dd>
        </dl>
      </BriefSection>
    </>
  );
}

function ListingsDesigned({ s }) {
  const ev = effSeo(s);
  const indMissing = !s.industry;

  const ApRow = ({ label, apKey, value }) => (
    <div style={{ paddingBottom: 14, marginBottom: 14, borderBottom: "1px solid var(--border-soft)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 6 }}>
        <strong style={{ color: "var(--sp-violet)", fontSize: 14 }}>{label}</strong>
        {statusLabel(s.seoApprovals[apKey])}
      </div>
      <div className="mono" style={{ fontSize: 13, color: "var(--sp-violet-deep)", lineHeight: 1.5, wordBreak: "break-word" }}>{value}</div>
      {s.seoNotes[apKey] && (
        <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 6, fontStyle: "italic" }}>
          Notes: {s.seoNotes[apKey]}
        </div>
      )}
    </div>
  );

  return (
    <>
      <BriefSection title="Industry / Category">
        {indMissing
          ? <Callout kind="warning"><strong>Industry not set.</strong> Please confirm the brand category with the AM before briefing writers.</Callout>
          : <div style={{ padding: 14, background: "var(--sp-bg-light)", borderRadius: "var(--r-md)", fontSize: 16, fontWeight: 500, color: "var(--sp-violet)" }}>{s.industry}</div>
        }
        <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 8 }}>
          The industry above drives the service keywords used throughout the SEO content.
        </p>
      </BriefSection>

      <BriefSection title="Store Locator page">
        <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 0, marginBottom: 16 }}>The store locator search page itself — one set of meta data for the whole brand.</p>
        <ApRow label="Meta title" apKey="locMetaTitle" value={ev.locMetaTitle} />
        <ApRow label="Meta description" apKey="locMetaDesc" value={ev.locMetaDesc} />
      </BriefSection>

      <BriefSection title="Individual Location Pages">
        <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 0, marginBottom: 16 }}>One template that applies to every location — placeholders populate per store. Writers must produce <strong>per-store variants</strong> from these formats.</p>
        <ApRow label="Meta title format" apKey="metaTitle" value={ev.metaTitle} />
        <ApRow label="Meta description format" apKey="metaDesc" value={ev.metaDesc} />
        <ApRow label="H1 format" apKey="h1" value={ev.h1} />
        <ApRow label="Page description" apKey="pageDesc" value={ev.pageDesc} />
        <ApRow label="URL slug format" apKey="urlSlug" value={ev.urlSlug} />
      </BriefSection>

      <BriefSection title="Next steps">
        <ol style={{ paddingLeft: 20, margin: 0, fontSize: 14, lineHeight: 1.8, color: "var(--sp-violet-deep)" }}>
          <li>Review approved formats above</li>
          <li>For anything marked <span className="status-pill changes">Needs changes</span>, apply notes and re-submit to AM</li>
          <li>Once all elements are <span className="status-pill approved">Approved</span>, brief writers to produce per-store variants</li>
          <li><strong>Each location must have UNIQUE content</strong> — duplicates harm Google rankings</li>
        </ol>
      </BriefSection>
    </>
  );
}

// ============ BRIEF MODAL ============

function BriefModal({ s, onClose }) {
  const [tab, setTab] = React.useState("tech");
  const [view, setView] = React.useState("designed"); // designed | plain
  const [copied, setCopied] = React.useState(false);

  const plain = React.useMemo(() => {
    if (tab === "tech") return buildTechPlain(s);
    if (tab === "product") return buildProductPlain(s);
    return buildListingsPlain(s);
  }, [tab, s]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(plain);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = plain;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrint = () => window.print();

  const tabMeta = {
    tech:     { name: "Tech Team",      owner: "DNS, SSL, GSC, tracking" },
    product:  { name: "Product Team",   owner: "Theme + platform config" },
    listings: { name: "Listings Team",  owner: "SEO content per store" },
  };
  const meta = tabMeta[tab];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>
        <div className="brief-screen">
          <div className="brief-header">
            <div>
              <h2>Local Pages Production Brief</h2>
              <div className="brief-header-meta">
                {s.brandName || "Unnamed brand"} · Generated {formatDate()}
              </div>
              <div className="brief-tabs" style={{ marginTop: 16 }}>
                <button className={`brief-tab ${tab === "tech" ? "active" : ""}`} onClick={() => setTab("tech")}>Tech Team</button>
                <button className={`brief-tab ${tab === "product" ? "active" : ""}`} onClick={() => setTab("product")}>Product Team</button>
                <button className={`brief-tab ${tab === "listings" ? "active" : ""}`} onClick={() => setTab("listings")}>Listings Team</button>
              </div>
            </div>

            <div className="brief-actions">
              <div className="brief-tabs">
                <button className={`brief-tab ${view === "designed" ? "active" : ""}`} onClick={() => setView("designed")}>Designed</button>
                <button className={`brief-tab ${view === "plain" ? "active" : ""}`} onClick={() => setView("plain")}>Plain text</button>
              </div>
              <button className="btn btn-ghost" style={{ background: "rgba(255,255,255,0.08)", color: "white", borderColor: "rgba(255,255,255,0.18)" }} onClick={handlePrint}>
                <Icon.Print size={14} /> Print
              </button>
              <button className="btn btn-pink" onClick={handleCopy}>
                <Icon.Copy size={14} /> {copied ? "Copied!" : `Copy ${meta.name} brief`}
              </button>
              <button className="icon-btn" style={{ background: "rgba(255,255,255,0.08)", color: "white", border: "1px solid rgba(255,255,255,0.18)" }} onClick={onClose}>
                <Icon.X size={14} />
              </button>
            </div>
          </div>

          <div className="brief-tab-banner">
            <div>
              <div className="brief-tab-banner-name">{meta.name}</div>
              <div className="brief-tab-banner-owner">{meta.owner}</div>
            </div>
          </div>

          <div className="brief-body">
            {view === "designed" ? (
              tab === "tech" ? <TechDesigned s={s} />
              : tab === "product" ? <ProductDesigned s={s} />
              : <ListingsDesigned s={s} />
            ) : (
              <pre className="brief-plain">{plain}</pre>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Step9_Review, BriefModal, TIMELINE, coloursUnconfirmed });
