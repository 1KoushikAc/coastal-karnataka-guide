// mobile/src/utils/offlineTourStatus.ts
// =============================================================================
// M10: Offline Tour Status Constants
// =============================================================================
// Communicates which features work offline and the GPS vs internet distinction.
// =============================================================================

export const GPS_OFFLINE_NOTE =
  'GPS location uses your device\'s built-in satellite positioning and works without internet connectivity. ' +
  'However, map tile downloads require internet access. Your tour stories and attraction information are fully available offline.';

export const FEATURES_AVAILABLE_OFFLINE: readonly string[] = [
  'All 18 attraction descriptions and visiting information',
  'All historical and cultural stories',
  'Tour routes and curated walk sequences',
  'Tulu phrases and safety guidance',
  'Emergency contact numbers',
  'GPS location tracking (satellite-based)',
  'Saved itineraries and tour previews',
] as const;

export const FEATURES_REQUIRING_INTERNET: readonly string[] = [
  'Map tile downloads (visual map imagery)',
  'Automatic app updates',
] as const;

export function isFeatureAvailableOffline(feature: string): boolean {
  return (FEATURES_AVAILABLE_OFFLINE as readonly string[]).includes(feature);
}
