/* Local Pages Workshop — Steps 5 through 8 */

// ============ STEP 5: Local Page Layout & Blocks ============

const BLOCKS = [
  { key: "header",         label: "Header",            fixed: true,  note: "Brand logo, locator link, contact" },
  { key: "breadcrumb",     label: "Breadcrumb",        note: "Shows brand / store name trail" },
  { key: "banner",         label: "Banner",            note: "Requires a banner image from client" },
  { key: "aboutUs",        label: "About Us",          note: "Uses store description data" },
  { key: "locationBlock",  label: "Location Block",    note: "Address, hours, map, CTAs" },
  { key: "reviews",        label: "Reviews",           note: "Pulls from connected review platforms" },
  { key: "nearbyLocations",label: "Nearby Locations",  note: "Shows nearby stores" },
  { key: "faqs",           label: "FAQs",              note: "Only displays when FAQs exist" },
  { key: "footer",         label: "Footer",            fixed: true,  note: "Socials, app badges, legal" },
];

function Step5_LocalPage({ s, set }) {
  const updateBlocks = (key, on) => set({ blocks: { ...s.blocks, [key]: on } });
  const updateCta = (i, patch) => {
    const next = [...s.ctas];
    next[i] = { ...next[i], ...patch };
    set({ ctas: next });
  };
  const addCta = () => {
    if (s.ctas.length >= 4) return;
    set({ ctas: [...s.ctas, { text: "", linkType: "Direct URL", url: "" }] });
  };
  const removeCta = (i) => set({ ctas: s.ctas.filter((_, j) => j !== i) });

  return (
    <>
      <Section title="Page blocks" subtitle="Each store gets its own page. Choose the blocks that appear on every location page and the order they appear in.">
        <div className="stack">
          {BLOCKS.map(b => {
            const on = b.fixed ? true : s.blocks[b.key];
            return (
              <div key={b.key} className={`block-row ${b.fixed ? "fixed" : ""}`}>
                <div className="block-row-handle"><Icon.Drag /></div>
                <div className="block-row-info">
                  <span className="block-row-name">
                    {b.label}
                    {b.fixed && <span className="block-row-badge">Fixed</span>}
                  </span>
                  <span className="block-row-note">{b.note}</span>
                </div>
                {!b.fixed && (
                  <Toggle checked={on} onChange={(v) => updateBlocks(b.key, v)} />
                )}
              </div>
            );
          })}
        </div>
      </Section>

      {/* Location Block sub-options */}
      {s.blocks.locationBlock && (
        <Section title="Location block options" subtitle="Configure how each store's location panel is laid out.">
          <div className="sub-options">
            <p className="sub-options-title">Layout</p>
            <div className="option-grid cols-3">
              {LOCATION_LAYOUTS.map((opt, i) => {
                const Thumb = Thumbs.location[i];
                return (
                  <OptionCard
                    key={i}
                    selected={s.locationLayout === i}
                    isDefault={i === 0}
                    isCustomised={s.locationLayout !== 0}
                    onClick={() => set({ locationLayout: i })}
                    label={opt.label}
                  >
                    <Thumb />
                  </OptionCard>
                );
              })}
            </div>

            <p className="sub-options-title" style={{ marginTop: 8 }}>Operating hours</p>
            <div className="stack">
              <ToggleRow label="Show weekly open / close times" checked={s.showWeeklyHours} onChange={v => set({ showWeeklyHours: v })} />
              <ToggleRow label="Show special operating times" hint="E.g. extended holiday hours." checked={s.showSpecialHours} onChange={v => set({ showSpecialHours: v })} />
              <ToggleRow label="Show public holidays" checked={s.showPublicHolidays} onChange={v => set({ showPublicHolidays: v })} />
            </div>
            <div className="three-col">
              <Field label="Hours separator character">
                <Input value={s.hoursSeparator} onChange={e => set({ hoursSeparator: e.target.value })} maxLength={3} />
              </Field>
              <Field label="Operating hours display style">
                <Select value={s.hoursDisplay} onChange={e => set({ hoursDisplay: e.target.value })} options={["List", "Inline", "Grouped"]} />
              </Field>
              <Field label="Special hours display style">
                <Select value={s.specialHoursDisplay} onChange={e => set({ specialHoursDisplay: e.target.value })} options={["Replace", "Append", "Highlight"]} />
              </Field>
            </div>

            <p className="sub-options-title" style={{ marginTop: 8 }}>
              Location CTAs
              <span style={{ fontSize: 11, color: "var(--text-muted)", marginLeft: 8, textTransform: "none", letterSpacing: 0, fontWeight: 400 }}>
                Up to 4 buttons. Typical examples: Book Now, Order Online, View Menu.
              </span>
            </p>
            <div className="cta-repeater">
              {s.ctas.map((cta, i) => (
                <div key={i} className="cta-row">
                  <Input placeholder="Button text" value={cta.text} onChange={e => updateCta(i, { text: e.target.value })} />
                  <Select
                    value={cta.linkType}
                    onChange={e => updateCta(i, { linkType: e.target.value })}
                    options={["Direct URL", "Replacement Tag"]}
                  />
                  {cta.linkType === "Direct URL"
                    ? <Input placeholder="https://..." value={cta.url} onChange={e => updateCta(i, { url: e.target.value })} />
                    : <Input placeholder="[BookingURL]" value={cta.url} onChange={e => updateCta(i, { url: e.target.value })} />
                  }
                  <button className="icon-btn" onClick={() => removeCta(i)} disabled={s.ctas.length === 1} title="Remove">
                    <Icon.Trash size={14} />
                  </button>
                </div>
              ))}
              {s.ctas.length < 4 && (
                <button className="add-cta" onClick={addCta}>
                  <Icon.Plus size={14} style={{ verticalAlign: -2, marginRight: 4 }} />
                  Add another CTA
                </button>
              )}
            </div>
          </div>
        </Section>
      )}

      {/* Banner sub-options */}
      {s.blocks.banner && (
        <Section title="Banner options">
          <div className="sub-options">
            <div className="two-col">
              <Field
                label="Banner title"
                hint="Auto-populated from brand name. Override with a campaign tagline if needed."
              >
                <Input value={s.bannerTitle} onChange={e => set({ bannerTitle: e.target.value })} placeholder={s.brandName || "[BrandName]"} />
              </Field>
              <Field
                label="Banner description"
                hint="Keep to one sentence. Use the store's short description or a brand tagline."
              >
                <Input value={s.bannerDesc} onChange={e => set({ bannerDesc: e.target.value })} />
              </Field>
              <Field
                label="CTA button text"
                hint="Use action verbs: Book Now, View Menu, Order Online, Shop Now, Get Directions."
              >
                <Input value={s.bannerCtaText} onChange={e => set({ bannerCtaText: e.target.value })} />
              </Field>
              <Field
                label="CTA link"
                hint="Link to the brand's primary action page. Must be a full URL including https://."
              >
                <Input value={s.bannerCtaUrl} onChange={e => set({ bannerCtaUrl: e.target.value })} placeholder="https://..." />
              </Field>
              <Field
                label="CTA button image (optional)"
                hint="If you want to use an image button instead of text. Recommended size: 200 × 50 px."
                span={2}
              >
                <Input value={s.bannerCtaImageUrl} onChange={e => set({ bannerCtaImageUrl: e.target.value })} placeholder="https://... (leave blank to use text button)" />
              </Field>
            </div>

            <Callout kind="info">
              <strong>Banner image must be supplied by the client.</strong> Minimum <strong>1200 × 400 px</strong>, landscape orientation. The image sits behind the title and description text.
            </Callout>

            <ToggleRow
              label="Enable text shadow on banner title & description"
              hint="Recommended if your banner image is dark, busy, or has low contrast with white text."
              checked={s.bannerTextShadow}
              onChange={v => set({ bannerTextShadow: v })}
            />
          </div>
        </Section>
      )}

      {/* About Us sub-options */}
      {s.blocks.aboutUs && (
        <Section title="About Us options">
          <div className="sub-options">
            <p className="sub-options-title">Layout</p>
            <div className="option-grid cols-2" style={{ maxWidth: 560 }}>
              {ABOUT_LAYOUTS.map((opt, i) => {
                const Thumb = Thumbs.about[i];
                return (
                  <OptionCard
                    key={i}
                    selected={s.aboutLayout === i}
                    isDefault={i === 0}
                    isCustomised={s.aboutLayout !== 0}
                    onClick={() => set({ aboutLayout: i })}
                    label={opt.label}
                  >
                    <Thumb />
                  </OptionCard>
                );
              })}
            </div>
            <div className="two-col">
              <Field label="Section title">
                <Input value={s.aboutTitle} onChange={e => set({ aboutTitle: e.target.value })} />
              </Field>
              <Field label="Subtitle">
                <Input value={s.aboutSubtitle} onChange={e => set({ aboutSubtitle: e.target.value })} />
              </Field>
            </div>
            <Callout kind="info">
              Description source: <span className="mono">[StoreLongDescription]</span> — pulled per store from store data.
            </Callout>
          </div>
        </Section>
      )}
    </>
  );
}

// ============ STEP 6: Reviews Configuration ============

function Step6_Reviews({ s, set }) {
  const togglePlatform = (p) => {
    const next = s.reviewPlatforms.includes(p)
      ? s.reviewPlatforms.filter(x => x !== p)
      : [...s.reviewPlatforms, p];
    set({ reviewPlatforms: next });
  };

  const renderStars = () => {
    const v = s.minStars;
    const full = Math.floor(v);
    const half = v - full >= 0.5;
    return (
      <div className="star-row">
        {[0,1,2,3,4].map(i => {
          if (i < full) return <span key={i} className="star"><Icon.Star filled size={22} /></span>;
          if (i === full && half) return <span key={i} className="star"><Icon.StarHalf size={22} /></span>;
          return <span key={i} className="star empty"><Icon.Star filled={false} size={22} /></span>;
        })}
      </div>
    );
  };

  return (
    <>
      <Section title="Reviews block">
        <ToggleRow
          label="Show reviews on Local Pages?"
          hint="Pulls real customer reviews from connected platforms."
          checked={s.reviewsOn}
          onChange={v => set({ reviewsOn: v })}
        />
      </Section>

      {s.reviewsOn && (
        <>
          <Section title="Layout">
            <div className="option-grid cols-2" style={{ maxWidth: 560 }}>
              {REVIEW_LAYOUTS_OPTS.map((opt, i) => {
                const Thumb = Thumbs.reviews[i];
                return (
                  <OptionCard
                    key={i}
                    selected={s.reviewsLayout === i}
                    isDefault={i === 0}
                    isCustomised={s.reviewsLayout !== 0}
                    onClick={() => set({ reviewsLayout: i })}
                    label={opt.label}
                  >
                    <Thumb />
                  </OptionCard>
                );
              })}
            </div>
          </Section>

          <Section title="Section copy & quality threshold">
            <div className="two-col">
              <Field label="Review section title">
                <Input value={s.reviewsTitle} onChange={e => set({ reviewsTitle: e.target.value })} />
              </Field>
              <Field label="Minimum star rating" hint="Reviews below this won't display.">
                <div className="stars">
                  <div className="stepper">
                    <button className="stepper-btn" onClick={() => set({ minStars: Math.max(1, +(s.minStars - 0.5).toFixed(1)) })}>−</button>
                    <span className="stepper-value">{s.minStars.toFixed(1)}</span>
                    <button className="stepper-btn" onClick={() => set({ minStars: Math.min(5, +(s.minStars + 0.5).toFixed(1)) })}>+</button>
                  </div>
                  {renderStars()}
                </div>
              </Field>
            </div>
          </Section>

          <Section title="Review platforms" subtitle="Pick which sources to surface. Leave empty to show all available platforms with qualifying reviews.">
            <Callout kind="info">
              If no platforms are selected, all available platforms with qualifying reviews will show.
            </Callout>
            <div className="pill-group" style={{ marginTop: 16 }}>
              {REVIEW_PLATFORMS.map(p => (
                <Pill key={p} on={s.reviewPlatforms.includes(p)} onClick={() => togglePlatform(p)}>{p}</Pill>
              ))}
            </div>
          </Section>
        </>
      )}
    </>
  );
}

// ============ STEP 7: SEO Content Setup ============

// Two groups: locator-page (whole brand) and individual-location pages.
const SEO_CARDS_LOCATOR = [
  {
    key: "locMetaTitle", num: "L1",
    title: "Meta Title — Store Locator page",
    explainer: "The clickable blue link shown in Google when someone searches your brand + locator. One title for the whole brand.",
    limit: "50–60 characters", min: 50, max: 60,
    format: "Find a [Brand] Near You | [Industry Category]",
    briefTo: "Listings Team / Brand Manager",
  },
  {
    key: "locMetaDesc", num: "L2",
    title: "Meta Description — Store Locator page",
    explainer: "The grey text shown below the title in search results for the store locator page itself.",
    limit: "150–160 characters", min: 150, max: 160,
    format: "Use the [Brand] store locator to find your nearest location…",
    briefTo: "Listings Team / Brand Manager",
  },
];

const SEO_CARDS_LOCATION = [
  {
    key: "metaTitle", num: "01",
    title: "Meta Title (per location)",
    explainer: "The clickable blue link shown in Google search results. The single most important on-page SEO element. One template — placeholders populate per store.",
    limit: "50–60 characters", min: 50, max: 60,
    format: "[Brand] [Location] | [Industry Category]",
    briefTo: "Listings Team",
  },
  {
    key: "metaDesc", num: "02",
    title: "Meta Description (per location)",
    explainer: "The grey text shown below the title in search results. Affects click-through rate but not ranking directly.",
    limit: "150–160 characters", min: 150, max: 160,
    format: "[Brand] [Location] — [services + call to action]",
    briefTo: "Listings Team",
  },
  {
    key: "h1", num: "03",
    title: "H1 Tag (Main Heading)",
    explainer: "The main visible heading on the page. Google uses it to understand what the page is about.",
    limit: "20–70 characters", min: 20, max: 70,
    format: "[Industry Category] at [Brand] [Location]",
    briefTo: "Chris / Product",
  },
  {
    key: "pageDesc", num: "04",
    title: "Page Description (About section)",
    explainer: "The visible description text on each location page. Must be unique per store — duplicates are treated as duplicate content by Google.",
    limit: "200–500 characters", min: 200, max: 500,
    format: "Template with location & service placeholders that auto-populate per store.",
    briefTo: "Listings Team / Brand Manager",
  },
  {
    key: "urlSlug", num: "05",
    title: "URL Structure (Slugs)",
    explainer: "The last part of the URL for each location page. Hard to change after launch without losing SEO value — get this right first.",
    limit: "Dashes only · no forward slashes",
    format: "stores.[brand].co.za/[category]-[city]-[storename]",
    briefTo: "Chris / Product",
  },
];

// ---- Live preview renderer per card key ----
function SeoPreview({ cardKey, value, s, ex }) {
  const subdomain = s.subdomain || "stores.brand.co.za";
  switch (cardKey) {
    case "locMetaTitle":
      return (
        <div className="serp-preview">
          <div className="serp-url">{subdomain}</div>
          <div className="serp-title">{value}</div>
          <div className="serp-desc">{(s.seoEdits.locMetaDesc || ex.locMetaDesc).slice(0, 158)}</div>
        </div>
      );
    case "locMetaDesc":
      return (
        <div className="serp-preview">
          <div className="serp-url">{subdomain}</div>
          <div className="serp-title" style={{ color: "#681da8" }}>{s.seoEdits.locMetaTitle || ex.locMetaTitle}</div>
          <div className="serp-desc">{value}</div>
        </div>
      );
    case "metaTitle":
      return (
        <div className="serp-preview">
          <div className="serp-url">{subdomain} › sandton-city</div>
          <div className="serp-title">{value}</div>
          <div className="serp-desc">{(s.seoEdits.metaDesc || ex.metaDesc).slice(0, 158)}</div>
        </div>
      );
    case "metaDesc":
      return (
        <div className="serp-preview">
          <div className="serp-url">{subdomain} › sandton-city</div>
          <div className="serp-title" style={{ color: "#681da8" }}>{s.seoEdits.metaTitle || ex.metaTitle}</div>
          <div className="serp-desc">{value}</div>
        </div>
      );
    case "h1":
      return <div className="h1-preview"><p className="h1-preview-h1">{value}</p></div>;
    case "pageDesc":
      return (
        <div className="h1-preview">
          <p style={{ margin: 0, fontSize: 14, color: "var(--sp-violet-deep)", lineHeight: 1.6 }}>{value}</p>
        </div>
      );
    case "urlSlug":
      return (
        <div className="seo-card-format" style={{ background: "white", border: "1px solid var(--border)", fontSize: 13 }}>
          {value}
        </div>
      );
    default: return null;
  }
}

// One SEO card.
function SeoCardItem({ card, s, set, ex }) {
  const status = s.seoApprovals[card.key];
  const edit = s.seoEdits[card.key] || "";
  const autoValue = ex[card.key];
  const effective = (edit && edit.trim()) ? edit : autoValue;

  const editing = status === "changes";
  const displayedLen = editing ? edit.length : autoValue.length;
  const displayed = editing ? edit : autoValue;
  let cls = "";
  if (card.min) {
    if (displayed.length === 0) cls = "";
    else if (displayedLen < card.min || displayedLen > card.max) cls = "over";
    else cls = "ok";
  }

  const setStatus = (st) => {
    const patch = { seoApprovals: { ...s.seoApprovals, [card.key]: st } };
    // Seed the editable field with the auto example when entering "changes",
    // so the Input renders pre-filled and the user can backspace freely.
    if (st === "changes" && !(s.seoEdits[card.key] && s.seoEdits[card.key].trim())) {
      patch.seoEdits = { ...s.seoEdits, [card.key]: autoValue };
    }
    set(patch);
  };
  const setNotes = (n) =>
    set({ seoNotes: { ...s.seoNotes, [card.key]: n } });
  const setEdit = (v) =>
    set({ seoEdits: { ...s.seoEdits, [card.key]: v } });

  return (
    <div className={`seo-card ${status === "approved" ? "approved" : ""} ${status === "changes" ? "needs-changes" : ""}`}>
      <div className="seo-card-header">
        <div className="seo-card-title-wrap">
          <span className="seo-card-number">{card.num} · Brief to {card.briefTo}</span>
          <span className="seo-card-title">{card.title}</span>
        </div>
        <div className="seg-control">
          <button
            className={`seg-button approved ${status === "approved" ? "active" : ""}`}
            onClick={() => setStatus(status === "approved" ? null : "approved")}
          >
            <Icon.Check size={12} /> Approved
          </button>
          <button
            className={`seg-button changes ${status === "changes" ? "active" : ""}`}
            onClick={() => setStatus(status === "changes" ? null : "changes")}
          >
            <Icon.X size={12} /> Needs changes
          </button>
        </div>
      </div>

      <div className="seo-card-body">
        <p className="seo-card-explainer">{card.explainer}</p>

        <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          <span className="char-counter">Target: {card.limit}</span>
          {card.min && (
            <span className={`char-counter ${cls}`}>
              {editing ? "Current" : "Example"}: {displayedLen} chars {cls === "ok" ? "✓" : cls === "over" ? "— out of range" : ""}
            </span>
          )}
        </div>

        <div>
          <span className="seo-card-example-label">Format</span>
          <div className="seo-card-format">{card.format}</div>
        </div>

        <div>
          <span className="seo-card-example-label">Live preview</span>
          <SeoPreview cardKey={card.key} value={effective} s={s} ex={ex} />
        </div>

        {card.key === "urlSlug" && (
          <Callout kind="warning">
            Get the client to approve the slug format before briefing. Once live, changing slugs requires redirect management.
          </Callout>
        )}

        {status === "changes" && (
          <div className="seo-edit">
            <div className="seo-edit-label">
              <span>Client-edited {card.title.toLowerCase()}</span>
              {card.min && (
                <span className={`char-counter ${cls}`}>{displayedLen} / {card.max} chars</span>
              )}
            </div>
            {card.key === "pageDesc"
              ? <Textarea
                  value={edit}
                  onChange={(e) => setEdit(e.target.value)}
                  rows={5}
                />
              : <Input
                  value={edit}
                  onChange={(e) => setEdit(e.target.value)}
                />
            }
            <Field label="Notes for the Listings Team">
              <Textarea
                value={s.seoNotes[card.key]}
                onChange={e => setNotes(e.target.value)}
                placeholder="Why this needs changing, context for the writer, etc."
                rows={2}
              />
            </Field>
          </div>
        )}
      </div>
    </div>
  );
}

function Step7_SEO({ s, set }) {
  const ex = seoExamples(s.brandName, s.industry, s.subdomain);
  const industryMissing = !s.industry;

  return (
    <>
      <Callout kind="info">
        <strong>Two levels of SEO.</strong> Your store locator has a search page that customers land on first, and an individual page for each location. Both need their own SEO content — set them up separately below.
      </Callout>

      {industryMissing && (
        <div style={{ marginTop: 16 }}>
          <Callout kind="warning">
            <strong>Industry not set.</strong> Pick an industry on Step 1 — it drives the service text used in every example here.
          </Callout>
        </div>
      )}

      <Callout kind="critical">
        <strong>Every location page needs unique SEO content.</strong> If all stores share the same copy, Google treats them as duplicate content and rankings collapse. Approve formats here, then the Listings Team produces per-store variants.
      </Callout>

      {/* GROUP 1 — Store Locator Page */}
      <div className="seo-group">
        <span className="seo-group-num">Group 1</span>
        <h3 className="seo-group-title">Store Locator Page</h3>
        <span className="seo-group-sub">The main search page — one set of content for the whole brand.</span>
      </div>
      {SEO_CARDS_LOCATOR.map(card => (
        <SeoCardItem key={card.key} card={card} s={s} set={set} ex={ex} />
      ))}

      {/* GROUP 2 — Individual Location Pages */}
      <div className="seo-group">
        <span className="seo-group-num">Group 2</span>
        <h3 className="seo-group-title">Individual Location Pages</h3>
        <span className="seo-group-sub">One template that applies to every store — placeholders populate per location.</span>
      </div>
      {SEO_CARDS_LOCATION.map(card => (
        <SeoCardItem key={card.key} card={card} s={s} set={set} ex={ex} />
      ))}

      {/* GSC */}
      <Section title="Google Search Console (GSC) setup" subtitle="GSC is how Google discovers and indexes your Local Pages. Without it, pages may never rank.">
        <Callout kind="critical">
          <strong>This is the most commonly missed step.</strong> Without GSC verification and sitemap submission, Google may never discover the Local Pages.
        </Callout>
        <div style={{ marginTop: 16 }}>
          <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 0, marginBottom: 14, lineHeight: 1.6 }}>
            To allow Google to index your Local Pages, your <strong style={{ color: "var(--sp-violet)" }}>domain</strong> needs to be verified in Google Search Console. The easiest method is a <strong style={{ color: "var(--sp-violet)" }}>DNS TXT record</strong> added to your root domain — this covers your entire domain, including the Local Pages subdomain (<span className="mono">{s.subdomain || "stores.brand.co.za"}</span>). The sitemap is auto-generated at <span className="mono">/sitemap.xml</span> — no setup needed, just needs to be submitted.
          </p>
          <div className="stack">
            <label className="toggle-row" style={{ cursor: "pointer", borderColor: s.gscApproach === "self" ? "var(--sp-violet)" : undefined }}>
              <div className="toggle-row-label">
                <span className="toggle-row-label-text">Client will verify the domain and submit the sitemap themselves</span>
                <span className="toggle-row-label-hint">We'll send a step-by-step instructions doc.</span>
              </div>
              <input
                type="radio"
                name="gsc"
                checked={s.gscApproach === "self"}
                onChange={() => set({ gscApproach: "self" })}
                style={{ accentColor: "var(--sp-violet)" }}
              />
            </label>
            <label className="toggle-row" style={{ cursor: "pointer", borderColor: s.gscApproach === "sp" ? "var(--sp-violet)" : undefined }}>
              <div className="toggle-row-label">
                <span className="toggle-row-label-text">Client will give Social Places access to GSC</span>
                <span className="toggle-row-label-hint">We'll verify the domain and submit the sitemap on their behalf.</span>
              </div>
              <input
                type="radio"
                name="gsc"
                checked={s.gscApproach === "sp"}
                onChange={() => set({ gscApproach: "sp" })}
                style={{ accentColor: "var(--sp-violet)" }}
              />
            </label>
          </div>
        </div>
      </Section>
    </>
  );
}

// ============ STEP 8: Analytics & Tracking ============

function Step8_Analytics({ s, set }) {
  return (
    <>
      <Callout kind="success">
        <strong>SP Google Analytics is always on</strong> for all Local Pages. You don't need to do anything for this — it runs automatically and feeds the SP analytics dashboard.
      </Callout>

      <Section title="Additional tracking tools" subtitle="If your brand uses its own analytics, we can install them alongside ours.">
        <div className="stack">
          <ToggleRow
            label="Do you use a Facebook Pixel?"
            checked={s.facebookPixel}
            onChange={v => set({ facebookPixel: v })}
          />
          {s.facebookPixel && (
            <Field label="Facebook Pixel ID">
              <Input value={s.pixelId} onChange={e => set({ pixelId: e.target.value })} placeholder="e.g. 284756192038475" />
            </Field>
          )}

          <ToggleRow
            label="Do you use Google Tag Manager?"
            checked={s.gtm}
            onChange={v => set({ gtm: v })}
          />
          {s.gtm && (
            <Field label="GTM Container ID" hint="Format: GTM-XXXXXXX">
              <Input value={s.gtmId} onChange={e => set({ gtmId: e.target.value })} placeholder="GTM-XXXXXXX" />
            </Field>
          )}
        </div>
      </Section>

      <Callout kind="info">
        Client analytics tools run <strong>alongside</strong> SP analytics — not instead of them. You'll get both feeds.
      </Callout>
    </>
  );
}

Object.assign(window, { Step5_LocalPage, Step6_Reviews, Step7_SEO, Step8_Analytics, BLOCKS, SEO_CARDS_LOCATOR, SEO_CARDS_LOCATION });
