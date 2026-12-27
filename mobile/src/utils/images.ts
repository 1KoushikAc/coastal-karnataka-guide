// src/utils/images.ts
// =============================================================================
// Image Asset Registry & Resolver
// =============================================================================
// Maps abstract M1 assetKey strings to bundled image assets.
//
// Architecture:
//   - Decouples React screen components from file paths and require() calls.
//   - When production photography arrives, drop the files into assets/destinations/
//     and update this registry. No screen code or M1 data needs to change.
//   - Falls back gracefully to undefined if an assetKey is missing,
//     allowing PlaceImage to render its category-colored placeholder view.
// =============================================================================

import type { ImageSourcePropType } from 'react-native';

/**
 * Placeholder dummy image used when an attraction has no verified photography.
 */
export const DEFAULT_PLACEHOLDER_SOURCE: ImageSourcePropType = require('../../assets/placeholders/placeholder-mangaladevi-temple.png');

/**
 * Asset keys that remain on unverified placeholders (no suitable authentic photo).
 */
export const PLACEHOLDER_ASSET_KEYS: ReadonlySet<string> = new Set([
  'placeholder-car-street-venkataramana-temple',
  'placeholder-sasihithlu-beach',
  'placeholder-mukka-beach',
  'placeholder-bengre-beach',
  'placeholder-sunset-point-bengre',
  'placeholder-hosabettu-beach',
  'placeholder-chitrapura-beach',
  'placeholder-surathkal-sadashiva-mahaganapathy-temple',
  'placeholder-someshwara-temple',
  'placeholder-kudupu-ananthapadmanabha-temple',
  'placeholder-maroli-suryanarayana-temple',
  'placeholder-panambur-nandaneshwara-temple',
  'placeholder-kateel-durgaparameshwari-temple',
  'placeholder-polali-rajarajeshwari-temple',
  'placeholder-bappanadu-durgaparameshwari-temple',
  'placeholder-infant-jesus-shrine',
  'placeholder-st-lawrence-church-bondel',
  'placeholder-holy-cross-church-cordel',
  'placeholder-zeenath-baksh-juma-masjid',
  'placeholder-ullal-syed-madani-dargah',
  'placeholder-aloyseum-museum',
  'placeholder-pandava-caves',
  'placeholder-central-market-old-port-bunder',
  'placeholder-tannirbhavi-tree-park',
  'placeholder-tagore-park',
  'placeholder-adyar-falls',
  'placeholder-adyar-view-point',
  'placeholder-adyapady-dam',
  'placeholder-saripalla-viewpoint',
  'placeholder-arbi-falls',
  'placeholder-netravathi-view-point',
  'placeholder-sammilan-shetty-butterfly-park',
  'placeholder-moodabidri-saavira-kambada-basadi',
  'placeholder-mulki-backwaters-surf',
  'placeholder-udupi-malpe-st-marys-island',
]);

/**
 * Central registry of known image assets.
 * Keys match Attraction.image.assetKey and Tour.heroImage.assetKey in M1 data.
 */
export const IMAGE_REGISTRY: Record<string, ImageSourcePropType> = {
  // Tour & Destination hero images
  'placeholder-mangalore-heritage-walk': require('../../assets/destinations/mangalore-heritage-walk.jpg'),

  // Attraction place images (seed landmarks)
  'placeholder-kadri-manjunatha-temple': require('../../assets/destinations/kadri-manjunatha-temple.jpg'),
  'placeholder-st-aloysius-chapel': require('../../assets/destinations/st-aloysius-chapel.jpg'),
  'placeholder-sultan-battery': require('../../assets/destinations/sultan-battery.jpg'),
  'placeholder-mangaladevi-temple': require('../../assets/destinations/mangaladevi-temple.jpg'),
  'placeholder-tannirbhavi-beach': require('../../assets/destinations/tannirbhavi-beach.jpg'),

  // Expanded landmarks (verified authentic temporary photography)
  'placeholder-kudroli-gokarnanatheshwara-temple': require('../../assets/destinations/kudroli-gokarnanatheshwara-temple.jpg'),
  'placeholder-panambur-beach': require('../../assets/destinations/panambur-beach.jpg'),
  'placeholder-someshwara-beach': require('../../assets/destinations/someshwara-beach.jpg'),
  'placeholder-ullal-beach': require('../../assets/destinations/ullal-beach.jpg'),
  'placeholder-surathkal-beach-lighthouse': require('../../assets/destinations/surathkal-beach-lighthouse.jpg'),
  'placeholder-rosario-cathedral': require('../../assets/destinations/rosario-cathedral.jpg'),
  'placeholder-milagres-church': require('../../assets/destinations/milagres-church.jpg'),
  'placeholder-kadri-park': require('../../assets/destinations/kadri-park.jpg'),
  'placeholder-pilikula-nisargadhama': require('../../assets/destinations/pilikula-nisargadhama.jpg'),
  'placeholder-bejai-museum': require('../../assets/destinations/bejai-museum.jpg'),
  'placeholder-swami-vivekananda-planetarium': require('../../assets/destinations/swami-vivekananda-planetarium.jpg'),
  'placeholder-sharavu-mahaganapathi-temple': require('../../assets/destinations/sharavu-mahaganapathi-temple.jpg'),

  // Destination retaining intentional editorial fallback (no verified daytime facade photo on open repositories)
  'placeholder-car-street-venkataramana-temple': DEFAULT_PLACEHOLDER_SOURCE,

  // Expanded 6-category destinations awaiting verified photography (dignified editorial fallback)
  'placeholder-sasihithlu-beach': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-mukka-beach': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-bengre-beach': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-sunset-point-bengre': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-hosabettu-beach': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-chitrapura-beach': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-surathkal-sadashiva-mahaganapathy-temple': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-someshwara-temple': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-kudupu-ananthapadmanabha-temple': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-maroli-suryanarayana-temple': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-panambur-nandaneshwara-temple': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-kateel-durgaparameshwari-temple': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-polali-rajarajeshwari-temple': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-bappanadu-durgaparameshwari-temple': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-infant-jesus-shrine': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-st-lawrence-church-bondel': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-holy-cross-church-cordel': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-zeenath-baksh-juma-masjid': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-ullal-syed-madani-dargah': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-aloyseum-museum': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-pandava-caves': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-central-market-old-port-bunder': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-tannirbhavi-tree-park': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-tagore-park': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-adyar-falls': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-adyar-view-point': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-adyapady-dam': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-saripalla-viewpoint': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-arbi-falls': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-netravathi-view-point': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-sammilan-shetty-butterfly-park': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-moodabidri-saavira-kambada-basadi': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-mulki-backwaters-surf': DEFAULT_PLACEHOLDER_SOURCE,
  'placeholder-udupi-malpe-st-marys-island': DEFAULT_PLACEHOLDER_SOURCE,
};

/**
 * Returns true if the asset key is an unverified placeholder rather than
 * verified temporary/production photography.
 */
export function isPlaceholderAsset(assetKey?: string): boolean {
  if (!assetKey) return true;
  return PLACEHOLDER_ASSET_KEYS.has(assetKey);
}

/**
 * Resolves an assetKey to an ImageSourcePropType for use in <Image> or <PlaceImage>.
 *
 * @param assetKey Key string from M1 Attraction or Tour data.
 * @returns ImageSourcePropType if registered, or undefined if unmapped.
 */
export function resolveImageSource(assetKey?: string): ImageSourcePropType | undefined {
  if (!assetKey) return undefined;
  return IMAGE_REGISTRY[assetKey];
}
