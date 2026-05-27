/* Mini realistic UI thumbnails for layout pickers */

// 240x180 viewBox, consistent palette
const C = {
  bg: "#FFFFFF",
  surface: "#F7F5FC",
  border: "#E4E5E8",
  text: "#413A60",
  textDim: "#C9C3DC",
  mapBg: "#EAF2E8",
  mapRoad: "#FFFFFF",
  mapWater: "#D9E8F2",
  pin: "#F45197",
  primary: "#413A60",
  accent: "#B980D0",
};

// shared building blocks
const TextLine = ({ x, y, w = 30, h = 3, c = C.text }) => (
  <rect x={x} y={y} width={w} height={h} rx="1.5" fill={c} />
);

const MapBg = ({ x, y, w, h }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={C.mapBg} />
    {/* Water */}
    <path d={`M${x} ${y + h * 0.55} L${x + w * 0.3} ${y + h * 0.5} L${x + w * 0.45} ${y + h * 0.7} L${x + w * 0.3} ${y + h * 0.85} L${x} ${y + h * 0.9} Z`} fill={C.mapWater} opacity="0.7" />
    {/* Roads */}
    <line x1={x} y1={y + h * 0.3} x2={x + w} y2={y + h * 0.35} stroke={C.mapRoad} strokeWidth="2" />
    <line x1={x + w * 0.6} y1={y} x2={x + w * 0.55} y2={y + h} stroke={C.mapRoad} strokeWidth="2.5" />
    <line x1={x + w * 0.25} y1={y} x2={x + w * 0.3} y2={y + h} stroke={C.mapRoad} strokeWidth="1.5" />
    <line x1={x} y1={y + h * 0.7} x2={x + w} y2={y + h * 0.72} stroke={C.mapRoad} strokeWidth="1.5" />
    {/* Block shapes */}
    <rect x={x + w * 0.35} y={y + h * 0.4} width={w * 0.15} height={h * 0.2} fill="#E8EDD8" opacity="0.6" />
    <rect x={x + w * 0.7} y={y + h * 0.15} width={w * 0.18} height={h * 0.18} fill="#E8EDD8" opacity="0.6" />
  </g>
);

const Pin = ({ x, y, c = C.pin, size = 4 }) => (
  <g>
    <path d={`M${x} ${y} C${x - size} ${y - size * 1.2} ${x - size} ${y - size * 2.5} ${x} ${y - size * 2.5} C${x + size} ${y - size * 2.5} ${x + size} ${y - size * 1.2} ${x} ${y} Z`} fill={c} />
    <circle cx={x} cy={y - size * 1.6} r={size * 0.5} fill="white" />
  </g>
);

const ResultCard = ({ x, y, w, h }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="2" fill={C.bg} stroke={C.border} strokeWidth="0.5" />
    <TextLine x={x + 4} y={y + 4} w={w * 0.5} h={2.5} c={C.text} />
    <TextLine x={x + 4} y={y + 9} w={w * 0.75} h={1.5} c={C.textDim} />
    <TextLine x={x + 4} y={y + 12} w={w * 0.6} h={1.5} c={C.textDim} />
    <rect x={x + 4} y={y + h - 7} width={w * 0.4} height={4} rx="1" fill={C.primary} />
  </g>
);

const SearchBar = ({ x, y, w, h = 10, withButton = true }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="2" fill={C.bg} stroke={C.border} strokeWidth="0.5" />
    <circle cx={x + 4} cy={y + h / 2} r="1.5" fill="none" stroke={C.textDim} strokeWidth="0.6" />
    <line x1={x + 5} y1={y + h / 2 + 1} x2={x + 6.5} y2={y + h / 2 + 2.5} stroke={C.textDim} strokeWidth="0.6" />
    <TextLine x={x + 8} y={y + h / 2 - 1} w={w * 0.4} h="2" c={C.textDim} />
    {withButton && <rect x={x + w - 16} y={y + 2} width="14" height={h - 4} rx="1.5" fill={C.primary} />}
  </g>
);

// ============================
// STORE LOCATOR LAYOUTS (Step 3)
// ============================

const LayoutLocator1 = () => (
  // Map right, list left
  <svg viewBox="0 0 240 180" preserveAspectRatio="none">
    <rect width="240" height="180" fill={C.surface} />
    <rect x="0" y="0" width="240" height="22" fill={C.bg} />
    <SearchBar x="8" y="6" w="100" />
    {/* List */}
    <ResultCard x="8" y="30" w="100" h="32" />
    <ResultCard x="8" y="66" w="100" h="32" />
    <ResultCard x="8" y="102" w="100" h="32" />
    <ResultCard x="8" y="138" w="100" h="32" />
    {/* Map */}
    <g>
      <MapBg x="116" y="30" w="116" h="142" />
      <Pin x="155" y="80" />
      <Pin x="190" y="60" />
      <Pin x="172" y="120" />
      <Pin x="200" y="145" />
    </g>
  </svg>
);

const LayoutLocator2 = () => (
  // Map left, list right
  <svg viewBox="0 0 240 180" preserveAspectRatio="none">
    <rect width="240" height="180" fill={C.surface} />
    <rect x="0" y="0" width="240" height="22" fill={C.bg} />
    <SearchBar x="132" y="6" w="100" />
    <g>
      <MapBg x="8" y="30" w="116" h="142" />
      <Pin x="40" y="80" />
      <Pin x="80" y="60" />
      <Pin x="60" y="120" />
      <Pin x="100" y="145" />
    </g>
    <ResultCard x="132" y="30" w="100" h="32" />
    <ResultCard x="132" y="66" w="100" h="32" />
    <ResultCard x="132" y="102" w="100" h="32" />
    <ResultCard x="132" y="138" w="100" h="32" />
  </svg>
);

const LayoutLocator3 = () => (
  // Map top, list below
  <svg viewBox="0 0 240 180" preserveAspectRatio="none">
    <rect width="240" height="180" fill={C.surface} />
    <SearchBar x="8" y="6" w="224" />
    <g>
      <MapBg x="8" y="22" w="224" h="80" />
      <Pin x="60" y="60" />
      <Pin x="110" y="70" />
      <Pin x="160" y="50" />
      <Pin x="200" y="80" />
    </g>
    <ResultCard x="8" y="108" w="72" h="62" />
    <ResultCard x="84" y="108" w="72" h="62" />
    <ResultCard x="160" y="108" w="72" h="62" />
  </svg>
);

const LayoutLocator4 = () => (
  // List only
  <svg viewBox="0 0 240 180" preserveAspectRatio="none">
    <rect width="240" height="180" fill={C.surface} />
    <rect x="0" y="0" width="240" height="22" fill={C.bg} />
    <SearchBar x="8" y="6" w="224" />
    <ResultCard x="20" y="30" w="200" h="22" />
    <ResultCard x="20" y="56" w="200" h="22" />
    <ResultCard x="20" y="82" w="200" h="22" />
    <ResultCard x="20" y="108" w="200" h="22" />
    <ResultCard x="20" y="134" w="200" h="22" />
  </svg>
);

const LayoutLocator5 = () => (
  // Search centred, map full
  <svg viewBox="0 0 240 180" preserveAspectRatio="none">
    <MapBg x="0" y="0" w="240" h="180" />
    <Pin x="60" y="60" />
    <Pin x="160" y="50" />
    <Pin x="80" y="130" />
    <Pin x="200" y="140" />
    <Pin x="180" y="100" />
    {/* Floating search box */}
    <rect x="40" y="14" width="160" height="36" rx="4" fill={C.bg} filter="drop-shadow(0 2px 4px rgba(0,0,0,0.1))" />
    <SearchBar x="46" y="20" w="148" h="10" />
    <rect x="46" y="34" width="40" height="10" rx="2" fill={C.primary} />
    <rect x="90" y="34" width="40" height="10" rx="2" fill={C.bg} stroke={C.border} strokeWidth="0.5" />
  </svg>
);

const LayoutLocator6 = () => (
  // Conversational / form
  <svg viewBox="0 0 240 180" preserveAspectRatio="none">
    <rect width="240" height="180" fill={C.surface} />
    {/* Progress dots */}
    <circle cx="100" cy="22" r="3" fill={C.primary} />
    <line x1="103" y1="22" x2="117" y2="22" stroke={C.primary} strokeWidth="1" />
    <circle cx="120" cy="22" r="3" fill={C.primary} />
    <line x1="123" y1="22" x2="137" y2="22" stroke={C.textDim} strokeWidth="1" />
    <circle cx="140" cy="22" r="3" fill={C.textDim} />
    {/* Question */}
    <TextLine x="40" y="44" w="160" h="4" c={C.text} />
    <TextLine x="65" y="54" w="110" h="2" c={C.textDim} />
    {/* Option buttons */}
    <rect x="40" y="72" width="160" height="16" rx="3" fill={C.bg} stroke={C.border} strokeWidth="0.5" />
    <TextLine x="50" y="78" w="60" h="3" />
    <rect x="40" y="94" width="160" height="16" rx="3" fill={C.bg} stroke={C.accent} strokeWidth="1" />
    <TextLine x="50" y="100" w="80" h="3" />
    <rect x="40" y="116" width="160" height="16" rx="3" fill={C.bg} stroke={C.border} strokeWidth="0.5" />
    <TextLine x="50" y="122" w="70" h="3" />
    {/* Next */}
    <rect x="100" y="146" width="60" height="14" rx="3" fill={C.primary} />
  </svg>
);

// ============================
// SEARCH LAYOUTS (Step 4) — 4 options
// ============================

const SearchLayout1 = () => (
  // Standard with filters bar
  <svg viewBox="0 0 240 180" preserveAspectRatio="none">
    <rect width="240" height="180" fill={C.bg} />
    <TextLine x="20" y="14" w="80" h="6" c={C.text} />
    <TextLine x="20" y="24" w="120" h="2.5" c={C.textDim} />
    <SearchBar x="20" y="36" w="200" h="14" />
    {/* Filters bar */}
    <g>
      <rect x="20" y="56" width="40" height="10" rx="5" fill={C.surface} stroke={C.border} strokeWidth="0.5" />
      <rect x="64" y="56" width="40" height="10" rx="5" fill={C.surface} stroke={C.border} strokeWidth="0.5" />
      <rect x="108" y="56" width="40" height="10" rx="5" fill={C.primary} />
      <rect x="152" y="56" width="40" height="10" rx="5" fill={C.surface} stroke={C.border} strokeWidth="0.5" />
    </g>
    {/* Results */}
    <ResultCard x="20" y="74" w="200" h="22" />
    <ResultCard x="20" y="100" w="200" h="22" />
    <ResultCard x="20" y="126" w="200" h="22" />
    <ResultCard x="20" y="152" w="200" h="22" />
  </svg>
);

const SearchLayout2 = () => (
  // Clean with inline filters
  <svg viewBox="0 0 240 180" preserveAspectRatio="none">
    <rect width="240" height="180" fill={C.bg} />
    <TextLine x="20" y="18" w="100" h="6" c={C.text} />
    <g>
      <rect x="20" y="36" width="140" height="14" rx="3" fill={C.bg} stroke={C.border} strokeWidth="0.5" />
      <circle cx="28" cy="43" r="2" fill="none" stroke={C.textDim} strokeWidth="0.6" />
      <TextLine x="34" y="42" w="50" h="2" c={C.textDim} />
      {/* Inline select */}
      <rect x="100" y="36" width="40" height="14" rx="2" fill={C.surface} />
      <rect x="164" y="36" width="56" height="14" rx="3" fill={C.primary} />
    </g>
    <ResultCard x="20" y="62" w="200" h="26" />
    <ResultCard x="20" y="92" w="200" h="26" />
    <ResultCard x="20" y="122" w="200" h="26" />
    <ResultCard x="20" y="152" w="200" h="22" />
  </svg>
);

const SearchLayout3 = () => (
  // Minimal, location button centred
  <svg viewBox="0 0 240 180" preserveAspectRatio="none">
    <rect width="240" height="180" fill={C.bg} />
    <TextLine x="60" y="40" w="120" h="6" c={C.text} />
    <TextLine x="80" y="54" w="80" h="2.5" c={C.textDim} />
    <g>
      <rect x="50" y="74" width="140" height="22" rx="11" fill={C.primary} />
      <circle cx="68" cy="85" r="3" fill="none" stroke="white" strokeWidth="1" />
      <path d="M65 82 L68 79 L71 82" fill="none" stroke="white" strokeWidth="0.8" />
      <TextLine x="78" y="83" w="60" h="3" c="white" />
    </g>
    <TextLine x="100" y="108" w="40" h="2" c={C.textDim} />
    <SearchBar x="50" y="120" w="140" h="14" />
  </svg>
);

const SearchLayout4 = () => (
  // Compact, filters collapsed
  <svg viewBox="0 0 240 180" preserveAspectRatio="none">
    <rect width="240" height="180" fill={C.bg} />
    <g>
      <SearchBar x="20" y="14" w="155" h="14" />
      {/* Filter toggle */}
      <rect x="180" y="14" width="40" height="14" rx="2" fill={C.bg} stroke={C.border} strokeWidth="0.5" />
      <line x1="188" y1="19" x2="212" y2="19" stroke={C.text} strokeWidth="0.8" />
      <line x1="188" y1="22" x2="208" y2="22" stroke={C.text} strokeWidth="0.8" />
      <line x1="188" y1="25" x2="200" y2="25" stroke={C.text} strokeWidth="0.8" />
    </g>
    <ResultCard x="20" y="36" w="200" h="20" />
    <ResultCard x="20" y="60" w="200" h="20" />
    <ResultCard x="20" y="84" w="200" h="20" />
    <ResultCard x="20" y="108" w="200" h="20" />
    <ResultCard x="20" y="132" w="200" h="20" />
    <ResultCard x="20" y="156" w="200" h="20" />
  </svg>
);

// ============================
// RESULTS LAYOUTS (Step 4) — 2 options
// ============================

const ResultsLayout1 = () => (
  // Single column
  <svg viewBox="0 0 240 180" preserveAspectRatio="none">
    <rect width="240" height="180" fill={C.surface} />
    <ResultCard x="20" y="14" w="200" h="30" />
    <ResultCard x="20" y="48" w="200" h="30" />
    <ResultCard x="20" y="82" w="200" h="30" />
    <ResultCard x="20" y="116" w="200" h="30" />
    <ResultCard x="20" y="150" w="200" h="22" />
  </svg>
);

const ResultsLayout2 = () => (
  // Two column grid
  <svg viewBox="0 0 240 180" preserveAspectRatio="none">
    <rect width="240" height="180" fill={C.surface} />
    <ResultCard x="20" y="14" w="96" h="40" />
    <ResultCard x="124" y="14" w="96" h="40" />
    <ResultCard x="20" y="58" w="96" h="40" />
    <ResultCard x="124" y="58" w="96" h="40" />
    <ResultCard x="20" y="102" w="96" h="40" />
    <ResultCard x="124" y="102" w="96" h="40" />
  </svg>
);

// ============================
// LOCATION BLOCK LAYOUTS (Step 5) — 3 options
// ============================

const LocationLayout1 = () => (
  // Map left, details right
  <svg viewBox="0 0 240 180" preserveAspectRatio="none">
    <rect width="240" height="180" fill={C.bg} />
    <MapBg x="10" y="14" w="110" h="152" />
    <Pin x="65" y="80" size="6" />
    <g>
      <TextLine x="130" y="22" w="80" h="5" c={C.text} />
      <TextLine x="130" y="34" w="100" h="2.5" c={C.textDim} />
      <TextLine x="130" y="40" w="60" h="2.5" c={C.textDim} />
      {/* Hours */}
      <line x1="130" y1="50" x2="225" y2="50" stroke={C.border} strokeWidth="0.5" />
      <TextLine x="130" y="56" w="20" h="2" c={C.textDim} />
      <TextLine x="160" y="56" w="60" h="2" c={C.text} />
      <TextLine x="130" y="64" w="20" h="2" c={C.textDim} />
      <TextLine x="160" y="64" w="60" h="2" c={C.text} />
      <TextLine x="130" y="72" w="20" h="2" c={C.textDim} />
      <TextLine x="160" y="72" w="60" h="2" c={C.text} />
      {/* CTAs */}
      <rect x="130" y="98" width="44" height="12" rx="6" fill={C.primary} />
      <rect x="180" y="98" width="44" height="12" rx="6" fill={C.bg} stroke={C.primary} strokeWidth="0.6" />
      <rect x="130" y="114" width="44" height="12" rx="6" fill={C.bg} stroke={C.primary} strokeWidth="0.6" />
    </g>
  </svg>
);

const LocationLayout2 = () => (
  // Map right, details left
  <svg viewBox="0 0 240 180" preserveAspectRatio="none">
    <rect width="240" height="180" fill={C.bg} />
    <g>
      <TextLine x="14" y="22" w="80" h="5" c={C.text} />
      <TextLine x="14" y="34" w="100" h="2.5" c={C.textDim} />
      <TextLine x="14" y="40" w="60" h="2.5" c={C.textDim} />
      <line x1="14" y1="50" x2="110" y2="50" stroke={C.border} strokeWidth="0.5" />
      <TextLine x="14" y="56" w="20" h="2" c={C.textDim} />
      <TextLine x="44" y="56" w="60" h="2" c={C.text} />
      <TextLine x="14" y="64" w="20" h="2" c={C.textDim} />
      <TextLine x="44" y="64" w="60" h="2" c={C.text} />
      <TextLine x="14" y="72" w="20" h="2" c={C.textDim} />
      <TextLine x="44" y="72" w="60" h="2" c={C.text} />
      <rect x="14" y="98" width="44" height="12" rx="6" fill={C.primary} />
      <rect x="64" y="98" width="44" height="12" rx="6" fill={C.bg} stroke={C.primary} strokeWidth="0.6" />
    </g>
    <MapBg x="120" y="14" w="110" h="152" />
    <Pin x="175" y="80" size="6" />
  </svg>
);

const LocationLayout3 = () => (
  // Details only
  <svg viewBox="0 0 240 180" preserveAspectRatio="none">
    <rect width="240" height="180" fill={C.bg} />
    <TextLine x="20" y="22" w="120" h="6" c={C.text} />
    <TextLine x="20" y="36" w="180" h="2.5" c={C.textDim} />
    <TextLine x="20" y="42" w="120" h="2.5" c={C.textDim} />
    <line x1="20" y1="54" x2="220" y2="54" stroke={C.border} strokeWidth="0.5" />
    {/* Hours grid */}
    {[0,1,2,3,4,5,6].map(i => (
      <g key={i}>
        <TextLine x="20" y={64 + i * 10} w="40" h="2" c={C.textDim} />
        <TextLine x="80" y={64 + i * 10} w="60" h="2" c={C.text} />
      </g>
    ))}
    <rect x="20" y="146" width="58" height="14" rx="7" fill={C.primary} />
    <rect x="86" y="146" width="58" height="14" rx="7" fill={C.bg} stroke={C.primary} strokeWidth="0.6" />
    <rect x="152" y="146" width="58" height="14" rx="7" fill={C.bg} stroke={C.primary} strokeWidth="0.6" />
  </svg>
);

// ============================
// ABOUT US LAYOUTS (Step 5) — 2 options
// ============================

const AboutLayout1 = () => (
  // Title left big, desc right
  <svg viewBox="0 0 240 180" preserveAspectRatio="none">
    <rect width="240" height="180" fill={C.surface} />
    <TextLine x="20" y="40" w="80" h="10" c={C.text} />
    <TextLine x="20" y="56" w="60" h="3" c={C.textDim} />
    <g>
      <TextLine x="125" y="36" w="100" h="2.5" c={C.text} />
      <TextLine x="125" y="42" w="105" h="2.5" c={C.text} />
      <TextLine x="125" y="48" w="100" h="2.5" c={C.text} />
      <TextLine x="125" y="54" w="103" h="2.5" c={C.text} />
      <TextLine x="125" y="60" w="98" h="2.5" c={C.text} />
      <TextLine x="125" y="66" w="100" h="2.5" c={C.text} />
      <TextLine x="125" y="72" w="80" h="2.5" c={C.text} />
    </g>
  </svg>
);

const AboutLayout2 = () => (
  // Full-width centred
  <svg viewBox="0 0 240 180" preserveAspectRatio="none">
    <rect width="240" height="180" fill={C.surface} />
    <rect x="90" y="22" width="60" height="6" rx="2" fill={C.text} />
    <rect x="80" y="34" width="80" height="3" rx="1.5" fill={C.textDim} />
    {[0,1,2,3,4,5].map(i => (
      <rect key={i} x={30 + i * 4} y={56 + i * 10} width={180 - i * 8} height="3" rx="1.5" fill={C.text} opacity={i === 5 ? 0.6 : 1} />
    ))}
  </svg>
);

// ============================
// REVIEW LAYOUTS (Step 6) — 2 options
// ============================

const ReviewLayout1 = () => (
  // Single column stacked
  <svg viewBox="0 0 240 180" preserveAspectRatio="none">
    <rect width="240" height="180" fill={C.bg} />
    <TextLine x="20" y="16" w="80" h="5" c={C.text} />
    {[0,1,2].map(i => (
      <g key={i}>
        <rect x="20" y={32 + i * 50} width="200" height="44" rx="3" fill={C.surface} stroke={C.border} strokeWidth="0.5" />
        {/* Stars */}
        {[0,1,2,3,4].map(s => (
          <polygon key={s} points={`${28 + s * 8},${42 + i * 50} ${30 + s * 8},${46 + i * 50} ${34 + s * 8},${46 + i * 50} ${31 + s * 8},${48 + i * 50} ${32 + s * 8},${52 + i * 50} ${28 + s * 8},${50 + i * 50} ${24 + s * 8},${52 + i * 50} ${25 + s * 8},${48 + i * 50} ${22 + s * 8},${46 + i * 50} ${26 + s * 8},${46 + i * 50}`} fill={C.accent === "#B980D0" ? "#F4DB6C" : "#F4DB6C"} transform={`translate(${i * 0 + 5}, 0)`} />
        ))}
        <TextLine x="90" y={42 + i * 50} w="80" h="2.5" c={C.text} />
        <TextLine x="28" y={58 + i * 50} w="170" h="2" c={C.textDim} />
        <TextLine x="28" y={64 + i * 50} w="140" h="2" c={C.textDim} />
        <TextLine x="28" y={70 + i * 50} w="80" h="2" c={C.textDim} />
      </g>
    ))}
  </svg>
);

const ReviewLayout2 = () => (
  // Two column grid
  <svg viewBox="0 0 240 180" preserveAspectRatio="none">
    <rect width="240" height="180" fill={C.bg} />
    <TextLine x="20" y="16" w="80" h="5" c={C.text} />
    {[0,1].map(row => [0,1].map(col => {
      const x = 20 + col * 104;
      const y = 32 + row * 70;
      return (
        <g key={`${row}-${col}`}>
          <rect x={x} y={y} width="96" height="62" rx="3" fill={C.surface} stroke={C.border} strokeWidth="0.5" />
          {[0,1,2,3,4].map(s => (
            <circle key={s} cx={x + 8 + s * 6} cy={y + 12} r="2" fill="#F4DB6C" />
          ))}
          <TextLine x={x + 6} y={y + 22} w="60" h="2.5" c={C.text} />
          <TextLine x={x + 6} y={y + 32} w="84" h="2" c={C.textDim} />
          <TextLine x={x + 6} y={y + 38} w="80" h="2" c={C.textDim} />
          <TextLine x={x + 6} y={y + 44} w="60" h="2" c={C.textDim} />
        </g>
      );
    }))}
  </svg>
);

Object.assign(window, {
  Thumbs: {
    locator: [LayoutLocator1, LayoutLocator2, LayoutLocator3, LayoutLocator4, LayoutLocator5, LayoutLocator6],
    search: [SearchLayout1, SearchLayout2, SearchLayout3, SearchLayout4],
    results: [ResultsLayout1, ResultsLayout2],
    location: [LocationLayout1, LocationLayout2, LocationLayout3],
    about: [AboutLayout1, AboutLayout2],
    reviews: [ReviewLayout1, ReviewLayout2],
  }
});
