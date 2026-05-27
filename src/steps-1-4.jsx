/* Local Pages Workshop — Steps 1 through 4 */

// ============ STEP 1: Brand Setup ============

function Step1_BrandSetup({ s, set }) {
  return (
    <>
      <Section>
        <div className="two-col">
          <Field label="Brand name" required>
            <Input
              value={s.brandName}
              onChange={e => set({ brandName: e.target.value })}
              placeholder="e.g. MTN"
            />
          </Field>
          <Field label="Industry / Category" required hint="Drives the service category used in SEO examples.">
            <Select
              value={s.industry}
              onChange={e => set({ industry: e.target.value })}
              options={[{ value: "", label: "Select an industry…" }, ...INDUSTRIES.map(i => ({ value: i, label: i }))]}
            />
          </Field>
          <Field label="Main website URL" required hint="The brand's primary public website.">
            <Input
              value={s.homepageUrl}
              onChange={e => set({ homepageUrl: e.target.value })}
              placeholder="e.g. https://www.brand.co.za"
            />
          </Field>
          <Field label="Requested subdomain" required hint="Where your Local Pages will live.">
            <Input
              value={s.subdomain}
              onChange={e => set({ subdomain: e.target.value })}
              placeholder="e.g. stores.brand.co.za"
            />
          </Field>
        </div>
      </Section>

      <Callout kind="info">
        <strong>About the subdomain.</strong> Your Local Pages must live on a subdomain of your main domain (e.g. <span className="mono">stores.brand.co.za</span>). Your DNS provider will need to add a CName record — we'll handle the SSL.
      </Callout>
    </>
  );
}

// ============ STEP 2: Brand Identity ============

function Step2_BrandIdentity({ s, set }) {
  const toggleSocial = (p) => {
    const next = s.socials.includes(p)
      ? s.socials.filter(x => x !== p)
      : [...s.socials, p];
    set({ socials: next });
  };

  return (
    <>
      <Section title="Brand colours" subtitle="Your Local Pages will inherit your brand identity. Share the basics and we'll match your look.">
        <div className="two-col" style={{ marginBottom: 16 }}>
          <Field label="Primary colour" hint="Buttons, headings, key UI">
            <div className="swatch-row">
              <label className="swatch" style={{ background: s.primaryColor }}>
                <input type="color" value={s.primaryColor} onChange={e => set({ primaryColor: e.target.value })} />
              </label>
              <input
                className="input hex-input"
                value={s.primaryColor}
                onChange={e => set({ primaryColor: e.target.value })}
                maxLength={7}
              />
            </div>
          </Field>
          <Field label="Accent colour" hint="Highlights, CTAs, links">
            <div className="swatch-row">
              <label className="swatch" style={{ background: s.accentColor }}>
                <input type="color" value={s.accentColor} onChange={e => set({ accentColor: e.target.value })} />
              </label>
              <input
                className="input hex-input"
                value={s.accentColor}
                onChange={e => set({ accentColor: e.target.value })}
                maxLength={7}
              />
            </div>
          </Field>
        </div>
        <Callout kind="info">
          <strong>Tip:</strong> Use your brand's hex codes from your CI document. If you don't have them handy, we can colour-pick from your website.
        </Callout>
      </Section>

      <Section title="Typography">
        <Field label="Brand font" hint="A Google Font that matches your brand's look.">
          <Select
            value={s.font}
            onChange={e => set({ font: e.target.value })}
            options={GOOGLE_FONTS}
          />
        </Field>
      </Section>

      <Section title="Social media platforms" subtitle="Toggle the platforms that should appear in the footer of every page. Add the brand's URL for each one — if left blank, we'll mark it as 'to be confirmed' in the brief.">
        <div className="social-list">
          {SOCIAL_PLATFORMS.map(p => {
            const on = s.socials.includes(p);
            return (
              <div key={p} className={`social-row ${on ? "on" : ""}`}>
                <div className="social-row-head">
                  <button
                    type="button"
                    className={`pill ${on ? "on" : ""}`}
                    onClick={() => toggleSocial(p)}
                    style={{ minWidth: 132, justifyContent: "flex-start" }}
                  >
                    {on && <span className="pill-check"><Icon.Check size={12} /></span>}
                    {p}
                  </button>
                  {on && (
                    <Input
                      value={s.socialUrls[p] || ""}
                      onChange={e => set({ socialUrls: { ...s.socialUrls, [p]: e.target.value } })}
                      placeholder={SOCIAL_PLACEHOLDERS[p]}
                      style={{ flex: 1 }}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      <Section title="Mobile app">
        <ToggleRow
          label="Does your brand have a mobile app?"
          hint="If yes, we'll show app store badges in the footer."
          checked={s.hasApp}
          onChange={v => set({ hasApp: v })}
        />
        {s.hasApp && (
          <div className="two-col" style={{ marginTop: 16 }}>
            <Field label="Apple App Store URL">
              <Input value={s.appleUrl} onChange={e => set({ appleUrl: e.target.value })} placeholder="https://apps.apple.com/..." />
            </Field>
            <Field label="Google Play URL">
              <Input value={s.googlePlayUrl} onChange={e => set({ googlePlayUrl: e.target.value })} placeholder="https://play.google.com/..." />
            </Field>
          </div>
        )}
      </Section>
    </>
  );
}

// ============ STEP 3: Store Locator Layout ============

function Step3_LocatorLayout({ s, set }) {
  return (
    <>
      <Section title="Page layout" subtitle="This is what your customers see when they search for a store. Pick the layout that best matches how you want it to look.">
        <div className="option-grid cols-3">
          {LOCATOR_LAYOUTS.map((opt, i) => {
            const Thumb = Thumbs.locator[i];
            return (
              <OptionCard
                key={i}
                selected={s.locatorLayout === i}
                isDefault={i === 0}
                isCustomised={s.locatorLayout !== 0}
                onClick={() => set({ locatorLayout: i })}
                label={opt.label}
              >
                <Thumb />
              </OptionCard>
            );
          })}
        </div>
      </Section>

      <Section title="Branding">
        <ToggleRow
          label="Show 'Powered by Social Places' watermark?"
          hint="Off by default. Most brands prefer a clean, fully white-labelled locator."
          checked={s.watermark}
          onChange={v => set({ watermark: v })}
        />
      </Section>
    </>
  );
}

// ============ STEP 4: Search & Results Configuration ============

function Step4_SearchResults({ s, set }) {
  const toggleRadius = (r) => {
    const next = s.radii.includes(r) ? s.radii.filter(x => x !== r) : [...s.radii, r].sort((a, b) => a - b);
    if (next.length === 0) return; // require at least one
    set({ radii: next, defaultRadius: next.includes(s.defaultRadius) ? s.defaultRadius : next[0] });
  };

  return (
    <>
      <Section title="Search layout" subtitle="How the search panel is presented on the locator page.">
        <div className="option-grid cols-4">
          {SEARCH_LAYOUTS.map((opt, i) => {
            const Thumb = Thumbs.search[i];
            return (
              <OptionCard
                key={i}
                selected={s.searchLayout === i}
                isDefault={i === 0}
                isCustomised={s.searchLayout !== 0}
                onClick={() => set({ searchLayout: i })}
                label={opt.label}
              >
                <Thumb />
              </OptionCard>
            );
          })}
        </div>
      </Section>

      <Section title="Search copy" subtitle="The text customers see in and around the search box.">
        <div className="two-col">
          <Field label="Main title">
            <Input value={s.searchTitle} onChange={e => set({ searchTitle: e.target.value })} />
          </Field>
          <Field label="Subtitle">
            <Input value={s.searchSubtitle} onChange={e => set({ searchSubtitle: e.target.value })} />
          </Field>
          <Field label="“Use my location” button text">
            <Input value={s.useLocationText} onChange={e => set({ useLocationText: e.target.value })} />
          </Field>
          <Field label="Search input placeholder">
            <Input value={s.searchPlaceholder} onChange={e => set({ searchPlaceholder: e.target.value })} />
          </Field>
          <Field label="Apply button text">
            <Input value={s.applyText} onChange={e => set({ applyText: e.target.value })} />
          </Field>
          <Field label="Reset button text">
            <Input value={s.resetText} onChange={e => set({ resetText: e.target.value })} />
          </Field>
        </div>
      </Section>

      <Section title="Search radius" subtitle="Which radii customers can pick from, and which is selected by default.">
        <div style={{ display: "flex", gap: 24, alignItems: "flex-end", flexWrap: "wrap" }}>
          <Field label="Available radii" hint="Multi-select, at least one required.">
            <div className="pill-group">
              {RADIUS_OPTIONS.map(r => (
                <Pill key={r} on={s.radii.includes(r)} onClick={() => toggleRadius(r)}>{r}km</Pill>
              ))}
            </div>
          </Field>
          <Field label="Default radius" hint="Shown selected when the page loads.">
            <Select
              value={s.defaultRadius}
              onChange={e => set({ defaultRadius: parseInt(e.target.value, 10) })}
              options={s.radii.map(r => ({ value: r, label: `${r}km` }))}
            />
          </Field>
        </div>
      </Section>

      <Section title="Search behaviour">
        <div className="stack">
          <ToggleRow
            label="Show search attributes filter block"
            hint="Only relevant if attributes are configured (accessibility, dietary, etc)."
            checked={s.showAttributesFilter}
            onChange={v => set({ showAttributesFilter: v })}
          />
          <ToggleRow
            label="Use Google Places autocomplete for search"
            hint="Requires a Google Maps API key. Tech Team to set up."
            checked={s.useGoogleAutocomplete}
            onChange={v => set({ useGoogleAutocomplete: v })}
          />
          <ToggleRow
            label="Limit autocomplete to linked store countries"
            hint="Prevents customers from typing in irrelevant locations."
            checked={s.limitAutocomplete}
            onChange={v => set({ limitAutocomplete: v })}
          />
        </div>
      </Section>

      <Section title="Results layout">
        <div className="option-grid cols-2" style={{ maxWidth: 560 }}>
          {RESULTS_LAYOUTS.map((opt, i) => {
            const Thumb = Thumbs.results[i];
            return (
              <OptionCard
                key={i}
                selected={s.resultsLayout === i}
                isDefault={i === 0}
                isCustomised={s.resultsLayout !== 0}
                onClick={() => set({ resultsLayout: i })}
                label={opt.label}
              >
                <Thumb />
              </OptionCard>
            );
          })}
        </div>
      </Section>

      <Section title="Result settings">
        <div className="two-col">
          <Field label="Total results shown per search">
            <Input
              type="number"
              min="1"
              max="50"
              value={s.resultsPerSearch}
              onChange={e => set({ resultsPerSearch: parseInt(e.target.value, 10) || 1 })}
            />
          </Field>
          <Field label="Result card button text">
            <Input value={s.resultButtonText} onChange={e => set({ resultButtonText: e.target.value })} />
          </Field>
          <Field label="No-locations-found message" span={2}>
            <Textarea
              value={s.noResultsText}
              onChange={e => set({ noResultsText: e.target.value })}
              rows={2}
            />
          </Field>
        </div>
        <div className="stack" style={{ marginTop: 16 }}>
          <ToggleRow
            label="Listing name is a clickable link to the Local Page"
            checked={s.nameIsLink}
            onChange={v => set({ nameIsLink: v })}
          />
          <ToggleRow
            label="Show number of locations found"
            checked={s.showResultCount}
            onChange={v => set({ showResultCount: v })}
          />
          <ToggleRow
            label='Show user&apos;s result location ("near My Location")'
            checked={s.showNearLocation}
            onChange={v => set({ showNearLocation: v })}
          />
        </div>
      </Section>
    </>
  );
}

Object.assign(window, { Step1_BrandSetup, Step2_BrandIdentity, Step3_LocatorLayout, Step4_SearchResults });
