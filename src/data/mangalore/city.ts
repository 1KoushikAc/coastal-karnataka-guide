import type { City, Destination } from '../../types';

export const mangaloreDestination: Destination = {
  id: 'mangalore',
  name: 'Mangalore',
  state: 'Karnataka',
  country: 'India',
  tagline: 'Gateway to Coastal Karnataka & the Arabian Sea',
  description:
    'A historic coastal city where ancient Alupa dynasty temples, Italian Renaissance frescoes, and Arabian Sea lookout towers meet living Tulu traditions.',
  // Approximate city centre — Hampankatta area
  coordinates: { latitude: 12.8698, longitude: 74.8430 },
  attractionIds: [
    // Category 1: Beaches & Coastal Stretches
    'panambur-beach',
    'tannirbhavi-beach',
    'surathkal-beach-lighthouse',
    'someshwara-beach',
    'ullal-beach',
    'sasihithlu-beach',
    'mukka-beach',
    'bengre-beach',
    'sunset-point-bengre',
    'hosabettu-beach',
    'chitrapura-beach',

    // Category 2: Historic Temples
    'kadri-manjunatha-temple',
    'mangaladevi-temple',
    'kudroli-gokarnanatheshwara-temple',
    'surathkal-sadashiva-mahaganapathy-temple',
    'someshwara-temple',
    'kudupu-ananthapadmanabha-temple',
    'maroli-suryanarayana-temple',
    'panambur-nandaneshwara-temple',
    'car-street-venkataramana-temple',
    'kateel-durgaparameshwari-temple',
    'polali-rajarajeshwari-temple',
    'bappanadu-durgaparameshwari-temple',
    'sharavu-mahaganapathi-temple',

    // Category 3: Churches, Cathedrals & Mosques
    'st-aloysius-chapel',
    'milagres-church',
    'rosario-cathedral',
    'infant-jesus-shrine',
    'st-lawrence-church-bondel',
    'holy-cross-church-cordel',
    'zeenath-baksh-juma-masjid',
    'ullal-syed-madani-dargah',

    // Category 4: Heritage Landmarks, Museums & Cultural Quarters
    'sultan-battery',
    'bejai-museum',
    'aloyseum-museum',
    'pandava-caves',
    'central-market-old-port-bunder',

    // Category 5: Parks, Nature Reserves, Dams & Viewpoints
    'pilikula-nisargadhama',
    'tannirbhavi-tree-park',
    'kadri-park',
    'tagore-park',
    'adyar-falls',
    'adyar-view-point',
    'adyapady-dam',
    'saripalla-viewpoint',
    'arbi-falls',
    'netravathi-view-point',
    'swami-vivekananda-planetarium',

    // Category 6: Nearby Day-Trip Destinations
    'sammilan-shetty-butterfly-park',
    'moodabidri-saavira-kambada-basadi',
    'mulki-backwaters-surf',
    'udupi-malpe-st-marys-island',
  ],
  tourIds: ['mangalore-heritage-walk'],
  heroImage: {
    assetKey: 'placeholder-mangalore-heritage-walk',
    altText: 'Mangalore coastal city and heritage landmarks',
    isPlaceholder: true,
  },
};

export const mangaloreCity: City = mangaloreDestination;
