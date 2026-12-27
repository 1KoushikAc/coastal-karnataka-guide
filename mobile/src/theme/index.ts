// src/theme/index.ts
// =============================================================================
// Histacharya — Coastal Mangaluru Design System Tokens
// =============================================================================
// Light-theme coastal magazine identity rooted in Mangaluru (Kudla):
//
// Core Foundation Palette:
//   - Alice Blue    (#F0F8FF): Airy sea-breeze wash & discovery highlights
//   - Ghost White   (#F8F8FF): Serene crisp cards, headers, sheets & inputs
//   - Honeydew      (#F0FFF0): Coastal coconut groves, verified & positive cues
//   - Warm Neutral  (#F4F0EC): Sunlit plaster, coastal stone & primary canvas
//   - Cream         (#FFF8E7): Temple lamps, heritage stories & warm callouts
//   - Lavender Mist (#F8F4FF): Quiet coastal dusk & secondary editorial accents
//
// Supporting Coastal Accents (used with restraint so core colours lead):
//   - Arabian Sea Blue    (#1E6091): Primary actions, links & navigation cues
//   - Deep Coastal Navy   (#132A3E): Headings, strong contrast & photo scrims
//   - Coconut Green       (#2E6A47): Nature elements & positive states
//   - Laterite Terracotta (#A84E32): Cultural highlights & heritage accents
//   - Muted Golden Sand   (#C59B4E): Subtle decorative trim & hairlines
// =============================================================================

// ---------------------------------------------------------------------------
// 1. Color System
// ---------------------------------------------------------------------------

export const Colors = {
  // === 1. Six Core Foundation Colours ===
  aliceBlue:         '#F0F8FF',
  ghostWhite:        '#F8F8FF',
  honeydew:          '#F0FFF0',
  warmNeutral:       '#F4F0EC',
  cream:             '#FFF8E7',
  lavenderMist:      '#F8F4FF',

  // === 2. Supporting Coastal Accents ===
  arabianSea:        '#1E6091',   // Primary actions & navigation (6.69:1 w/ white)
  arabianSeaDark:    '#15466C',   // Pressed / deep active state (9.88:1 w/ white)
  arabianSeaSoft:    '#E2EFF9',   // Subtle selection well / icon container
  arabianSeaBorder:  '#BBD4E8',   // Coastal card & badge hairline

  coastalNavy:       '#132A3E',   // Headings & strong contrast ink (12.9-14.2:1)

  coconutGreen:      '#2E6A47',   // Nature & positive accent (6.42:1 w/ white)
  coconutGreenDark:  '#204E33',   // High-contrast positive text (9.22:1 on Honeydew)
  coconutGreenSoft:  '#E1F4E5',   // Pill fill on Honeydew surfaces
  coconutGreenBorder:'#B7DCC3',   // Soft nature hairline

  laterite:          '#A84E32',   // Cultural highlights & heritage (5.53:1 w/ white)
  lateriteDark:      '#803720',   // High-contrast terracotta ink (7.98:1 on Cream)
  lateriteLight:     '#FBF0EC',   // Soft terracotta callout fill
  lateriteBorder:    '#E3C0B3',   // Soft terracotta border

  goldenSand:        '#C59B4E',   // Subtle decorative trim & accents
  goldenSandDark:    '#7D5A1C',   // Accessible gold text (5.92:1 on Cream)
  goldenSandSoft:    '#F5E8C8',   // Pill fill on Cream surfaces
  goldenSandBorder:  '#E8D5AA',   // Warm sand hairline

  lavenderAccent:    '#5E4B7A',   // Restrained evening-dusk accent ink
  lavenderSoft:      '#ECE5F7',   // Subtle pill fill on Lavender Mist
  lavenderBorder:    '#D6CAE8',   // Quiet dusk hairline

  white:             '#FFFFFF',

  // === 3. Semantic Roles ===
  primary:           '#1E6091',   // Arabian Sea Blue
  primaryDark:       '#15466C',
  primaryLight:      '#F0F8FF',   // Alice Blue

  secondary:         '#A84E32',   // Laterite Terracotta
  secondaryDark:     '#803720',
  secondaryLight:    '#FBF0EC',

  accent:            '#2E6A47',   // Coconut Green
  accentDark:        '#204E33',
  accentLight:       '#F0FFF0',   // Honeydew

  gold:              '#C59B4E',   // Muted Golden Sand
  goldDark:          '#7D5A1C',
  goldLight:         '#FFF8E7',   // Cream

  // === 4. Backgrounds & Dimensional Surfaces ===
  background:        '#F4F0EC',   // Warm Neutral — default screen canvas
  backgroundCoastal: '#F0F8FF',   // Alice Blue — airy coastal discovery canvas
  backgroundClean:   '#F8F8FF',   // Ghost White — clean editorial canvas
  backgroundReading: '#FFF8E7',   // Cream — calm long-form story reading canvas

  surface:           '#F8F8FF',   // Ghost White — primary cards, headers, sheets
  surfaceElevated:   '#FFFFFF',   // Crisp lifted surface for modals & focus cards
  surfaceMuted:      '#EAE3DB',   // Nested Warm Neutral chips & recessed wells
  surfaceCoastal:    '#F0F8FF',   // Alice Blue — navigation & custom-guide cards
  surfaceNature:     '#F0FFF0',   // Honeydew — verified, story-ready, arrived cards
  surfaceWarm:       '#FFF8E7',   // Cream — heritage stories, tips & callouts
  surfaceMist:       '#F8F4FF',   // Lavender Mist — secondary editorial & archive cards

  // === 5. Typography Colors (WCAG AA/AAA Verified) ===
  textPrimary:       '#132A3E',   // Deep Coastal Navy (12.97–14.19:1 across all 6)
  textSecondary:     '#3F5467',   // Coastal Slate (6.92–7.42:1 across surfaces)
  textTertiary:      '#566A7B',   // Muted Metadata (4.95–5.31:1 across surfaces)
  textInverted:      '#FFFFFF',   // White text on Arabian Sea / Navy / Laterite / Green

  // === 6. Borders & Dividers ===
  border:            '#DDD5CB',   // Soft warm coastal stone border
  borderStrong:      '#BFB5A8',   // Inputs and interactive component borders
  divider:           '#E6DFD6',   // Subtle horizontal rule

  // === 7. Status Indicators ===
  success:           '#286240',   // Coconut Green positive ink (6.96:1 on Honeydew)
  successLight:      '#F0FFF0',   // Honeydew
  successBorder:     '#B7DCC3',

  info:              '#1E6091',   // Arabian Sea info ink (6.24:1 on Alice Blue)
  infoLight:         '#F0F8FF',   // Alice Blue
  infoBorder:        '#BBD4E8',

  warning:           '#C59B4E',   // Muted Golden Sand
  warningText:       '#7D5A1C',   // Accessible amber-sand text (5.92:1 on Cream)
  warningLight:      '#FFF8E7',   // Cream
  warningBorder:     '#E8D5AA',

  error:             '#A6342A',   // Calm coastal brick error (6.04:1 on errorLight)
  errorDark:         '#7C221A',   // Deep error body text
  errorLight:        '#FDF1F0',   // Soft rose-chalk error surface
  errorBorder:       '#E5BEB9',

  // === 8. Developer Diagnostic Surfaces (Dev Only) ===
  devSurface:        '#F8F4FF',   // Lavender Mist
  devBorder:         '#D2C6E6',
  devInk:            '#4A3C63',
  devInkMuted:       '#655780',
  devTagBg:          '#EBE4F7',

  // === 9. Overlays, Scrims & Translucency ===
  black:             '#000000',
  transparent:       'transparent',
  overlay:           'rgba(19, 42, 62, 0.48)',
  overlayDark:       'rgba(19, 42, 62, 0.72)',
  scrim:             'rgba(19, 42, 62, 0.58)',
  scrimLight:        'rgba(19, 42, 62, 0.40)',
  scrimPill:         'rgba(248, 248, 255, 0.22)',
  scrimBorder:       'rgba(248, 248, 255, 0.22)',
  scrimBorderSubtle: 'rgba(248, 248, 255, 0.12)',
  scrimAccentLine:   'rgba(255, 248, 231, 0.78)',
  errorRingBorder:   'rgba(166, 52, 42, 0.24)',
  natureRingBorder:  'rgba(46, 106, 71, 0.22)',
  coastalRingBorder: 'rgba(30, 96, 145, 0.16)',
  sandRingBorder:    'rgba(197, 155, 78, 0.26)',

  // === 10. Backward Compatibility Aliases ===
  warmSand:          '#F4F0EC',
  templeGold:        '#C59B4E',
  monsoonGreen:      '#2E6A47',
  ocean:             '#1E6091',
  oceanDeep:         '#132A3E',
  sand:              '#EAE3DB',
  sandLight:         '#F4F0EC',
  seafoam:           '#F0FFF0',
  coral:             '#A84E32',
  inkDark:           '#132A3E',
  inkMid:            '#3F5467',
  inkLight:          '#566A7B',
  templeGoldLight:   '#FFF8E7',
  monsoonGreenLight: '#F0FFF0',
  warmWhite:         '#F8F8FF',
} as const;

// ---------------------------------------------------------------------------
// 2. Category Color Mapping (PlaceImage & Thematic Visuals)
// ---------------------------------------------------------------------------

export const CategoryColors: Record<string, string> = {
  history:      '#A84E32',   // Laterite terracotta
  religious:    '#9B762C',   // Deepened golden sand (strong contrast for white overlay text)
  nature:       '#2E6A47',   // Coconut green
  food:         '#A6572E',   // Roasted coastal spice
  architecture: '#375A72',   // Heritage stone blue-slate
  coastal:      '#1E6091',   // Arabian Sea blue
  culture:      '#6B4A73',   // Muted coastal dusk plum
  default:      '#4D6273',   // Coastal mineral slate
};

// ---------------------------------------------------------------------------
// 3. Typography Scale (Editorial Magazine Hierarchy)
// ---------------------------------------------------------------------------

export const Typography = {
  display: {
    fontSize: 34,
    fontWeight: '700' as const,
    lineHeight: 42,
    letterSpacing: -0.5,
  },
  heading: {
    fontSize: 24,
    fontWeight: '700' as const,
    lineHeight: 32,
    letterSpacing: -0.25,
  },
  subheading: {
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 26,
    letterSpacing: -0.1,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 26,
    letterSpacing: 0.1,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 21,
  },
  label: {
    fontSize: 13,
    fontWeight: '600' as const,
    lineHeight: 18,
    letterSpacing: 0.25,
  },
  caption: {
    fontSize: 12,
    fontWeight: '500' as const,
    lineHeight: 17,
  },
  button: {
    fontSize: 15,
    fontWeight: '600' as const,
    lineHeight: 22,
    letterSpacing: 0.25,
  },
  overline: {
    fontSize: 11,
    fontWeight: '700' as const,
    lineHeight: 16,
    letterSpacing: 1.4,
    textTransform: 'uppercase' as const,
  },

  // --- Editorial Narrative Extensions ---
  editorialHeading: {
    fontSize: 24,
    fontWeight: '700' as const,
    lineHeight: 32,
    letterSpacing: -0.2,
  },
  editorialLead: {
    fontSize: 17,
    fontWeight: '500' as const,
    lineHeight: 27,
  },
  editorialBody: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 27,
    letterSpacing: 0.1,
  },
  quote: {
    fontSize: 15,
    fontStyle: 'italic' as const,
    lineHeight: 24,
    letterSpacing: 0.2,
  },

  // --- Backward Compatibility Aliases ---
  h1: { fontSize: 34, fontWeight: '700' as const, lineHeight: 42 },
  h2: { fontSize: 24, fontWeight: '700' as const, lineHeight: 32 },
  h3: { fontSize: 18, fontWeight: '600' as const, lineHeight: 26 },
} as const;

// ---------------------------------------------------------------------------
// 4. Spacing Scale (8pt Grid)
// ---------------------------------------------------------------------------

export const Spacing = {
  xxs:  2,
  xs:   4,
  sm:   8,
  md:   16,
  lg:   24,
  xl:   32,
  xxl:  48,
  xxxl: 64,
} as const;

// ---------------------------------------------------------------------------
// 5. Border Radii Scale
// ---------------------------------------------------------------------------

export const Radius = {
  xs:   4,
  sm:   8,
  md:   12,
  lg:   16,
  xl:   24,
  full: 999,
} as const;

// ---------------------------------------------------------------------------
// 6. Shadow Presets (Soft & Coastal Dimensional Depth)
// ---------------------------------------------------------------------------

export const Shadow = {
  none: {},
  sm: {
    shadowColor: Colors.coastalNavy,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 1,
  },
  md: {
    shadowColor: Colors.coastalNavy,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  lg: {
    shadowColor: Colors.coastalNavy,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 6,
  },
} as const;
