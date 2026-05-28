/* Local Pages Workshop — primitives + reusable UI bits */

// ============ ICONS (inline SVG, fa-thin style) ============

const Icon = {
  Check: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12l5 5L20 6" />
    </svg>
  ),
  X: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  ),
  ArrowLeft: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  ),
  ArrowRight: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  ),
  Sparkle: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
    </svg>
  ),
  Plus: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  ),
  Trash: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6h18M8 6V4a1 1 0 011-1h6a1 1 0 011 1v2M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
    </svg>
  ),
  Info: ({ size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v.01M11 12h1v5h1" />
    </svg>
  ),
  Warn: ({ size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.3 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
      <path d="M12 9v4M12 17v.01" />
    </svg>
  ),
  Critical: ({ size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v6M12 17v.01" />
    </svg>
  ),
  Success: ({ size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12l3 3 5-6" />
    </svg>
  ),
  Copy: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
    </svg>
  ),
  Print: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2M6 14h12v8H6z" />
    </svg>
  ),
  Download: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4v12M6 10l6 6 6-6M4 20h16" />
    </svg>
  ),
  Star: ({ filled = true, size = 22 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
      <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3 1.2-6.5L2.5 9.4l6.6-.9L12 2.5z" />
    </svg>
  ),
  StarHalf: ({ size = 22 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
      <defs><linearGradient id="halfStar"><stop offset="50%" stopColor="currentColor" /><stop offset="50%" stopColor="transparent" /></linearGradient></defs>
      <path fill="url(#halfStar)" d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3 1.2-6.5L2.5 9.4l6.6-.9L12 2.5z" />
    </svg>
  ),
  Drag: () => (
    <svg width="14" height="20" viewBox="0 0 14 20" fill="currentColor"><circle cx="4" cy="4" r="1.5"/><circle cx="10" cy="4" r="1.5"/><circle cx="4" cy="10" r="1.5"/><circle cx="10" cy="10" r="1.5"/><circle cx="4" cy="16" r="1.5"/><circle cx="10" cy="16" r="1.5"/></svg>
  ),
};

// ============ FIELD ============

function Field({ label, hint, required, children, charCounter, span = 1 }) {
  return (
    <div className="field" style={{ gridColumn: span > 1 ? `span ${span}` : undefined }}>
      <label className="label">
        {label}{required && <span className="req">*</span>}
        {charCounter && <span style={{ float: "right" }}>{charCounter}</span>}
        {hint && <span className="label-hint">{hint}</span>}
      </label>
      {children}
    </div>
  );
}

function Input(props) { return <input className="input" {...props} />; }
function Textarea(props) { return <textarea className="textarea" {...props} />; }
function Select({ options, ...props }) {
  return (
    <select className="select" {...props}>
      {options.map(o => typeof o === "string"
        ? <option key={o} value={o}>{o}</option>
        : <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
}

// ============ TOGGLE ============

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      className={`toggle ${checked ? "on" : ""}`}
      onClick={() => onChange(!checked)}
      aria-pressed={checked}
    />
  );
}

function ToggleRow({ label, hint, checked, onChange }) {
  return (
    <div className="toggle-row">
      <div className="toggle-row-label">
        <span className="toggle-row-label-text">{label}</span>
        {hint && <span className="toggle-row-label-hint">{hint}</span>}
      </div>
      <Toggle checked={checked} onChange={onChange} />
    </div>
  );
}

// ============ PILL ============

function Pill({ children, on, onClick }) {
  return (
    <button type="button" className={`pill ${on ? "on" : ""}`} onClick={onClick}>
      {on && <span className="pill-check"><Icon.Check size={12} /></span>}
      {children}
    </button>
  );
}

// ============ OPTION CARD ============

function OptionCard({ selected, isDefault, isCustomised, onClick, label, children }) {
  return (
    <button
      type="button"
      className={`option-card ${selected ? "selected" : ""} ${selected && isCustomised ? "customised" : ""}`}
      onClick={onClick}
    >
      <div className="option-card-thumb">{children}</div>
      <div className="option-card-label">
        {label}
        {isDefault && <span className="option-card-default-badge">Default</span>}
      </div>
    </button>
  );
}

// ============ CALLOUT ============

function Callout({ kind = "info", children }) {
  const IconMap = { info: Icon.Info, warning: Icon.Warn, critical: Icon.Critical, success: Icon.Success };
  const I = IconMap[kind] || Icon.Info;
  return (
    <div className={`callout ${kind}`}>
      <div className="callout-icon"><I /></div>
      <div className="callout-body">{children}</div>
    </div>
  );
}

// ============ SECTION ============

function Section({ title, subtitle, children, style }) {
  return (
    <div className="section" style={style}>
      {title && <h3 className="section-title">{title}</h3>}
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
      {children}
    </div>
  );
}

// ============ CONFETTI (decorative dots) ============

function ConfettiBackdrop() {
  const dots = [
    { x: "6%",  y: "12%", s: 14, c: "var(--sp-lilac)" },
    { x: "92%", y: "8%",  s: 22, c: "var(--sp-pink)" },
    { x: "94%", y: "85%", s: 12, c: "var(--sp-yellow)" },
    { x: "3%",  y: "70%", s: 18, c: "var(--sp-teal)" },
    { x: "88%", y: "45%", s: 8,  c: "var(--sp-blue)" },
    { x: "2%",  y: "40%", s: 10, c: "var(--sp-yellow)" },
    { x: "50%", y: "4%",  s: 6,  c: "var(--sp-teal)" },
  ];
  return (
    <>
      {dots.map((d, i) => (
        <span key={i} className="confetti" style={{
          left: d.x, top: d.y, width: d.s, height: d.s,
          background: d.c, opacity: 0.25,
        }} />
      ))}
    </>
  );
}

// ============ EXPORT ============

Object.assign(window, {
  Icon, Field, Input, Textarea, Select,
  Toggle, ToggleRow, Pill, OptionCard, Callout, Section, ConfettiBackdrop,
});
