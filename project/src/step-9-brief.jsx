/* Local Pages Workshop — Step 9 (Review & Timeline) + Brief output */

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

function Step9_Review({ s, set }) {
  const enabledBlocks = BLOCKS.filter(b => b.fixed || s.blocks[b.key]).map(b => b.label);

  const apList = [
    { label: "Meta Title",       key: "metaTitle" },
    { label: "Meta Description", key: "metaDesc" },
    { label: "H1 Tag",           key: "h1" },
    { label: "Page Description", key: "pageDesc" },
    { label: "URL Slug format",  key: "urlSlug" },
  ];

  return (
    <>
      <div className="summary-grid">
        <div className="summary-card">
          <p className="summary-card-title">Brand</p>
          <dl>
            <dt>Name</dt>           <dd>{s.brandName || "—"}</dd>
            <dt>Subdomain</dt>      <dd className="mono" style={{ fontSize: 12 }}>{s.subdomain || "—"}</dd>
            <dt>Homepage</dt>       <dd className="mono" style={{ fontSize: 12 }}>{s.homepageUrl || "—"}</dd>
            <dt>Store count</dt>    <dd>{s.storeCount || "—"}</dd>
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
                    {s.gscApproach === "self" ? "Client self-serve" : "SP with access"}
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
        <strong>Do not link to your Local Pages from your main website until we give you the go-ahead.</strong> If Google crawls the pages before SEO content is ready, the first impression is very hard to undo.
      </Callout>

      <div style={{ marginTop: 24, padding: 24, background: "var(--sp-violet-deep)", borderRadius: "var(--r-lg)", color: "white", textAlign: "center" }}>
        <p style={{ margin: 0, fontSize: 14, opacity: 0.7, letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 500 }}>You're ready</p>
        <p style={{ margin: "8px 0 16px", fontSize: 22, fontWeight: 500 }}>
          Generate your Production Brief →
        </p>
        <p style={{ margin: 0, fontSize: 13, opacity: 0.7, maxWidth: 480, marginLeft: "auto", marginRight: "auto" }}>
          The brief captures every selection from this workshop in a single document for Chris and the production team.
        </p>
      </div>
    </>
  );
}

// ============ BRIEF OUTPUT ============

function formatDate() {
  const d = new Date();
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" });
}

function buildPlainBrief(s) {
  const ex = seoExamples(s.brandName);
  const slug = ex.slug(s.subdomain);
  const div = "━━━━━━━━━━━━━━━━━━━━━━━━━━";
  const apList = [
    ["Meta Title",       "metaTitle"],
    ["Meta Description", "metaDesc"],
    ["H1 Tag",           "h1"],
    ["Page Description", "pageDesc"],
    ["URL Slug format",  "urlSlug"],
  ];
  const enabled = BLOCKS.filter(b => b.fixed || s.blocks[b.key]).map(b => b.label).join(", ");
  const ctas = s.ctas.filter(c => c.text).map(c => `${c.text} → ${c.linkType === "Direct URL" ? (c.url || "(no URL)") : c.url || "(replacement tag)"}`).join("; ");
  const ap = (key) => {
    const st = s.seoApprovals[key];
    const note = s.seoNotes[key];
    if (st === "approved") return "APPROVED";
    if (st === "changes") return `NEEDS CHANGES — ${note || "(no notes)"}`;
    return "PENDING";
  };

  return `LOCAL PAGES PRODUCTION BRIEF
Generated: ${formatDate()}

${div}
BRAND OVERVIEW
${div}
Brand name:          ${s.brandName || "—"}
Homepage URL:        ${s.homepageUrl || "—"}
Requested subdomain: ${s.subdomain || "—"}
Estimated stores:    ${s.storeCount || "—"}
Sign-up date:        ${formatDate()}

${div}
BRAND IDENTITY
${div}
Primary colour:      ${s.primaryColor.toUpperCase()}
Accent colour:       ${s.accentColor.toUpperCase()}
Font:                ${s.font}
Social platforms:    ${s.socials.join(", ") || "(none)"}
Mobile app:          ${s.hasApp ? `Yes — iOS: ${s.appleUrl || "(no URL)"}, Android: ${s.googlePlayUrl || "(no URL)"}` : "No"}

${div}
STORE LOCATOR CONFIG
${div}
Page layout:         Option ${s.locatorLayout + 1} — ${LOCATOR_LAYOUTS[s.locatorLayout].label}
Search layout:       Option ${s.searchLayout + 1} — ${SEARCH_LAYOUTS[s.searchLayout].label}
Results layout:      Option ${s.resultsLayout + 1} — ${RESULTS_LAYOUTS[s.resultsLayout].label}
Watermark:           ${s.watermark ? "On" : "Off"}

Search radii:        ${s.radii.map(r => `${r}km`).join(", ")} (default ${s.defaultRadius}km)
Google autocomplete: ${s.useGoogleAutocomplete ? "On" : "Off"}${s.useGoogleAutocomplete && s.limitAutocomplete ? " (limited to linked countries)" : ""}
Results per search:  ${s.resultsPerSearch}

${div}
LOCAL PAGE BLOCKS
${div}
Enabled blocks:      ${enabled}
Location block:      ${s.blocks.locationBlock ? `On — Layout ${s.locationLayout + 1} (${LOCATION_LAYOUTS[s.locationLayout].label})` : "Off"}
  CTAs:              ${ctas || "(none)"}
Banner:              ${s.blocks.banner ? `On — "${s.bannerCtaText}" → ${s.bannerCtaUrl || "(no URL)"}` : "Off"}
About Us:            ${s.blocks.aboutUs ? `On — Layout ${s.aboutLayout + 1} (${ABOUT_LAYOUTS[s.aboutLayout].label})` : "Off"}
Reviews:             ${s.reviewsOn ? `On — Platforms: ${s.reviewPlatforms.length ? s.reviewPlatforms.join(", ") : "all qualifying"}, min ${s.minStars}★` : "Off"}
Nearby Locations:    ${s.blocks.nearbyLocations ? "On" : "Off"}
FAQs:                ${s.blocks.faqs ? "On (when available)" : "Off"}

${div}
SEO CONTENT APPROVALS
${div}
${apList.map(([label, key]) => `${(label + ":").padEnd(20, " ")} ${ap(key)}`).join("\n")}

Example formats:
  Meta Title:        ${ex.metaTitle}
  Meta Description:  ${ex.metaDesc}
  H1:                ${ex.h1}
  Slug:              ${slug}

GSC approach:        ${s.gscApproach === "self" ? "Client self-serve (we send instructions)" : "SP with access (we submit on their behalf)"}

${div}
ANALYTICS
${div}
SP Analytics:        Always on (automatic)
Facebook Pixel:      ${s.facebookPixel ? (s.pixelId || "(no ID provided)") : "None"}
Google Tag Manager:  ${s.gtm ? (s.gtmId || "(no ID provided)") : "None"}

${div}
NEXT STEPS
${div}
1. AM creates Production Handover Brief and shares with Chris/Product
2. Client confirms who manages their DNS (for CName setup)
3. Client does NOT link to Local Pages until AM gives go-ahead
4. Chris configures platform per this brief
5. Listings Team briefs SEO content once client approves formats
6. GSC verification: ${s.gscApproach === "self" ? "client self-serve" : "SP with access"}
`;
}

function BriefDesigned({ s }) {
  const ex = seoExamples(s.brandName);
  const slug = ex.slug(s.subdomain);
  const enabled = BLOCKS.filter(b => b.fixed || s.blocks[b.key]);

  const SectionRow = ({ title, children }) => (
    <div className="brief-section">
      <h3 className="brief-section-title">{title}</h3>
      {children}
    </div>
  );

  return (
    <>
      <SectionRow title="Brand overview">
        <dl className="brief-kv">
          <dt>Brand name</dt>            <dd>{s.brandName || "—"}</dd>
          <dt>Homepage URL</dt>          <dd className="mono">{s.homepageUrl || "—"}</dd>
          <dt>Requested subdomain</dt>   <dd className="mono">{s.subdomain || "—"}</dd>
          <dt>Estimated stores</dt>      <dd>{s.storeCount || "—"}</dd>
          <dt>Sign-up date</dt>          <dd>{formatDate()}</dd>
        </dl>
      </SectionRow>

      <SectionRow title="Brand identity">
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
          <dt>Social platforms</dt>      <dd>{s.socials.join(", ") || "—"}</dd>
          <dt>Mobile app</dt>
          <dd>
            {s.hasApp
              ? <>Yes<br /><span className="mono" style={{ fontSize: 12, color: "var(--text-muted)" }}>iOS: {s.appleUrl || "(no URL)"}<br />Android: {s.googlePlayUrl || "(no URL)"}</span></>
              : "No"}
          </dd>
        </dl>
      </SectionRow>

      <SectionRow title="Store Locator config">
        <dl className="brief-kv">
          <dt>Page layout</dt>           <dd>Option {s.locatorLayout + 1} — {LOCATOR_LAYOUTS[s.locatorLayout].label}</dd>
          <dt>Search layout</dt>         <dd>Option {s.searchLayout + 1} — {SEARCH_LAYOUTS[s.searchLayout].label}</dd>
          <dt>Results layout</dt>        <dd>Option {s.resultsLayout + 1} — {RESULTS_LAYOUTS[s.resultsLayout].label}</dd>
          <dt>Watermark</dt>             <dd>{onOff(s.watermark)}</dd>
          <dt>Search radii</dt>          <dd>{s.radii.map(r => `${r}km`).join(", ")} <span style={{ color: "var(--text-muted)" }}>(default {s.defaultRadius}km)</span></dd>
          <dt>Google autocomplete</dt>   <dd>{onOff(s.useGoogleAutocomplete)}</dd>
          <dt>Results per search</dt>    <dd>{s.resultsPerSearch}</dd>
        </dl>
      </SectionRow>

      <SectionRow title="Local Page blocks">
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
              <dd>"{s.bannerCtaText}" → <span className="mono">{s.bannerCtaUrl || "(no URL)"}</span></dd>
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
      </SectionRow>

      <SectionRow title="SEO content approvals">
        <table className="approval-table" style={{ marginBottom: 16 }}>
          <thead>
            <tr><th>Element</th><th>Status</th><th>Brief to</th><th>Notes</th></tr>
          </thead>
          <tbody>
            {[
              ["Meta Title", "metaTitle", "Listings Team"],
              ["Meta Description", "metaDesc", "Listings Team"],
              ["H1 Tag", "h1", "Chris / Product"],
              ["Page Description", "pageDesc", "Listings Team / BM"],
              ["URL Slug format", "urlSlug", "Chris / Product"],
            ].map(([label, key, briefTo]) => (
              <tr key={key}>
                <td>{label}</td>
                <td>{statusLabel(s.seoApprovals[key])}</td>
                <td style={{ color: "var(--text-muted)" }}>{briefTo}</td>
                <td style={{ color: "var(--text-muted)" }}>{s.seoNotes[key] || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="brief-section-title" style={{ borderBottom: "none", paddingBottom: 0, marginBottom: 8, color: "var(--text-muted)" }}>Example formats</div>
        <dl className="brief-kv" style={{ fontSize: 13 }}>
          <dt>Meta Title</dt>       <dd className="mono">{ex.metaTitle}</dd>
          <dt>Meta Description</dt> <dd className="mono">{ex.metaDesc}</dd>
          <dt>H1</dt>               <dd className="mono">{ex.h1}</dd>
          <dt>Slug</dt>             <dd className="mono">{slug}</dd>
        </dl>

        <div style={{ marginTop: 12 }}>
          <dl className="brief-kv">
            <dt>GSC approach</dt>
            <dd><span className="status-pill on">{s.gscApproach === "self" ? "Client self-serve" : "SP with access"}</span></dd>
          </dl>
        </div>
      </SectionRow>

      <SectionRow title="Analytics">
        <dl className="brief-kv">
          <dt>SP Analytics</dt>          <dd><span className="status-pill on">Always on (automatic)</span></dd>
          <dt>Facebook Pixel</dt>        <dd>{s.facebookPixel ? <span className="mono">{s.pixelId || "(no ID)"}</span> : "None"}</dd>
          <dt>Google Tag Manager</dt>    <dd>{s.gtm ? <span className="mono">{s.gtmId || "(no ID)"}</span> : "None"}</dd>
        </dl>
      </SectionRow>

      <SectionRow title="Next steps">
        <ol style={{ paddingLeft: 20, margin: 0, fontSize: 14, lineHeight: 1.8, color: "var(--sp-violet-deep)" }}>
          <li>AM creates Production Handover Brief and shares with Chris/Product</li>
          <li>Client confirms who manages their DNS (for CName setup)</li>
          <li>Client does NOT link to Local Pages until AM gives go-ahead</li>
          <li>Chris configures platform per this brief</li>
          <li>Listings Team briefs SEO content once client approves formats</li>
          <li>GSC verification: {s.gscApproach === "self" ? "client self-serve" : "SP with access"}</li>
        </ol>
      </SectionRow>
    </>
  );
}

function BriefModal({ s, onClose }) {
  const [tab, setTab] = React.useState("designed");
  const [copied, setCopied] = React.useState(false);
  const plain = React.useMemo(() => buildPlainBrief(s), [s]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(plain);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      // fallback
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
            </div>
            <div className="brief-actions">
              <div className="brief-tabs">
                <button className={`brief-tab ${tab === "designed" ? "active" : ""}`} onClick={() => setTab("designed")}>Designed</button>
                <button className={`brief-tab ${tab === "plain" ? "active" : ""}`} onClick={() => setTab("plain")}>Plain text</button>
              </div>
              <button className="btn btn-ghost" style={{ background: "rgba(255,255,255,0.08)", color: "white", borderColor: "rgba(255,255,255,0.18)" }} onClick={handlePrint}>
                <Icon.Print size={14} /> Print
              </button>
              <button className="btn btn-pink" onClick={handleCopy}>
                <Icon.Copy size={14} /> {copied ? "Copied!" : "Copy brief"}
              </button>
              <button className="icon-btn" style={{ background: "rgba(255,255,255,0.08)", color: "white", border: "1px solid rgba(255,255,255,0.18)" }} onClick={onClose}>
                <Icon.X size={14} />
              </button>
            </div>
          </div>
          <div className="brief-body">
            {tab === "designed"
              ? <BriefDesigned s={s} />
              : <pre className="brief-plain">{plain}</pre>
            }
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Step9_Review, BriefModal, buildPlainBrief, TIMELINE });
