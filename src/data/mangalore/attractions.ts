import type { Attraction } from '../../types';

// -----------------------------------------------------------------------------
// Verified Attraction Directory for Mangaluru & Coastal Karnataka
// Primary Content Reference:
//   - Mangalore Travel Places Guide (Founder cross-verified directory of 45+ sites)
// Official Public Authority Sources:
//   - https://dk.nic.in/en/places-of-interest/ (Dakshina Kannada District)
//   - https://karnatakatourism.org/ (Karnataka Tourism)
//   - https://www.mangalurusmartcity.net/tourism/ (Mangaluru Smart City)
//   - https://www.incredibleindia.gov.in/ (Incredible India)
// -----------------------------------------------------------------------------

export const mangaloreAttractions: Attraction[] = [
  // ===========================================================================
  // CATEGORY 1: Beaches & Coastal Stretches
  // ===========================================================================

  // ── 1. Panambur Beach ──────────────────────────────────────────────────────
  {
    id: 'panambur-beach',
    cityId: 'mangalore',
    name: 'Panambur Beach',
    alternateNames: ['Panambur Shoreline', 'NMPT Beach'],
    coordinates: { latitude: 12.9348, longitude: 74.8016 },
    categories: ['coastal', 'nature'],
    catalogueCategory: 'Beaches & Coastal Stretches',
    subcategory: 'Beach',
    geographicScope: 'greater-mangaluru',
    regionGroup: 'northern-mangaluru',
    locality: 'Panambur (North Mangalore)',
    shortDescription:
      "Mangalore's flagship beach featuring lifeguards, jet-skiing, banana boat rides, camel and horse rides, food stalls, and the annual International Kite Festival.",
    historicalSignificance:
      'Long-standing maritime hub adjacent to the modern New Mangalore Port Trust (NMPT), serving as the epicentre of coastal festivals in Dakshina Kannada.',
    visitorHighlights: [
      'Active lifeguard patrol and dedicated safe swimming zones',
      'Water sports including jet-skiing, banana boat rides, and speedboats',
      'Camel and horse rides along the shoreline',
      'Coastal food kiosks serving local snacks',
      'Host venue for the annual International Kite Festival',
    ],
    bestVisitingTime: 'Late afternoon to sunset; ideal for families and water sports.',
    visitorTips: [
      'Arrive by 4:30 PM to catch coastal breezes and golden sunset views.',
      'Check water-sports operator safety certifications before boarding.',
      'Swim strictly within the red-and-yellow flagged lifeguard areas.',
    ],
    safetyInfo: 'Lifeguard-patrolled beach. Strong currents during monsoon (June–August); swim only in designated flags.',
    estimatedVisitDurationMinutes: 60,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/tourist-place/panambur-beach/',
    ],
    image: {
      assetKey: 'placeholder-panambur-beach',
      altText: 'Panambur Beach shoreline, gentle Arabian Sea waves, and coastal sunset',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public beach access; water-sports rides ticketed separately',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 10,
  },

  // ── 2. Tannirbhavi Beach (Blue Flag) ────────────────────────────────────────
  {
    id: 'tannirbhavi-beach',
    cityId: 'mangalore',
    name: 'Tannirbhavi Beach',
    alternateNames: ['Tannirbhavi Blue Flag Beach', 'Tannirbavi'],
    coordinates: { latitude: 12.9199, longitude: 74.7922 },
    categories: ['nature', 'coastal'],
    catalogueCategory: 'Beaches & Coastal Stretches',
    subcategory: 'Blue Flag Beach',
    geographicScope: 'greater-mangaluru',
    regionGroup: 'northern-mangaluru',
    locality: 'Tannirbhavi Peninsula',
    shortDescription:
      'Clean, Blue Flag-certified shoreline with eco-friendly wooden walkways, lifeguards, and shaded seating; accessible via road or a scenic river ferry from Sultan Battery.',
    historicalSignificance:
      'Named from the Tulu/Kannada words for "freshwater well" (Tannir-bhavi), this tranquil spit between the Gurupura River and Arabian Sea has evolved from a quiet fishing coast into an eco-certified sanctuary.',
    visitorHighlights: [
      'Prestigious international Blue Flag eco-certification standards',
      'Eco-friendly elevated wooden boardwalks and shaded gazebos',
      'Scenic river-ferry crossing connection from Sultan Battery across the Gurupura River',
      'Casuarina and pine grove tree line offering natural shade',
    ],
    bestVisitingTime: '4:00 PM – 6:30 PM for sunset views and ferry crossings.',
    visitorTips: [
      'Take the passenger ferry from Sultan Battery jetty for a scenic approach.',
      'Combine with a walk through the adjacent Tannirbhavi Tree Park.',
      'Carry water as commercial stalls are restricted near the eco-certified zone.',
    ],
    safetyInfo: 'Lifeguard-monitored shoreline. Obey safety flags and avoid swimming after dusk or past breaker zones.',
    estimatedVisitDurationMinutes: 60,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/tourist-place/tannirbhavi-beach/',
    ],
    image: {
      assetKey: 'placeholder-tannirbhavi-beach',
      altText: 'Tannirbhavi Beach golden sands and Arabian Sea tree line',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public beach access; nominal fee for Sultan Battery river ferry',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 9,
  },

  // ── 3. Surathkal Lighthouse Beach ──────────────────────────────────────────
  {
    id: 'surathkal-beach-lighthouse',
    cityId: 'mangalore',
    name: 'Surathkal Beach & Lighthouse',
    alternateNames: ['Surathkal Lighthouse Beach', 'NITK Beach', 'Sadashiva Beach'],
    coordinates: { latitude: 13.0069, longitude: 74.7894 },
    categories: ['coastal', 'architecture', 'history'],
    catalogueCategory: 'Beaches & Coastal Stretches',
    subcategory: 'Lighthouse & Coastal Headland',
    geographicScope: 'greater-mangaluru',
    regionGroup: 'northern-mangaluru',
    locality: 'Surathkal (NITK Campus)',
    shortDescription:
      'Scenic coastal stretch next to the NITK campus anchored by a climbable 1972 lighthouse, rocky headlands, and sweeping views of ships entering New Mangalore Port.',
    historicalSignificance:
      'The 1972 lighthouse on the rocky promontory guides international shipping into New Mangalore Port, while the adjacent Sadashiva shrine connects to mythical coastal folklore.',
    visitorHighlights: [
      'Climbable 35-meter maritime lighthouse with panoramic 360-degree coast views',
      'Dramatic laterite rocky headlands and boulder formations',
      'Views of merchant vessels anchored off New Mangalore Port',
      'Direct path up to the cliffside Sadashiva Mahaganapathy Temple',
    ],
    bestVisitingTime: 'Evening hours; lighthouse visiting slots are typically late afternoon.',
    visitorTips: [
      'Lighthouse gallery visiting hours are typically 4:00 PM to 5:00 PM; verify on site.',
      'Wear sturdy footwear with traction for walking on the rocky headland paths.',
      'Pair your visit with sunset at the temple courtyard above the rocks.',
    ],
    safetyInfo: 'Rocks can be slippery during high tide and monsoon. Exercise caution near rocky edges.',
    estimatedVisitDurationMinutes: 45,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/',
    ],
    image: {
      assetKey: 'placeholder-surathkal-beach-lighthouse',
      altText: 'Surathkal Lighthouse tower on a coastal promontory overlooking the ocean',
      isPlaceholder: true,
    },
    admission: {
      isFree: false,
      currency: 'INR',
      amount: 20,
      notes: 'Free beach access; nominal entry ticket for the lighthouse viewing gallery',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 18,
  },

  // ── 4. Someshwara Beach ────────────────────────────────────────────────────
  {
    id: 'someshwara-beach',
    cityId: 'mangalore',
    name: 'Someshwara Beach & Rudra Shila',
    alternateNames: ['Someshwara Beach', 'Rudra Shile Beach'],
    coordinates: { latitude: 12.7932, longitude: 74.8587 },
    categories: ['coastal', 'nature', 'religious'],
    catalogueCategory: 'Beaches & Coastal Stretches',
    subcategory: 'Beach & Rock Formations',
    geographicScope: 'greater-mangaluru',
    regionGroup: 'southern-mangaluru',
    locality: 'Ullal (South Mangalore)',
    shortDescription:
      'Dramatic shoreline famed for massive natural coastal boulders (Rudra Shile), golden sand, and strong surf beneath the cliffside Someshwara Temple.',
    historicalSignificance:
      'The legendary Rudra Shile rock boulders are steeped in coastal spiritual lore, facing the open Arabian Sea beneath the historic Someshwara Temple associated with Queen Abbakka.',
    visitorHighlights: [
      'Massive ancient granite/laterite sea boulders known locally as Rudra Shile',
      'Panoramic cliffside vistas from the temple bluff overlooking crashing surf',
      'Golden sunset viewing over the rocky littoral shelf',
      'Perennial freshwater spring (Naga Teertha) nearby',
    ],
    bestVisitingTime: 'Early morning or sunset; avoid deep swimming due to strong currents.',
    visitorTips: [
      'Climb the safe stone steps up to Someshwara Temple for elevated photography.',
      'Do not climb wet sea boulders during incoming high tides.',
      'Carry sunglasses and a hat as natural shade on the sand is limited.',
    ],
    safetyInfo: 'DANGER: Strong undertows and sudden drop-offs. Strictly avoid deep swimming; rocks are very slippery when wet.',
    estimatedVisitDurationMinutes: 45,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/tourist-place/someshwara-beach/',
    ],
    image: {
      assetKey: 'placeholder-someshwara-beach',
      altText: 'Someshwara Beach massive Rudra Shila coastal rocks and ocean surf',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public beach access',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 13,
  },

  // ── 5. Ullal Beach ─────────────────────────────────────────────────────────
  {
    id: 'ullal-beach',
    cityId: 'mangalore',
    name: 'Ullal Beach',
    alternateNames: ['Ullal Sea Coast', 'Abbakka Coast'],
    coordinates: { latitude: 12.8055, longitude: 74.8483 },
    categories: ['coastal', 'history'],
    catalogueCategory: 'Beaches & Coastal Stretches',
    subcategory: 'Beach',
    geographicScope: 'greater-mangaluru',
    regionGroup: 'southern-mangaluru',
    locality: 'Ullal',
    shortDescription:
      'Tranquil, casuarina-lined fishing-village shoreline south of the Netravati River estuary, offering a slower pace and views of traditional fishing boats.',
    historicalSignificance:
      'Historic maritime territory fiercely defended by the legendary 16th-century Tuluva warrior-queen Rani Abbakka Devi Chowta against Portuguese naval expeditions.',
    visitorHighlights: [
      'Expansive sandy coastline backed by dense casuarina groves',
      'Traditional artisanal fishing boats (patte-doni) anchored along the shore',
      'Historic associations with Rani Abbakka of the Chowta dynasty',
      'Uncrowded beach walks and peaceful shoreline atmosphere',
    ],
    bestVisitingTime: 'Morning walks or quiet dusk visits.',
    visitorTips: [
      'Best visited during early morning to witness local fishing village activity.',
      'Combine with visits to the Ullal Dargah and Someshwara Temple nearby.',
      'Respect local fishing operations and nets spread on the sand.',
    ],
    safetyInfo: 'No permanent lifeguard patrol. Avoid venturing deep into the water; sea conditions can be rough during monsoon.',
    estimatedVisitDurationMinutes: 45,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/tourist-place/ullal-beach/',
    ],
    image: {
      assetKey: 'placeholder-ullal-beach',
      altText: 'Ullal Beach casuarina tree line and quiet sandy shores',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public beach access',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 11,
  },

  // ── 6. Sasihithlu Beach ────────────────────────────────────────────────────
  {
    id: 'sasihithlu-beach',
    cityId: 'mangalore',
    name: 'Sasihithlu Beach',
    alternateNames: ['Sasihithlu Estuary', 'Shambhavi River Mouth Beach'],
    coordinates: { latitude: 13.0858, longitude: 74.7811 },
    categories: ['coastal', 'nature'],
    catalogueCategory: 'Beaches & Coastal Stretches',
    subcategory: 'Beach & Estuary',
    geographicScope: 'nearby-day-trip',
    regionGroup: 'nearby-coastal',
    locality: 'Haleangadi / Mukka North',
    shortDescription:
      'Uncrowded, pristine peninsula where the Shambhavi and Nandini rivers meet the Arabian Sea; a premier hub for surfing and stand-up paddleboarding.',
    historicalSignificance:
      'A natural river-estuary spit where two coastal rivers converge into the Arabian Sea, creating ideal tidal breaks that catalyzed modern surfing culture in Karnataka.',
    visitorHighlights: [
      'Scenic confluence of the Shambhavi and Nandini rivers into the Arabian Sea',
      'Premier surf break and venue for the Indian Open of Surfing',
      'Stand-up paddleboarding (SUP) in the protected estuary waters',
      'Pristine, undeveloped white sand peninsula bordered by island mangroves',
    ],
    bestVisitingTime: 'Morning for surf lessons; late afternoon for estuary views.',
    visitorTips: [
      'Book surf or SUP lessons with certified local surf clubs in advance.',
      'Drive via Haleangadi; the coastal approach offers striking backwater views.',
      'Carry drinking water and sun protection as amenities are minimal.',
    ],
    safetyInfo: 'Rip tides occur near the river mouth. Undertake surfing and water sports only with certified instructors and life jackets.',
    estimatedVisitDurationMinutes: 60,
    sources: [
      'https://karnatakatourism.org/',
      'https://dk.nic.in/en/places-of-interest/',
    ],
    image: {
      assetKey: 'placeholder-sasihithlu-beach',
      altText: 'Sasihithlu Beach pristine river estuary sandbar and Arabian Sea surf',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public beach access; surf equipment rentals ticketed by private operators',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 25,
  },

  // ── 7. Mukka Beach ─────────────────────────────────────────────────────────
  {
    id: 'mukka-beach',
    cityId: 'mangalore',
    name: 'Mukka Beach',
    alternateNames: ['Mukka Sea Coast', 'Srinivas College Beach'],
    coordinates: { latitude: 13.0336, longitude: 74.7828 },
    categories: ['coastal', 'nature'],
    catalogueCategory: 'Beaches & Coastal Stretches',
    subcategory: 'Beach',
    geographicScope: 'greater-mangaluru',
    regionGroup: 'northern-mangaluru',
    locality: 'Mukka (North of Surathkal)',
    shortDescription:
      'Serene, casuarina-fringed beach with minimal commercial development, scattered laterite rocks, and calm coastal scenery.',
    historicalSignificance:
      'A traditional coastal settlement north of Surathkal that retains its authentic shoreline topography and quiet maritime setting.',
    visitorHighlights: [
      'Dense pine and casuarina tree belt running along the shoreline',
      'Natural laterite rock outcrops breaking gentle ocean waves',
      'Minimal commercial crowds, ideal for contemplative walking and photography',
      'Sunset views framed by coastal fishing craft in the distance',
    ],
    bestVisitingTime: 'Late afternoon for photography and quiet relaxation.',
    visitorTips: [
      'Ideal for travelers seeking an unhurried, quiet alternative to busier beaches.',
      'Carry personal refreshments as commercial shops are located back on the highway.',
    ],
    safetyInfo: 'No on-duty lifeguards. Avoid swimming during high surf or after sundown.',
    estimatedVisitDurationMinutes: 45,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/',
    ],
    image: {
      assetKey: 'placeholder-mukka-beach',
      altText: 'Mukka Beach peaceful casuarina grove and sandy coastal shore',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public beach access',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 20,
  },

  // ── 8. Bengre Beach & North Bengre ─────────────────────────────────────────
  {
    id: 'bengre-beach',
    cityId: 'mangalore',
    name: 'Bengre Beach & North Bengre',
    alternateNames: ['Bengre Sandbar', 'North Bengre Shoreline'],
    coordinates: { latitude: 12.8872, longitude: 74.8194 },
    categories: ['coastal', 'culture'],
    catalogueCategory: 'Beaches & Coastal Stretches',
    subcategory: 'Sandbar & Fishing Village',
    geographicScope: 'mangaluru-city',
    regionGroup: 'central-mangaluru',
    locality: 'Bengre Sandbar',
    shortDescription:
      'Narrow sandbar peninsula wedged between the Gurupura River backwaters and the open sea, showcasing bustling fishing-harbor life.',
    historicalSignificance:
      'Geographical barrier peninsula protecting Mangalore Old Port and Gurupura estuary, historically home to generations of seafaring Mogaveera fishing families.',
    visitorHighlights: [
      'Unique dual-waterfront topography with river backwaters on east and open sea on west',
      'Lively morning artisanal fish-landing operations and traditional net mending',
      'Panoramic water views towards Sultan Battery across the river channel',
      'Authentic coastal community lifestyle and boat-building traditions',
    ],
    bestVisitingTime: 'Morning fish-landing activity or golden-hour strolls.',
    visitorTips: [
      'Take the quick ferry across from Sultan Battery or Bokkapatna for the best route.',
      'Visit early in the morning (6:30 AM – 8:00 AM) to see fishermen landing fresh catch.',
      'Wear walking sandals as sandy lanes connect the riverbank to the sea shore.',
    ],
    safetyInfo: 'Sandbar currents can be strong. Keep away from river-mouth eddies and dredging areas.',
    estimatedVisitDurationMinutes: 45,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://www.mangalurusmartcity.net/tourism/',
    ],
    image: {
      assetKey: 'placeholder-bengre-beach',
      altText: 'Bengre Sandbar fishing boats and scenic river-to-sea coastal stretch',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public access; nominal river ferry fare from Sultan Battery',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 6,
  },

  // ── 9. Sunset Point Bengre ─────────────────────────────────────────────────
  {
    id: 'sunset-point-bengre',
    cityId: 'mangalore',
    name: 'Sunset Point Bengre',
    alternateNames: ['Bengre Estuary Tip', 'Alive Bagilu', 'Netravati Estuary Mouth'],
    coordinates: { latitude: 12.8450, longitude: 74.8239 },
    categories: ['coastal', 'nature'],
    catalogueCategory: 'Beaches & Coastal Stretches',
    subcategory: 'Estuary Viewpoint',
    geographicScope: 'mangaluru-city',
    regionGroup: 'central-mangaluru',
    locality: 'Tip of Bengre Peninsula',
    shortDescription:
      'Scenic estuary mouth where the Netravati and Gurupura rivers merge into the Arabian Sea across from Ullal.',
    historicalSignificance:
      'Strategic geographic opening (Alive Bagilu) connecting inland river commerce to international Arabian Sea maritime shipping channels for over a millennium.',
    visitorHighlights: [
      'Unobstructed 180-degree western horizon sunset panoramas',
      'Dramatic merging point where Netravati and Gurupura rivers enter the sea',
      'Direct view across the water to the Ullal shoreline and sandspits',
      'Marine birdwatching opportunities as gulls and terns forage near tidal lines',
    ],
    bestVisitingTime: '5:15 PM – 6:30 PM for unobstructed horizon sunsets.',
    visitorTips: [
      'Reach the peninsula tip at least 30 minutes before sunset for the best light.',
      'Combine with an afternoon walk starting from North Bengre.',
    ],
    safetyInfo: 'Rip currents and tidal surges occur at the river mouth. Swimming is strictly dangerous and prohibited.',
    estimatedVisitDurationMinutes: 40,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://www.mangalurusmartcity.net/tourism/',
    ],
    image: {
      assetKey: 'placeholder-sunset-point-bengre',
      altText: 'Sunset Point Bengre panoramic river confluence and Arabian Sea horizon',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public access',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 7,
  },

  // ── 10. Hosabettu Beach ────────────────────────────────────────────────────
  {
    id: 'hosabettu-beach',
    cityId: 'mangalore',
    name: 'Hosabettu Beach',
    alternateNames: ['Hosabettu Shoreline'],
    coordinates: { latitude: 12.9772, longitude: 74.7958 },
    categories: ['coastal', 'nature'],
    catalogueCategory: 'Beaches & Coastal Stretches',
    subcategory: 'Beach',
    geographicScope: 'greater-mangaluru',
    regionGroup: 'northern-mangaluru',
    locality: 'Hosabettu (Near Surathkal)',
    shortDescription:
      'Peaceful, sparsely visited stretch of golden sand tucked between Panambur and Surathkal, favored by local walkers.',
    historicalSignificance:
      'A quiet coastal village shoreline nestled along the national highway belt that has preserved its natural open sands away from industrialization.',
    visitorHighlights: [
      'Quiet golden sands with virtually zero commercial bustle',
      'Popular morning and dusk jogging and walking stretch for coastal residents',
      'Unbroken views of the sea horizon framed by coastal coconut groves',
    ],
    bestVisitingTime: 'Early morning or sunset.',
    visitorTips: [
      'Access is via the village roads west of NH 66; follow local coastal signboards.',
      'Carry your own refreshments and dispose of trash responsibly.',
    ],
    safetyInfo: 'No lifeguards present. Do not venture into deep surf.',
    estimatedVisitDurationMinutes: 40,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/',
    ],
    image: {
      assetKey: 'placeholder-hosabettu-beach',
      altText: 'Hosabettu Beach tranquil golden sand and coastal coconut trees',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public beach access',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 14,
  },

  // ── 11. Chitrapura Beach ───────────────────────────────────────────────────
  {
    id: 'chitrapura-beach',
    cityId: 'mangalore',
    name: 'Chitrapura Beach',
    alternateNames: ['Chitrapur Beach', 'Baikampady Beach'],
    coordinates: { latitude: 12.9556, longitude: 74.7997 },
    categories: ['coastal', 'nature'],
    catalogueCategory: 'Beaches & Coastal Stretches',
    subcategory: 'Beach',
    geographicScope: 'greater-mangaluru',
    regionGroup: 'northern-mangaluru',
    locality: 'Kuloor / Baikampady Belt',
    shortDescription:
      'Quiet neighborhood shoreline with wide sandy stretches away from major tourist crowds.',
    historicalSignificance:
      'Coastal neighborhood shoreline traditionally frequented by local fishermen and community residents of the Baikampady belt.',
    visitorHighlights: [
      'Expansive open beach sands with minimal tourist footprint',
      'Natural coastal serenity just minutes away from the industrial bypass',
      'Pleasant evening breezes and calm horizon vistas',
    ],
    bestVisitingTime: 'Late afternoon.',
    visitorTips: [
      'Approach via Chitrapura road from the NH 66 junction.',
      'Best visited for quiet sunset viewing away from Panambur crowds.',
    ],
    safetyInfo: 'No lifeguard coverage. Keep close to the dry sand line; avoid swimming.',
    estimatedVisitDurationMinutes: 35,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/',
    ],
    image: {
      assetKey: 'placeholder-chitrapura-beach',
      altText: 'Chitrapura Beach wide quiet sand expanse and ocean tide',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public beach access',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 12,
  },

  // ===========================================================================
  // CATEGORY 2: Historic Temples
  // ===========================================================================

  // ── 12. Kadri Shree Manjunatha Temple ──────────────────────────────────────
  {
    id: 'kadri-manjunatha-temple',
    cityId: 'mangalore',
    name: 'Kadri Manjunatha Temple',
    alternateNames: ['Kadri Shree Manjunatha Temple', 'Shri Manjunatheshwara Temple Kadri'],
    coordinates: { latitude: 12.8876, longitude: 74.8429 },
    categories: ['religious', 'history', 'architecture'],
    catalogueCategory: 'Historic Temples',
    subcategory: 'Shaivite & Buddhist Heritage Shrine',
    geographicScope: 'mangaluru-city',
    regionGroup: 'central-mangaluru',
    locality: 'Kadri Hills',
    shortDescription:
      '10th-century hilltop Shiva temple renowned for its rare, intricate bronze Lokeshwara statue, natural spring ponds (Gomukha), and laterite shrines.',
    historicalSignificance:
      'Originally established as a center of Vajrayana Buddhism before assimilating into Natha tradition Shaivism under King Kundavarma of the Alupa dynasty around 968 CE. Houses a magnificent 1.5-meter seated bronze Trilokyanatha / Lokeshwara statue hailed as one of Indian bronze art’s crowning achievements.',
    visitorHighlights: [
      'World-famous 968 CE bronze Lokeshwara (Bodhisattva) masterpiece in the sanctum',
      'Natural perennial spring water channels flowing through stone cow-heads (Gomukha)',
      'Seven sacred stone-stepped bathing ponds (Teerthas) cascading down the hill',
      'Laterite rock architecture nestled against the forested Kadri hillside',
      'Deeparadhana evening oil lamp ritual',
    ],
    bestVisitingTime: 'Morning (6:00 AM – 1:00 PM) or evening deeparadhana.',
    visitorTips: [
      'Men are required to remove shirts before entering the inner sanctum corridor.',
      'Photography is strictly prohibited inside the garbhagriha (inner sanctum).',
      'Visit the natural Gomukha spring tank to cleanse feet before darshan.',
    ],
    safetyInfo: 'Stone steps leading to the upper caves and spring tanks can be slippery when wet.',
    estimatedVisitDurationMinutes: 45,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/tourist-place/kadri-manjunatheshwara-temple/',
      'https://en.wikipedia.org/wiki/Kadri_Manjunatha_Temple',
    ],
    image: {
      assetKey: 'placeholder-kadri-manjunatha-temple',
      altText: 'Kadri Manjunatha Temple heritage grounds and sacred hill tank',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public admission; voluntary donations and sevas',
    },
    verificationStatus: 'independently-verified',
    distanceFromCityCenterKm: 4,
  },

  // ── 13. Mahathobara Shree Mangaladevi Temple ────────────────────────────────
  {
    id: 'mangaladevi-temple',
    cityId: 'mangalore',
    name: 'Mangaladevi Temple',
    alternateNames: ['Mahathobara Shree Mangaladevi Temple', 'Shree Mangaladevi Kshetra'],
    coordinates: { latitude: 12.8594, longitude: 74.8423 },
    categories: ['religious', 'history'],
    catalogueCategory: 'Historic Temples',
    subcategory: 'Shakti Heritage Shrine',
    geographicScope: 'mangaluru-city',
    regionGroup: 'southern-mangaluru',
    locality: 'Bolar',
    shortDescription:
      'Historic 9th-century temple dedicated to Goddess Mangaladevi—the deity from whom Mangalore derives its name—featuring classic wooden pillars and tiled roofs.',
    historicalSignificance:
      'Founded in the 9th century under the patronship of King Kundavarma and sage Matsyendranatha of the Natha lineage. Mangalore (Mangaluru) draws its very name from Goddess Mangaladevi, the protective guardian deity of the port city.',
    visitorHighlights: [
      'Ancient sanctum dedicated to Goddess Mangaladevi in a seated posture',
      'Classic coastal Kerala/Tuluva gabled architecture with timber beams and pitched tile roof',
      'Famed epicentre of Navaratri celebrations and Rathotsava (chariot festival)',
      'Spiritual heart and patron deity shrine of the coastal city',
    ],
    bestVisitingTime: 'Morning hours; especially vibrant during Navaratri.',
    visitorTips: [
      'Modest attire covering shoulders and knees is mandatory.',
      'Peak rush occurs on Fridays and during the 9 nights of Navaratri.',
      'Explore the ancient wooden carvings supporting the pillared portico.',
    ],
    safetyInfo: 'Temple floor can be slick during festive coconut water rituals and monsoon rains.',
    estimatedVisitDurationMinutes: 30,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/tourist-place/mangaladevi-temple/',
      'https://en.wikipedia.org/wiki/Mangaladevi_Temple,_Mangalore',
    ],
    image: {
      assetKey: 'placeholder-mangaladevi-temple',
      altText: 'Mangaladevi Temple traditional Kerala-style wooden architecture and sanctum',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public admission',
    },
    verificationStatus: 'independently-verified',
    distanceFromCityCenterKm: 3,
  },

  // ── 14. Kudroli Sri Gokarnanatha Kshetra ────────────────────────────────────
  {
    id: 'kudroli-gokarnanatheshwara-temple',
    cityId: 'mangalore',
    name: 'Kudroli Gokarnanatheshwara Temple',
    alternateNames: ['Kudroli Sri Gokarnanatha Kshetra', 'Gokarnanatha Kshetra Kudroli'],
    coordinates: { latitude: 12.8797, longitude: 74.8329 },
    categories: ['religious', 'culture', 'architecture'],
    catalogueCategory: 'Historic Temples',
    subcategory: 'Shiva Shrine & Cultural Complex',
    geographicScope: 'mangaluru-city',
    regionGroup: 'central-mangaluru',
    locality: 'Kudroli',
    shortDescription:
      'Grand Shiva temple founded in 1912 by social reformer Narayana Guru, celebrated for its towering golden gopuram, marble halls, and illuminated Mangaluru Dasara.',
    historicalSignificance:
      'Consecrated in 1912 under the spiritual guidance of Kerala philosopher and social reformer Sree Narayana Guru to promote social equality and temple entry for all communities. Renovated into an architectural marvel in 1991.',
    visitorHighlights: [
      'Magnificent 60-foot golden Raja Gopuram illuminated by thousands of lights at dusk',
      'Intricate Chola-style stucco carvings and polished marble mandapams',
      'Expansive water fountain complex with life-sized statues of Lord Shiva and Navadurga',
      'Epicentre of the world-renowned Mangaluru Dasara festival procession',
    ],
    bestVisitingTime: 'Evening (6:00 PM – 8:30 PM) when the temple complex is lit up.',
    visitorTips: [
      'Visit after dark to experience the full spectacle of exterior decorative lighting.',
      'The temple grounds are paved in marble; walk along the designated carpet runners during hot afternoons.',
      'Photography is permitted in the open courtyard but restricted in the main garbhagriha.',
    ],
    safetyInfo: 'Courtyard marble floors can be slippery when wet during rainfall.',
    estimatedVisitDurationMinutes: 45,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/tourist-place/kudroli-gokarnanatheshwara-temple/',
      'https://en.wikipedia.org/wiki/Gokarnanatheshwara_Temple',
    ],
    image: {
      assetKey: 'placeholder-kudroli-gokarnanatheshwara-temple',
      altText: 'Kudroli Gokarnanatheshwara Temple golden gopuram and expansive courtyard',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public temple admission',
    },
    verificationStatus: 'independently-verified',
    distanceFromCityCenterKm: 3,
  },

  // ── 15. Shree Sadashiva Mahaganapathy Temple ────────────────────────────────
  {
    id: 'surathkal-sadashiva-mahaganapathy-temple',
    cityId: 'mangalore',
    name: 'Shree Sadashiva Mahaganapathy Temple',
    alternateNames: ['Surathkal Sadashiva Temple', 'Sadashiva Ganapathy Temple Surathkal'],
    coordinates: { latitude: 13.0078, longitude: 74.7892 },
    categories: ['religious', 'coastal'],
    catalogueCategory: 'Historic Temples',
    subcategory: 'Cliffside Temple',
    geographicScope: 'greater-mangaluru',
    regionGroup: 'northern-mangaluru',
    locality: 'Surathkal',
    shortDescription:
      'Picturesque cliffside shrine perched directly above Surathkal Beach with panoramic Arabian Sea views from its courtyard.',
    historicalSignificance:
      'An ancient hillock temple overlooking the sea, linked in local mythology to Ravana and the Sivalinga of Gokarna, offering centuries of coastal spiritual guardianship.',
    visitorHighlights: [
      'Elevated stone courtyard with spectacular panoramic vistas across the Arabian Sea',
      'Dedicated shrines for Lord Shiva (Sadashiva) and Lord Ganesha (Mahaganapathy)',
      'Direct walking connectivity to Surathkal Lighthouse and beach headland below',
      'Mesmerizing sunset deeparadhana with the roar of ocean waves in the background',
    ],
    bestVisitingTime: 'Late afternoon, combined with Surathkal Lighthouse Beach.',
    visitorTips: [
      'Climb the steps from the beach or take the motorable lane from the NITK campus road.',
      'Spend quiet time on the stone benches facing the sea as the sun sets.',
      'Modest attire required for sanctum entry.',
    ],
    safetyInfo: 'Cliffside drop-offs near the rear temple perimeter; do not climb boundary walls.',
    estimatedVisitDurationMinutes: 30,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/',
    ],
    image: {
      assetKey: 'placeholder-surathkal-sadashiva-mahaganapathy-temple',
      altText: 'Shree Sadashiva Mahaganapathy Temple cliffside view over Surathkal ocean',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public temple admission',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 18,
  },

  // ── 16. Someshwara Temple ──────────────────────────────────────────────────
  {
    id: 'someshwara-temple',
    cityId: 'mangalore',
    name: 'Someshwara Temple',
    alternateNames: ['Shri Somanatha Temple Ullal', 'Someshwara Temple Ullal'],
    coordinates: { latitude: 12.7938, longitude: 74.8595 },
    categories: ['religious', 'history', 'coastal'],
    catalogueCategory: 'Historic Temples',
    subcategory: 'Seaside Temple',
    geographicScope: 'greater-mangaluru',
    regionGroup: 'southern-mangaluru',
    locality: 'Ullal',
    shortDescription:
      'Historic seaside Shiva shrine linked to 16th-century warrior-queen Rani Abbakka Devi, housing the perennial freshwater Naga Teertha pond on a rocky headland.',
    historicalSignificance:
      'Consecrated on a prominent coastal cliff, this temple was patronized by the Chowta rulers of Ullal. The brave queen Rani Abbakka worshipped Lord Somanatha here prior to battles against Portuguese armadas.',
    visitorHighlights: [
      'Perennial sacred freshwater spring pond (Naga Teertha) nestled atop seaside rocks',
      'Historic stone-carved sanctum dedicated to Lord Somanatha (Shiva)',
      'Breathtaking elevated vantage point gazing down at the Rudra Shile sea boulders',
      'Centuries of Chowta royal heritage and maritime devotion',
    ],
    bestVisitingTime: 'Morning or sunset alongside Someshwara Beach.',
    visitorTips: [
      'Remove footwear at the outer gateway before entering the temple precincts.',
      'Observe the natural freshwater pond that remains fresh despite sitting feet from the sea.',
      'Walk down the flight of steps to Someshwara Beach after visiting the shrine.',
    ],
    safetyInfo: 'Steep stone steps connect the temple bluff to the rocky beach below; walk with care.',
    estimatedVisitDurationMinutes: 35,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/tourist-place/someshwara-beach/',
    ],
    image: {
      assetKey: 'placeholder-someshwara-temple',
      altText: 'Someshwara Temple seaside shrine atop the cliff at Ullal',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public temple admission',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 13,
  },

  // ── 17. Shri Ananthapadmanabha Swamy Temple, Kudupu ─────────────────────────
  {
    id: 'kudupu-ananthapadmanabha-temple',
    cityId: 'mangalore',
    name: 'Shri Ananthapadmanabha Swamy Temple, Kudupu',
    alternateNames: ['Kudupu Temple', 'Shri Anantha Padmanabha Temple'],
    coordinates: { latitude: 12.9122, longitude: 74.9078 },
    categories: ['religious', 'culture'],
    catalogueCategory: 'Historic Temples',
    subcategory: 'Nagaradhane Heritage Shrine',
    geographicScope: 'greater-mangaluru',
    regionGroup: 'eastern-outskirts',
    locality: 'Kudupu',
    shortDescription:
      "Prominent serpent-worship (Nagaradhane) shrine on Mangalore's eastern edge featuring thousands of carved stone Naga idols beneath sacred groves.",
    historicalSignificance:
      'One of Coastal Karnataka’s foremost centers for traditional Nagaradhane (serpent veneration). Holds profound ethnocultural importance for indigenous Tuluva folk beliefs, dedicated to Lord Vishnu as Anantha Padmanabha resting on serpent Adisesha.',
    visitorHighlights: [
      'Sacred grove (Nagabana) housing thousands of ancient carved stone serpent idols',
      'Holy stepped temple tank (Bhadra Saraswathi Teertha)',
      'Traditional Tulunadu stone and timber courtyard architecture',
      'Famed annual Kudupu Shashti festival attracting devotees from across the region',
    ],
    bestVisitingTime: 'Morning hours; renowned for the annual Shashti festival.',
    visitorTips: [
      'Traditional dress code is strictly observed (dhoti for men, saree/salwar for women).',
      'Silence and decorum are expected around the sacred serpent grove.',
      'Visit between 7:00 AM and 11:30 AM for morning puja and darshan.',
    ],
    safetyInfo: 'Do not touch or disturb serpent stone idols in the sacred grove.',
    estimatedVisitDurationMinutes: 40,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/',
    ],
    image: {
      assetKey: 'placeholder-kudupu-ananthapadmanabha-temple',
      altText: 'Kudupu Ananthapadmanabha Swamy Temple entrance and sacred groves',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public temple admission',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 9,
  },

  // ── 18. Maroli Shri Suryanarayana Swamy Temple ──────────────────────────────
  {
    id: 'maroli-suryanarayana-temple',
    cityId: 'mangalore',
    name: 'Maroli Shri Suryanarayana Swamy Temple',
    alternateNames: ['Maroli Sun Temple', 'Shri Suryanarayana Temple Maroli'],
    coordinates: { latitude: 12.8719, longitude: 74.8733 },
    categories: ['religious', 'architecture', 'history'],
    catalogueCategory: 'Historic Temples',
    subcategory: 'Solar Deity Temple',
    geographicScope: 'mangaluru-city',
    regionGroup: 'eastern-outskirts',
    locality: 'Maroli',
    shortDescription:
      'Over 1,200-year-old temple dedicated to the Sun God, notable for traditional Kerala-style timber architecture and serene surroundings.',
    historicalSignificance:
      'One of the very few dedicated Sun God (Suryanarayana) temples in southern India, with epigraphical and architectural provenance tracing back over twelve centuries to the early Alupa period.',
    visitorHighlights: [
      'Rare sanctum icon of Lord Suryanarayana holding lotus blossoms',
      'Splendid authentic Kerala/Tuluva timber architecture with wooden carvings and eaves',
      'Peaceful sanctum setting nestled within lush, tranquil suburban greenery',
      'Annual Car Festival and solar transit rituals celebrated with ancient rites',
    ],
    bestVisitingTime: 'Morning hours.',
    visitorTips: [
      'Early morning sun rays fall directly towards the sanctum during specific seasons.',
      'Modest dress code required for temple entry.',
      'Easy 15-minute auto ride from central Mangalore (Kankanady side).',
    ],
    safetyInfo: 'Standard temple rules; remove footwear outside the main portal.',
    estimatedVisitDurationMinutes: 30,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/',
    ],
    image: {
      assetKey: 'placeholder-maroli-suryanarayana-temple',
      altText: 'Maroli Suryanarayana Temple traditional Kerala-style timber sanctum',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public temple admission',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 5,
  },

  // ── 19. Shree Nandaneshwara Temple ─────────────────────────────────────────
  {
    id: 'panambur-nandaneshwara-temple',
    cityId: 'mangalore',
    name: 'Shree Nandaneshwara Temple',
    alternateNames: ['Panambur Nandaneshwara Temple', 'Nandaneshwar Temple'],
    coordinates: { latitude: 12.9431, longitude: 74.8106 },
    categories: ['religious', 'history'],
    catalogueCategory: 'Historic Temples',
    subcategory: 'Shaivite Temple',
    geographicScope: 'greater-mangaluru',
    regionGroup: 'northern-mangaluru',
    locality: 'Panambur',
    shortDescription:
      'Peaceful Shiva temple with a large stepped temple tank located just off Panambur Beach Road.',
    historicalSignificance:
      'An ancient village shrine of Panambur revered by coastal Mogaveera communities for centuries, standing as a tranquil spiritual sanctuary amidst the coastal corridor.',
    visitorHighlights: [
      'Spacious ancient stepped temple tank (Pushkarani) filled with fresh water',
      'Peaceful, unhurried courtyard away from coastal industrial traffic',
      'Traditional brass deepastambha (lamp pillar) and shrine architecture',
    ],
    bestVisitingTime: 'Morning or early evening before visiting Panambur Beach.',
    visitorTips: [
      'Conveniently located off NH 66; ideal spiritual stopover en route to Panambur Beach.',
      'Quiet morning hours offer ideal conditions for meditation by the temple tank.',
    ],
    safetyInfo: 'Keep watch near the stepped temple tank; steps can be mossy.',
    estimatedVisitDurationMinutes: 30,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/',
    ],
    image: {
      assetKey: 'placeholder-panambur-nandaneshwara-temple',
      altText: 'Shree Nandaneshwara Temple tank and sanctum entrance at Panambur',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public temple admission',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 11,
  },

  // ── 20. Shree Venkataramana Temple ─────────────────────────────────────────
  {
    id: 'car-street-venkataramana-temple',
    cityId: 'mangalore',
    name: 'Sri Venkataramana Temple, Car Street',
    alternateNames: ['Shree Venkataramana Temple', 'Car Street Temple', 'Kodial Temple'],
    coordinates: { latitude: 12.8703, longitude: 74.8398 },
    categories: ['religious', 'culture', 'history'],
    catalogueCategory: 'Historic Temples',
    subcategory: 'Vaishnavite Heritage Temple',
    geographicScope: 'mangaluru-city',
    regionGroup: 'central-mangaluru',
    locality: 'Car Street (Rathabeedi)',
    shortDescription:
      'Historic temple in the heart of old Mangalore famous for its ornate wooden temple chariot and the grand annual Kodial Theru (Car Festival).',
    historicalSignificance:
      'Established in the 17th century by Gowd Saraswat Brahmin (GSB) settlers, the temple is the spiritual and cultural anchor of old Mangaluru. Its monumental wooden ratha (car) is a masterpiece of coastal craftsmanship.',
    visitorHighlights: [
      'Masterfully carved multi-tiered wooden rathas (festival chariots)',
      'Heart of the celebrated annual Kodial Theru (Mangaluru Car Festival)',
      'Traditional agrahara street layout surrounding the temple square',
      'Vibrant bazaar atmosphere selling temple flowers, brassware, and traditional sweets',
    ],
    bestVisitingTime: 'Morning or evening; explore surrounding old-town markets.',
    visitorTips: [
      'Walk through the surrounding Rathabeedi (Car Street) alleys to sample heritage snacks.',
      'Modest traditional clothing required for garbhagriha darshan.',
    ],
    safetyInfo: 'High devotee congestion during festival days and evening aarti; keep belongings secure.',
    estimatedVisitDurationMinutes: 35,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/',
      'https://en.wikipedia.org/wiki/Car_Street,_Mangalore',
    ],
    image: {
      assetKey: 'placeholder-car-street-venkataramana-temple',
      altText: 'Car Street Venkataramana Temple intricately carved entrance and festival square',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public temple admission',
    },
    verificationStatus: 'independently-verified',
    distanceFromCityCenterKm: 1,
  },

  // ── 21. Kateel Durgaparameshwari Temple ────────────────────────────────────
  {
    id: 'kateel-durgaparameshwari-temple',
    cityId: 'mangalore',
    name: 'Kateel Durgaparameshwari Temple',
    alternateNames: ['Kateel Temple', 'Shree Durgaparameshwari Temple Kateel'],
    coordinates: { latitude: 13.0489, longitude: 74.8517 },
    categories: ['religious', 'culture', 'nature'],
    catalogueCategory: 'Historic Temples',
    subcategory: 'Island River Temple',
    geographicScope: 'nearby-day-trip',
    regionGroup: 'nearby-coastal',
    locality: 'Kateel (~26 km North)',
    shortDescription:
      'Revered shrine situated on a scenic islet in the middle of the Nandini River, surrounded by lush greenery and traditional Yakshagana cultural heritage.',
    historicalSignificance:
      'Steeped in Tulunadu mythology as the sacred spot where Goddess Durga took form as Bhramari to vanquish the demon Arunasura. The island shrine in the Nandini River is renowned worldwide for promoting and sustaining Yakshagana mela troupes.',
    visitorHighlights: [
      'Picturesque location situated directly on an island surrounded by the Nandini River',
      'World-famous Kateel Yakshagana Mela cultural performances',
      'Sacred islet accessible by pedestrian bridges with sweeping river views',
      'Community dining hall serving daily Mahaprasada to thousands of pilgrims',
    ],
    bestVisitingTime: 'Morning; allow half a day including travel.',
    visitorTips: [
      'Allow 45 minutes travel time each way from Mangaluru city via Bajpe / Kinnigoli.',
      'Participate in the traditional temple lunch (Mahaprasada) served between 12:00 PM and 2:00 PM.',
      'Check local performance schedules during winter for all-night Yakshagana plays.',
    ],
    safetyInfo: 'River waters swell quickly during monsoon (June–September); stay within bridge guardrails.',
    estimatedVisitDurationMinutes: 75,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/tourist-place/kateel-durgaparameshwari-temple/',
      'https://en.wikipedia.org/wiki/Kateel',
    ],
    image: {
      assetKey: 'placeholder-kateel-durgaparameshwari-temple',
      altText: 'Kateel Durgaparameshwari Temple situated on the Nandini River island',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public temple admission and community meals',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 26,
  },

  // ── 22. Polali Rajarajeshwari Temple ────────────────────────────────────────
  {
    id: 'polali-rajarajeshwari-temple',
    cityId: 'mangalore',
    name: 'Polali Rajarajeshwari Temple',
    alternateNames: ['Polali Temple', 'Shri Rajarajeshwari Temple Polali'],
    coordinates: { latitude: 12.9264, longitude: 74.9622 },
    categories: ['religious', 'history', 'architecture'],
    catalogueCategory: 'Historic Temples',
    subcategory: 'Ancient Clay Icon Temple',
    geographicScope: 'nearby-day-trip',
    regionGroup: 'eastern-outskirts',
    locality: 'Polali (~20 km East)',
    shortDescription:
      'Ancient temple along the Phalguni River renowned for its 10-foot stucco idol of Goddess Rajarajeshwari and intricate wooden ceiling carvings.',
    historicalSignificance:
      'Dating back to at least the 8th century CE, epigraphs show patronship by King Suratha and the Kadambas. The magnificent 10-foot high main deity is sculpted from specialized medicinal clay (lepya), among the largest stucco idols in Indian temple art.',
    visitorHighlights: [
      'Colossal 10-foot painted stucco clay idol of Goddess Sri Rajarajeshwari',
      'Exquisite ancient wooden ceiling carvings depicting mythological epics',
      'Serene location along the banks of the Phalguni (Gurupura) River',
      'Famed annual Polali Chendu (traditional football ritual festival) in March/April',
    ],
    bestVisitingTime: 'Morning hours.',
    visitorTips: [
      'Located approximately 20 km east of Mangalore via Gurupura / Kaikamba.',
      'Spend time inspecting the intricate carved timber rafters inside the inner enclosure.',
      'Respect sanctum dress code: men remove upper garments.',
    ],
    safetyInfo: 'Riverbank near the temple approach can be muddy during heavy rains.',
    estimatedVisitDurationMinutes: 60,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/tourist-place/polali-rajarajeshwari-temple/',
      'https://en.wikipedia.org/wiki/Polali_Rajarajeshwari_Temple',
    ],
    image: {
      assetKey: 'placeholder-polali-rajarajeshwari-temple',
      altText: 'Polali Rajarajeshwari Temple ancient courtyard and Phalguni river valley',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public temple admission',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 20,
  },

  // ── 23. Bappanadu Durgaparameshwari Temple ──────────────────────────────────
  {
    id: 'bappanadu-durgaparameshwari-temple',
    cityId: 'mangalore',
    name: 'Bappanadu Durgaparameshwari Temple',
    alternateNames: ['Bappanadu Temple', 'Mulki Bappanadu Kshetra'],
    coordinates: { latitude: 13.0894, longitude: 74.7936 },
    categories: ['religious', 'history', 'culture'],
    catalogueCategory: 'Historic Temples',
    subcategory: 'Heritage Temple',
    geographicScope: 'nearby-day-trip',
    regionGroup: 'nearby-coastal',
    locality: 'Mulki (~28 km North)',
    shortDescription:
      'Historic riverside temple celebrated as a symbol of communal harmony and traditional Tulunadu temple architecture.',
    historicalSignificance:
      'Built in the 12th century, legends attribute its founding to a Muslim merchant named Bappa Beary whose vessel was saved by the Goddess, making it an enduring symbol of inter-faith harmony where all communities participate in rituals and receive prasada.',
    visitorHighlights: [
      'Famed giant ritual kettle-drums (Bappanadu Beredu / Nagara)',
      'Historic legacy of communal unity celebrated across Tulunadu',
      'Picturesque riverside setting near the banks of the Shambhavi River in Mulki',
      'Vibrant annual car festival and coastal fair traditions',
    ],
    bestVisitingTime: 'Morning hours, easily paired with Mulki backwaters.',
    visitorTips: [
      'Conveniently situated right along NH 66 in Mulki town.',
      'Easily paired on the same morning with kayaking in the Mulki backwaters.',
      'Check the courtyard for the historic royal drums used during major aartis.',
    ],
    safetyInfo: 'High traffic along the NH 66 entry approach; cross carefully.',
    estimatedVisitDurationMinutes: 45,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/tourist-place/bappanadu-durgaparameshwari-temple/',
      'https://en.wikipedia.org/wiki/Bappanadu_Durga_Parameshwari_Temple',
    ],
    image: {
      assetKey: 'placeholder-bappanadu-durgaparameshwari-temple',
      altText: 'Bappanadu Durgaparameshwari Temple entrance and sacred heritage courtyard',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public temple admission',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 28,
  },

  // ── 24. Sharavu Mahaganapathi Temple (Preserved Landmark) ───────────────────
  {
    id: 'sharavu-mahaganapathi-temple',
    cityId: 'mangalore',
    name: 'Sharavu Mahaganapathi Temple',
    alternateNames: ['Sharavu Temple', 'Shri Sharavu Mahaganapathi Kshetra'],
    coordinates: { latitude: 12.8712, longitude: 74.8437 },
    categories: ['religious', 'history'],
    catalogueCategory: 'Historic Temples',
    subcategory: 'Central Heritage Temple',
    geographicScope: 'mangaluru-city',
    regionGroup: 'central-mangaluru',
    locality: 'Central Mangalore',
    shortDescription:
      'An eight-century-old temple in the city center venerating Lord Ganapathi and Shiva, renowned for its sacred theertha tank and Yakshagana recitals.',
    historicalSignificance:
      'According to epigraphical lore, founded in the 12th century by Tuluva King Veerabahu as penance, combining shrines of Lord Sharabheshwara (Shiva) and Mahaganapathi into a prominent downtown pilgrimage destination.',
    visitorHighlights: [
      'Sacred temple water tank (Sharabha Teertha)',
      'Intricate brass deepastambha (lamp post) in the flagstone courtyard',
      'Center for classical Yakshagana dance-drama performances during festivals',
      'Vibrant Ganesh Chaturthi and Sankashti celebrations',
    ],
    bestVisitingTime: 'Morning or evening deeparadhana.',
    visitorTips: [
      'Easily walkable from K.S. Rao Road and Hampankatta.',
      'Enjoy the peaceful courtyard atmosphere amidst the busy city center.',
    ],
    safetyInfo: 'Paved courtyard stone can be slick when wet during monsoons.',
    estimatedVisitDurationMinutes: 30,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/',
    ],
    image: {
      assetKey: 'placeholder-sharavu-mahaganapathi-temple',
      altText: 'Sharavu Mahaganapathi Temple sacred courtyard and brass deepastambha',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public temple admission',
    },
    verificationStatus: 'independently-verified',
    distanceFromCityCenterKm: 1,
  },

  // ===========================================================================
  // CATEGORY 3: Churches, Cathedrals & Mosques
  // ===========================================================================

  // ── 25. St. Aloysius Chapel ────────────────────────────────────────────────
  {
    id: 'st-aloysius-chapel',
    cityId: 'mangalore',
    name: 'St. Aloysius Chapel',
    alternateNames: ['St. Aloysius College Chapel', 'Moscheni Chapel'],
    coordinates: { latitude: 12.8656, longitude: 74.8426 },
    categories: ['history', 'architecture', 'culture'],
    catalogueCategory: 'Churches, Cathedrals & Mosques',
    subcategory: 'Renaissance Chapel & Fresco Monument',
    geographicScope: 'mangaluru-city',
    regionGroup: 'central-mangaluru',
    locality: 'Lighthouse Hill',
    shortDescription:
      'Built in 1885 and world-renowned for its floor-to-ceiling frescoes and oil paintings crafted by Italian Jesuit artist Brother Antonio Moscheni.',
    historicalSignificance:
      'Erected by the Society of Jesus in 1884–1885 on Lighthouse Hill. Between 1899 and 1900, Italian Jesuit painter Brother Antonio Moscheni covered every square foot of the interior walls and barrel-vaulted ceiling with masterwork frescoes and oil-on-canvas paintings comparing to Renaissance monuments of Italy.',
    visitorHighlights: [
      'Complete interior fresco and canvas cycle by master artist Antonio Moscheni',
      'Ceiling panels depicting life scenes of St. Aloysius Gonzaga',
      'Life-sized depiction of the Apostles and biblical narratives along the nave',
      'Heritage Jesuit campus setting atop Lighthouse Hill',
    ],
    bestVisitingTime: '9:30 AM – 5:00 PM (check afternoon break timings; no flash photography).',
    visitorTips: [
      'Photography is permitted without flash; tripods and videography require prior campus permission.',
      'Audio guides and informative booklets are available at the chapel desk.',
      'Check afternoon closure timings between 1:30 PM and 3:00 PM before visiting.',
    ],
    safetyInfo: 'Quiet decorum must be maintained inside the active chapel sanctuary.',
    estimatedVisitDurationMinutes: 30,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/tourist-place/st-aloysius-chapel/',
      'https://en.wikipedia.org/wiki/St._Aloysius_Chapel,_Mangalore',
    ],
    image: {
      assetKey: 'placeholder-st-aloysius-chapel',
      altText: 'St. Aloysius Chapel interior Italian Renaissance frescoes and nave',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public entry to chapel; donations support artwork conservation',
    },
    verificationStatus: 'independently-verified',
    distanceFromCityCenterKm: 1,
  },

  // ── 26. Milagres Church ────────────────────────────────────────────────────
  {
    id: 'milagres-church',
    cityId: 'mangalore',
    name: 'Milagres Church',
    alternateNames: ['Church of Our Lady of Miracles', 'Milagres Parish'],
    coordinates: { latitude: 12.8686, longitude: 74.8447 },
    categories: ['architecture', 'religious', 'history'],
    catalogueCategory: 'Churches, Cathedrals & Mosques',
    subcategory: 'Historic Catholic Church',
    geographicScope: 'mangaluru-city',
    regionGroup: 'central-mangaluru',
    locality: 'Hampankatta',
    shortDescription:
      'Historic Catholic parish originally founded in 1680, noted for its neoclassical facade, high arched ceilings, and central city location.',
    historicalSignificance:
      'Founded in 1680 by Bishop Thomas de Castro under Portuguese patronage. After being razed during the Anglo-Mysore wars in 1784, it was rebuilt by returning Mangalorean Catholics in 1811, standing today as a grand neoclassical edifice in the urban center.',
    visitorHighlights: [
      'Stately neoclassical facade featuring Corinthian columns and ornate belfry',
      'High arched nave with white marble side altars and historic sacred relics',
      'Historic monument dedicated to Our Lady of Miracles (Milagres)',
      'Central landmark position at the heart of Hampankatta',
    ],
    bestVisitingTime: 'Morning or late afternoon.',
    visitorTips: [
      'Quiet visits are best outside of scheduled liturgical Mass hours.',
      'Easily accessible on foot from the Mangalore Central Railway Station and city center.',
    ],
    safetyInfo: 'Urban traffic on Falnir Road outside the church gates; enter via pedestrian gate.',
    estimatedVisitDurationMinutes: 30,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://en.wikipedia.org/wiki/Milagres_Church_(Mangalore)',
    ],
    image: {
      assetKey: 'placeholder-milagres-church',
      altText: 'Milagres Church neoclassical portico and spire in central Mangalore',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public entry',
    },
    verificationStatus: 'independently-verified',
    distanceFromCityCenterKm: 1,
  },

  // ── 27. Our Lady of Rosary Cathedral ───────────────────────────────────────
  {
    id: 'rosario-cathedral',
    cityId: 'mangalore',
    name: 'Rosario Cathedral',
    alternateNames: ['Our Lady of Rosary Cathedral', 'Cathedral of the Most Holy Rosary'],
    coordinates: { latitude: 12.8583, longitude: 74.8361 },
    categories: ['architecture', 'religious', 'history'],
    catalogueCategory: 'Churches, Cathedrals & Mosques',
    subcategory: 'Roman Catholic Cathedral',
    geographicScope: 'mangaluru-city',
    regionGroup: 'southern-mangaluru',
    locality: 'Hoige Bazaar / Bunder',
    shortDescription:
      "One of coastal Karnataka's oldest churches (originally established in 1568), crowned by an iconic dome inspired by St. Peter's Basilica.",
    historicalSignificance:
      'First consecrated in 1568 by Portuguese Franciscan missionaries, this is the Mother Church of the Roman Catholic Diocese of Mangalore. The present grand cathedral with its commanding Roman dome was consecrated in 1910.',
    visitorHighlights: [
      'Majestic Roman dome modeled architecturally on St. Peter’s Basilica in Rome',
      'Magnificent high altar with intricate marble inlays and cross-vaulted aisles',
      'The historic royal emblem of the King of Portugal preserved above the portico',
      'Peaceful historical courtyard overlooking Hoige Bazaar and the Netravati estuary',
    ],
    bestVisitingTime: 'Morning hours.',
    visitorTips: [
      'Best visited in the early morning for peaceful architectural contemplation.',
      'Combine with visits to the Old Port (Bunder) and Zeenath Baksh Juma Masjid nearby.',
    ],
    safetyInfo: 'Maintain silence inside the cathedral sanctuary.',
    estimatedVisitDurationMinutes: 35,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://www.mangalurusmartcity.net/tourism/',
      'https://en.wikipedia.org/wiki/Rosario_Cathedral',
    ],
    image: {
      assetKey: 'placeholder-rosario-cathedral',
      altText: 'Rosario Cathedral Roman-style facade and central dome in Bolar',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public entry',
    },
    verificationStatus: 'independently-verified',
    distanceFromCityCenterKm: 2,
  },

  // ── 28. Infant Jesus Shrine ────────────────────────────────────────────────
  {
    id: 'infant-jesus-shrine',
    cityId: 'mangalore',
    name: 'Infant Jesus Shrine',
    alternateNames: ['Infant Jesus Shrine Bikarnakatte', 'Carmelite Shrine Bikarnakatte'],
    coordinates: { latitude: 12.8833, longitude: 74.8669 },
    categories: ['religious', 'architecture'],
    catalogueCategory: 'Churches, Cathedrals & Mosques',
    subcategory: 'Pilgrimage Shrine',
    geographicScope: 'mangaluru-city',
    regionGroup: 'eastern-outskirts',
    locality: 'Bikarnakatte',
    shortDescription:
      'Popular hillside pilgrimage shrine on Carmel Hill known for its modern architectural design, serene prayer halls, and Thursday novena services.',
    historicalSignificance:
      'Established by the Discalced Carmelite fathers on Carmel Hill, this pilgrimage center has become one of southern India’s most visited Christian shrines, drawing devotees of all faiths.',
    visitorHighlights: [
      'Striking modern architectural design with a spacious amphitheater-style prayer hall',
      'Serene landscaped gardens and grottoes along Carmel Hill',
      'Famous Thursday Novena services conducted in multiple regional languages',
      'Peaceful meditation spaces fostering inter-faith prayer',
    ],
    bestVisitingTime: 'Morning or evening; Thursdays draw large devotee gatherings.',
    visitorTips: [
      'Thursday novenas draw massive crowds; visit on weekdays for quiet contemplation.',
      'Ample parking and peaceful garden seating available within the shrine campus.',
    ],
    safetyInfo: 'Expect high foot traffic on Thursdays; keep track of companions.',
    estimatedVisitDurationMinutes: 35,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/',
    ],
    image: {
      assetKey: 'placeholder-infant-jesus-shrine',
      altText: 'Infant Jesus Shrine modern sanctuary on Carmel Hill Bikarnakatte',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public admission',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 5,
  },

  // ── 29. St. Lawrence Church, Bondel ────────────────────────────────────────
  {
    id: 'st-lawrence-church-bondel',
    cityId: 'mangalore',
    name: 'St. Lawrence Church, Bondel',
    alternateNames: ['Bondel Church', 'St. Lawrence Shrine Bondel'],
    coordinates: { latitude: 12.9231, longitude: 74.8694 },
    categories: ['religious', 'architecture'],
    catalogueCategory: 'Churches, Cathedrals & Mosques',
    subcategory: 'Catholic Parish & Shrine',
    geographicScope: 'greater-mangaluru',
    regionGroup: 'northern-mangaluru',
    locality: 'Bondel',
    shortDescription:
      "A major Catholic landmark serving Mangalore's northern neighborhoods, known for its spacious sanctuary and vibrant community festivities.",
    historicalSignificance:
      'Established in 1923 on the northern outskirts of Mangaluru, dedicated to St. Lawrence the Martyr. It has grown into a major spiritual hub and pilgrim center in Dakshina Kannada.',
    visitorHighlights: [
      'Expansive contemporary church sanctuary with high ceilings and stained glass',
      'Shrine dedicated to St. Lawrence visited for blessings and intercession',
      'Renowned annual feast of St. Lawrence in August celebrated with grand pomp',
    ],
    bestVisitingTime: 'Morning or evening.',
    visitorTips: [
      'Located on the main airport road toward Bajpe; easy auto and city bus connectivity.',
      'Quiet and peaceful during mid-morning and late afternoon hours.',
    ],
    safetyInfo: 'Careful around vehicular movement at the Bondel church junction.',
    estimatedVisitDurationMinutes: 30,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/',
    ],
    image: {
      assetKey: 'placeholder-st-lawrence-church-bondel',
      altText: 'St. Lawrence Church Bondel grand sanctuary and parish grounds',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public entry',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 8,
  },

  // ── 30. Holy Cross Church, Cordel ──────────────────────────────────────────
  {
    id: 'holy-cross-church-cordel',
    cityId: 'mangalore',
    name: 'Holy Cross Church, Cordel',
    alternateNames: ['Cordel Church', 'Kulshekar Church', 'Holy Cross Church Kulshekar'],
    coordinates: { latitude: 12.8878, longitude: 74.8797 },
    categories: ['religious', 'architecture', 'history'],
    catalogueCategory: 'Churches, Cathedrals & Mosques',
    subcategory: 'Catholic Parish',
    geographicScope: 'mangaluru-city',
    regionGroup: 'eastern-outskirts',
    locality: 'Cordel (Kulshekar)',
    shortDescription:
      "Historic Catholic landmark in Mangalore's eastern quarter, renowned for its monumental church edifice and rich parish heritage.",
    historicalSignificance:
      'Founded in 1873 by French Jesuit priest Fr. Alexander Dubois (known locally as Frad Saib). Named "Cordel" (Valley of the Heart), it remains one of the largest parishes in the Diocese of Mangalore.',
    visitorHighlights: [
      'Monumental church structure with twin spires and high barrel-vaulted ceiling',
      'Tomb of Fr. Alexander Dubois (Frad Saib), revered by generations of local residents',
      'Historic grotto and tranquil prayer garden on the parish campus',
      'Spacious belfry and European-inspired masonry details',
    ],
    bestVisitingTime: 'Morning or evening.',
    visitorTips: [
      'Located along the main Kulshekar–Moodabidri road corridor.',
      'Take time to visit the peaceful prayer grotto behind the church nave.',
    ],
    safetyInfo: 'Observe respectful church conduct; silence mobile phones inside the nave.',
    estimatedVisitDurationMinutes: 30,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/',
    ],
    image: {
      assetKey: 'placeholder-holy-cross-church-cordel',
      altText: 'Holy Cross Church Cordel twin spires and historic facade in Kulshekar',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public entry',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 6,
  },

  // ── 31. Zeenath Baksh Juma Masjid ──────────────────────────────────────────
  {
    id: 'zeenath-baksh-juma-masjid',
    cityId: 'mangalore',
    name: 'Zeenath Baksh Juma Masjid',
    alternateNames: ['Bunder Juma Masjid', 'Zeenath Baksh Mosque'],
    coordinates: { latitude: 12.8597, longitude: 74.8344 },
    categories: ['religious', 'history', 'architecture'],
    catalogueCategory: 'Churches, Cathedrals & Mosques',
    subcategory: 'Historic Coastal Mosque',
    geographicScope: 'mangaluru-city',
    regionGroup: 'central-mangaluru',
    locality: 'Bunder (Old Port)',
    shortDescription:
      'Historic mosque in old Mangalore celebrated for its traditional teakwood pillars, tiered tiled roof, and intricate Islamic-coastal wood carvings.',
    historicalSignificance:
      'Originally established around 644 CE by Arab disciples of Malik Deenar, making it one of the earliest Islamic foundations in the subcontinent. Later renovated in the 18th century by Tipu Sultan, who bestowed the name "Zeenath Baksh" (The Adorned). It uniquely features coastal Tuluva wooden architectural styling rather than domes.',
    visitorHighlights: [
      'Rare indigenous coastal architecture with tiered gabled roofs and teakwood pillars',
      'Over 16 massive solid teak pillars adorned with intricate geometric and floral carvings',
      'Ancient wooden ceiling panels showcasing Tuluva craftsmanship adapted to Islamic motifs',
      'Heart of the historic Bunder maritime trading district',
    ],
    bestVisitingTime: 'Outside main prayer hours; modest attire required.',
    visitorTips: [
      'Visitors must wear modest attire with arms and legs fully covered; women should cover head.',
      'Remove footwear at the entrance; avoid visiting during congregation prayer times (Salah).',
      'Non-Muslim visitors should seek permission from the mosque trust office before entry.',
    ],
    safetyInfo: 'Quiet decorum required. Entry may be restricted during Friday afternoon Juma prayers.',
    estimatedVisitDurationMinutes: 30,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://www.mangalurusmartcity.net/tourism/',
      'https://en.wikipedia.org/wiki/Zeenath_Baksh_Juma_Masjid',
    ],
    image: {
      assetKey: 'placeholder-zeenath-baksh-juma-masjid',
      altText: 'Zeenath Baksh Juma Masjid traditional coastal teakwood architecture in Bunder',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public entry outside congregation prayer timings',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 2,
  },

  // ── 32. Ullal Syed Madani Dargah ───────────────────────────────────────────
  {
    id: 'ullal-syed-madani-dargah',
    cityId: 'mangalore',
    name: 'Ullal Syed Madani Dargah',
    alternateNames: ['Ullal Dargah', 'Seyyid Madani Mosque', 'Ullal Juma Masjid'],
    coordinates: { latitude: 12.8058, longitude: 74.8511 },
    categories: ['religious', 'history', 'culture'],
    catalogueCategory: 'Churches, Cathedrals & Mosques',
    subcategory: 'Sufi Shrine & Mosque Complex',
    geographicScope: 'greater-mangaluru',
    regionGroup: 'southern-mangaluru',
    locality: 'Ullal',
    shortDescription:
      'Renowned Sufi shrine and historic mosque complex south of the Netravati River, attracting pilgrims from across southern India.',
    historicalSignificance:
      'Dedicated to Sufi saint Seyyid Muhammad Madani who arrived from Medina around the 16th century to preach peace, compassion, and communal amity in the port of Ullal. The shrine is famous for its quinquennial Uroos festival.',
    visitorHighlights: [
      'Revered marble tomb of saint Seyyid Muhammad Madani',
      'Soaring minarets and expansive white mosque complex in coastal Ullal',
      'Grand Uroos festival celebrated every five years uniting all coastal communities',
      'Serene spiritual atmosphere close to Ullal Beach',
    ],
    bestVisitingTime: 'Morning or evening; modest attire required.',
    visitorTips: [
      'Dress modestly with shoulders and knees covered; head covering is customary.',
      'Remove footwear at the outer courtyard marble boundary.',
      'Easily combined with an evening visit to Ullal Beach or Someshwara.',
    ],
    safetyInfo: 'Busy crowds during Thursday evenings and Uroos festive periods.',
    estimatedVisitDurationMinutes: 35,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/tourist-place/ullal-dargah/',
      'https://en.wikipedia.org/wiki/Sayyid_Madani_Mosque',
    ],
    image: {
      assetKey: 'placeholder-ullal-syed-madani-dargah',
      altText: 'Ullal Syed Madani Dargah white domes and minarets in coastal Ullal',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public entry; voluntary donations for community charity',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 11,
  },

  // ===========================================================================
  // CATEGORY 4: Heritage Landmarks, Museums & Cultural Quarters
  // ===========================================================================

  // ── 33. Sultan Battery ─────────────────────────────────────────────────────
  {
    id: 'sultan-battery',
    cityId: 'mangalore',
    name: 'Sultan Battery',
    alternateNames: ["Tipu's Battery", 'Boloor Watchtower'],
    coordinates: { latitude: 12.9060, longitude: 74.8074 },
    categories: ['history', 'coastal'],
    catalogueCategory: 'Heritage Landmarks, Museums & Cultural Quarters',
    subcategory: 'Historic Watchtower & Fortification',
    geographicScope: 'mangaluru-city',
    regionGroup: 'northern-mangaluru',
    locality: 'Boloor',
    shortDescription:
      'Black-stone watchtower constructed by Tipu Sultan in 1784 to guard the Gurupura River estuary; doubles as the ferry boarding point for Tannirbhavi Beach.',
    historicalSignificance:
      'Constructed in 1784 by Tipu Sultan from black laterite stone to prevent British warships from entering the Gurupura River estuary. Although appearing like a miniature fort, it functioned primarily as a fortified naval gun battery mounted with heavy cannons.',
    visitorHighlights: [
      'Historic 18th-century black laterite stone watchtower and gun mounts',
      'Panoramic views across the Gurupura River toward the Tannirbhavi sandbar',
      'Active ferry boarding jetty connecting passengers to Tannirbhavi Beach',
      'Sunset vantage point over the calm backwaters',
    ],
    bestVisitingTime: '4:30 PM – 6:15 PM for river views and sunset.',
    visitorTips: [
      'Climb the inner stone steps to reach the upper circular viewing platform.',
      'Take the passenger ferry across the river directly to Tannirbhavi Beach from here.',
      'Evenings bring cooling river breezes and scenic sunset light.',
    ],
    safetyInfo: 'Low stone parapet on the upper gun platform; supervise young children closely.',
    estimatedVisitDurationMinutes: 20,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/tourist-place/sultan-battery/',
      'https://en.wikipedia.org/wiki/Sultan_Battery,_Mangalore',
    ],
    image: {
      assetKey: 'placeholder-sultan-battery',
      altText: 'Sultan Battery black-stone watchtower overlooking Gurupura river',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public monument access',
    },
    verificationStatus: 'independently-verified',
    distanceFromCityCenterKm: 6,
  },

  // ── 34. Srimanthi Bai Memorial Govt. Museum ────────────────────────────────
  {
    id: 'bejai-museum',
    cityId: 'mangalore',
    name: 'Bejai Government Museum',
    alternateNames: ['Srimanthi Bai Memorial Govt. Museum', 'Srimanthi Bai Memorial Museum', 'Government Museum Bejai'],
    coordinates: { latitude: 12.8824, longitude: 74.8465 },
    categories: ['history', 'culture'],
    catalogueCategory: 'Heritage Landmarks, Museums & Cultural Quarters',
    subcategory: 'Archaeology & Heritage Museum',
    geographicScope: 'mangaluru-city',
    regionGroup: 'central-mangaluru',
    locality: 'Bejai',
    shortDescription:
      'Regional archaeology and heritage museum housed in a hilltop bungalow, exhibiting ancient sculptures, inscriptions, coins, manuscripts, weaponry, and woodwork.',
    historicalSignificance:
      'Established in 1960 through the donation of a heritage mansion built in the architectural shape of a ship by Col. V.R. Mirajkar. Administered by the Directorate of Archaeology and Museums, Karnataka, it holds ancient artifacts spanning prehistoric to British eras.',
    visitorHighlights: [
      'Ship-shaped heritage hilltop colonial mansion architecture',
      'Extensive numismatic collection of ancient Roman, Hoysala, and Vijayanagara coins',
      'Stone and bronze sculptures of Jain, Buddhist, and Hindu pantheons',
      'Ancient palm-leaf manuscripts, historic weaponry, and traditional Tuluva woodwork',
    ],
    bestVisitingTime: '10:00 AM – 5:00 PM (closed Mondays and public holidays).',
    visitorTips: [
      'Closed every Monday, 2nd Saturday, and government holidays.',
      'Purchase entry tickets at the front gatehouse counter.',
      'Combine with a walk to nearby Kadri Park or Kadri Temple.',
    ],
    safetyInfo: 'Do not touch delicate historical sculptures or glass vitrines.',
    estimatedVisitDurationMinutes: 45,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/',
    ],
    image: {
      assetKey: 'placeholder-bejai-museum',
      altText: 'Bejai Government Museum historic ship-shaped colonial building',
      isPlaceholder: true,
    },
    admission: {
      isFree: false,
      currency: 'INR',
      amount: 20,
      notes: 'Nominal Department of Archaeology entry ticket',
    },
    verificationStatus: 'independently-verified',
    distanceFromCityCenterKm: 3,
  },

  // ── 35. Aloyseum ───────────────────────────────────────────────────────────
  {
    id: 'aloyseum-museum',
    cityId: 'mangalore',
    name: 'Aloyseum',
    alternateNames: ['St. Aloysius College Museum', 'Aloyseum Lighthouse Hill'],
    coordinates: { latitude: 12.8661, longitude: 74.8431 },
    categories: ['history', 'culture', 'architecture'],
    catalogueCategory: 'Heritage Landmarks, Museums & Cultural Quarters',
    subcategory: 'Campus & Cultural Museum',
    geographicScope: 'mangaluru-city',
    regionGroup: 'central-mangaluru',
    locality: 'Lighthouse Hill',
    shortDescription:
      'Campus museum adjacent to St. Aloysius Chapel displaying Mangalorean cultural artifacts, vintage automobiles, numismatics, and natural history specimens.',
    historicalSignificance:
      'Inaugurated in 1913 by Italian Jesuit fathers who collected scientific, historical, and ethnological specimens from across Coastal Karnataka and Europe, curating over a century of academic and regional history.',
    visitorHighlights: [
      'Rare 1930s vintage automobiles and historical machinery',
      'Mangalorean cultural and household artifacts from 19th-century coastal life',
      'Extensive numismatics section and Roman coin collections',
      'Natural history zoological and mineral specimens preserved by Jesuit naturalists',
    ],
    bestVisitingTime: '9:30 AM – 5:00 PM (closed Sundays).',
    visitorTips: [
      'Located directly across from St. Aloysius Chapel on the same campus.',
      'Pair together with your St. Aloysius Chapel visit for a comprehensive 1-hour stop.',
      'Closed on Sundays and major academic holidays.',
    ],
    safetyInfo: 'Supervise children around vintage vehicle displays.',
    estimatedVisitDurationMinutes: 40,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/',
    ],
    image: {
      assetKey: 'placeholder-aloyseum-museum',
      altText: 'Aloyseum campus museum showcasing regional heritage artifacts on Lighthouse Hill',
      isPlaceholder: true,
    },
    admission: {
      isFree: false,
      currency: 'INR',
      amount: 10,
      notes: 'Nominal campus museum entry ticket; verify at reception',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 1,
  },

  // ── 36. Pandava Caves ──────────────────────────────────────────────────────
  {
    id: 'pandava-caves',
    cityId: 'mangalore',
    name: 'Pandava Caves',
    alternateNames: ['Kadri Pandava Caves', 'Kadri Caves'],
    coordinates: { latitude: 12.8894, longitude: 74.8533 },
    categories: ['history', 'nature'],
    catalogueCategory: 'Heritage Landmarks, Museums & Cultural Quarters',
    subcategory: 'Rock-Cut Laterite Chambers',
    geographicScope: 'mangaluru-city',
    regionGroup: 'central-mangaluru',
    locality: 'Kadri (Near Kadri Park)',
    shortDescription:
      "Ancient rock-cut laterite chambers nestled at the base of Kadri Hill, linked in local folklore to the Pandavas' exile during the Mahabharata.",
    historicalSignificance:
      'Dating to the early medieval or Buddhist/Natha yogic ascetic era, these rock-cut laterite chambers were historically used by meditating ascetics and are interwoven with regional folklore regarding the Pandavas’ exile.',
    visitorHighlights: [
      'Ancient hand-hewn laterite rock-cut chambers and cave cells',
      'Quiet wooded surroundings tucked away on the slopes of Kadri Hill',
      'Rich folklore connections to epic Mahabharata legends',
      'Adjacent to the landscaped grounds of Kadri Hill Park',
    ],
    bestVisitingTime: 'Morning or late afternoon, paired with Kadri Park.',
    visitorTips: [
      'Wear walking shoes suitable for laterite stone terrain.',
      'Combine on the same outing with Kadri Park and Kadri Manjunatha Temple.',
    ],
    safetyInfo: 'Cave interiors have low ceilings and uneven natural rock floors; watch your head and footing.',
    estimatedVisitDurationMinutes: 25,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/',
    ],
    image: {
      assetKey: 'placeholder-pandava-caves',
      altText: 'Pandava Caves rock-cut laterite chambers on Kadri Hill',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public monument access',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 4,
  },

  // ── 37. Central Market & Old Port (Bunder) ─────────────────────────────────
  {
    id: 'central-market-old-port-bunder',
    cityId: 'mangalore',
    name: 'Central Market & Old Port (Bunder)',
    alternateNames: ['Mangalore Bunder', 'Old Port Bunder', 'Central Market Hampankatta'],
    coordinates: { latitude: 12.8622, longitude: 74.8367 },
    categories: ['culture', 'history', 'food'],
    catalogueCategory: 'Heritage Landmarks, Museums & Cultural Quarters',
    subcategory: 'Historic Port & Commercial Quarter',
    geographicScope: 'mangaluru-city',
    regionGroup: 'central-mangaluru',
    locality: 'Hampankatta / Bunder',
    shortDescription:
      "Bustling historic commercial quarter showcasing Mangalore's spice, cashew, coffee, and traditional wooden dhow/boat-building trade.",
    historicalSignificance:
      'The bustling historical nerve center of Mangalore’s maritime spice trade for over a thousand years, where Arab merchants, Portuguese traders, and local seafaring merchants exchanged spices, timber, copra, and cashews.',
    visitorHighlights: [
      'Traditional wooden dhows and mechanized cargo boats docked along the Gurupura wharf',
      'Aromatic wholesale spice and cashew warehouses in old Bunder trade lanes',
      'Historic tile, timber, and grain merchant establishments with antique facades',
      'Lively market energy capturing authentic coastal commercial daily life',
    ],
    bestVisitingTime: 'Morning (8:00 AM – 11:30 AM) for peak market activity.',
    visitorTips: [
      'Best explored on foot through the historic lanes of Bunder and Market Road.',
      'Shop for authentic export-grade whole cashews and Mangalorean spices here.',
      'Watch your step along working docks with moving carts and fish/produce crates.',
    ],
    safetyInfo: 'Active commercial port area with heavy hand-cart and truck traffic; stay alert while walking.',
    estimatedVisitDurationMinutes: 45,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://www.mangalurusmartcity.net/tourism/',
    ],
    image: {
      assetKey: 'placeholder-central-market-old-port-bunder',
      altText: 'Central Market and Old Port Bunder historic wooden boats and spice warehouses',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public market access',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 2,
  },

  // ===========================================================================
  // CATEGORY 5: Parks, Nature Reserves, Dams & Viewpoints
  // ===========================================================================

  // ── 38. Pilikula Nisargadhama ──────────────────────────────────────────────
  {
    id: 'pilikula-nisargadhama',
    cityId: 'mangalore',
    name: 'Pilikula Nisargadhama',
    alternateNames: ['Pilikula Eco Park', 'Pilikula Heritage Village'],
    coordinates: { latitude: 12.9286, longitude: 74.9015 },
    categories: ['nature', 'culture'],
    catalogueCategory: 'Parks, Nature Reserves, Dams & Viewpoints',
    subcategory: 'Integrated Eco-Tourism & Cultural Reserve',
    geographicScope: 'greater-mangaluru',
    regionGroup: 'eastern-outskirts',
    locality: 'Vamanjoor (~10 km East)',
    shortDescription:
      '370-acre integrated eco-education and tourism hub featuring Pilikula Biological Park (zoo), Swami Vivekananda 3D Planetarium, Regional Science Centre, Guthu Mane Heritage Village, 35-hectare Arboretum, Lake Garden boating, and Manasa Water Park.',
    historicalSignificance:
      'Named from the Tulu words "Pili-kula" meaning "Pond of Tigers", referring to the wild tigers that once drank from the natural lake. Developed as a flagship eco-education and heritage conservation complex preserving Tuluva architectural traditions, indigenous Western Ghats flora, and regional biodiversity.',
    visitorHighlights: [
      'Guthu Mane: authentic life-sized aristocratic Tuluva manor house and artisan village',
      'Pilikula Biological Park: sprawling safari-style zoo preserving native Western Ghats wildlife',
      'Swami Vivekananda 3D Planetarium & Regional Science Centre',
      'Pilikula Lake Garden offering pedal boating amidst peaceful surroundings',
      '35-hectare Botanical Garden & Arboretum with rare Western Ghats medicinal plants',
    ],
    bestVisitingTime: 'Full half-day (9:30 AM – 5:00 PM; closed Mondays).',
    visitorTips: [
      'Closed every Monday throughout the year.',
      'Allow at least 3 to 4 hours to explore the Zoo, Heritage Village, and Planetarium.',
      'Battery-operated buggies are available for seniors inside the expansive zoo grounds.',
      'Combined tickets can be purchased at the main entrance gates.',
    ],
    safetyInfo: 'Zoo enclosures are expansive; stay on designated paved visitor pathways and hydrate frequently.',
    estimatedVisitDurationMinutes: 120,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/tourist-place/pilikula-nisargadhama/',
      'https://en.wikipedia.org/wiki/Pilikula_Nisargadhama',
    ],
    image: {
      assetKey: 'placeholder-pilikula-nisargadhama',
      altText: 'Pilikula Heritage Village traditional thatched wooden huts and artisan compound',
      isPlaceholder: true,
    },
    admission: {
      isFree: false,
      currency: 'INR',
      amount: 100,
      notes: 'Entry tickets for biological park and heritage village sections; package tickets available',
    },
    verificationStatus: 'independently-verified',
    distanceFromCityCenterKm: 10,
  },

  // ── 39. Tannirbhavi Tree Park ──────────────────────────────────────────────
  {
    id: 'tannirbhavi-tree-park',
    cityId: 'mangalore',
    name: 'Tannirbhavi Tree Park',
    alternateNames: ['Tree Park Tannirbhavi', 'Tannirbhavi Botanical Park'],
    coordinates: { latitude: 12.9167, longitude: 74.8028 },
    categories: ['nature', 'coastal'],
    catalogueCategory: 'Parks, Nature Reserves, Dams & Viewpoints',
    subcategory: 'Coastal Botanical Park',
    geographicScope: 'greater-mangaluru',
    regionGroup: 'northern-mangaluru',
    locality: 'Tannirbhavi',
    shortDescription:
      'Shaded coastal botanical park beside Tannirbhavi Beach showcasing native Western Ghats tree species, herbal gardens, wooden sculptures, and walking trails.',
    historicalSignificance:
      'Developed by the Karnataka Forest Department along the coastal sand spit to conserve native littoral flora and raise public awareness of Western Ghats botanical wealth.',
    visitorHighlights: [
      'Expansive collection of indigenous Western Ghats and coastal timber tree species',
      'Artfully carved wooden sculptures crafted from fallen tree trunks',
      'Shaded herbal medicine gardens and quiet walking trails under tree canopies',
      'Direct walking trail connection to the sands of Tannirbhavi Beach',
    ],
    bestVisitingTime: '3:30 PM – 6:00 PM prior to beach sunset.',
    visitorTips: [
      'Ideal relaxing stop right before walking onto Tannirbhavi Beach for sunset.',
      'Great for families with children who can enjoy the wooden playground areas.',
      'Nominal gate entry fee collected by the forest department.',
    ],
    safetyInfo: 'Stay on designated trails; coastal undergrowth may have insects; use mosquito repellent.',
    estimatedVisitDurationMinutes: 45,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/',
    ],
    image: {
      assetKey: 'placeholder-tannirbhavi-tree-park',
      altText: 'Tannirbhavi Tree Park shaded green trails and wooden sculptures',
      isPlaceholder: true,
    },
    admission: {
      isFree: false,
      currency: 'INR',
      amount: 20,
      notes: 'Nominal Karnataka Forest Department entry fee',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 9,
  },

  // ── 40. Kadri Hill Park ────────────────────────────────────────────────────
  {
    id: 'kadri-park',
    cityId: 'mangalore',
    name: 'Kadri Park',
    alternateNames: ['Kadri Hill Park', 'Kadri Urban Park'],
    coordinates: { latitude: 12.8893, longitude: 74.8517 },
    categories: ['nature'],
    catalogueCategory: 'Parks, Nature Reserves, Dams & Viewpoints',
    subcategory: 'Civic Urban Park',
    geographicScope: 'mangaluru-city',
    regionGroup: 'central-mangaluru',
    locality: 'Kadri Hills',
    shortDescription:
      "Mangalore's premier urban green space offering landscaped gardens, toy train rides, musical fountains, and a verdant retreat next to Kadri Hill.",
    historicalSignificance:
      'The largest and oldest designated civic garden in Mangalore, maintained by the Department of Horticulture as a beloved green lung for the coastal city.',
    visitorHighlights: [
      'Lush landscaped flower beds, palm avenues, and extensive walking paths',
      'Musical water fountain shows in the evening',
      'Children’s mini toy train circuit and open-air play areas',
      'Hosts the vibrant annual Mangalore Flower Show in January/February',
    ],
    bestVisitingTime: '4:30 PM – 7:30 PM.',
    visitorTips: [
      'Musical fountain shows operate during weekend evenings; check timings at the gate.',
      'Popular with local morning and evening walkers; peaceful for early strollers.',
      'Easily paired with Pandava Caves and Kadri Temple located right nearby.',
    ],
    safetyInfo: 'Paved paths are safe and well-lit during evening operating hours.',
    estimatedVisitDurationMinutes: 40,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://www.mangalurusmartcity.net/tourism/',
    ],
    image: {
      assetKey: 'placeholder-kadri-park',
      altText: 'Kadri Park verdant landscaped lawns, palm trees, and pathways',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public park entry; nominal charges for toy train or special flower shows',
    },
    verificationStatus: 'independently-verified',
    distanceFromCityCenterKm: 4,
  },

  // ── 41. Tagore Park ────────────────────────────────────────────────────────
  {
    id: 'tagore-park',
    cityId: 'mangalore',
    name: 'Tagore Park',
    alternateNames: ['Lighthouse Hill Park', 'Tagore Park Lighthouse Hill'],
    coordinates: { latitude: 12.8672, longitude: 74.8436 },
    categories: ['nature', 'history'],
    catalogueCategory: 'Parks, Nature Reserves, Dams & Viewpoints',
    subcategory: 'Hilltop Park & Viewpoint',
    geographicScope: 'mangaluru-city',
    regionGroup: 'central-mangaluru',
    locality: 'Lighthouse Hill',
    shortDescription:
      'Hilltop urban park providing city vistas and housing a historic 18th-century watchtower lighthouse built by Haider Ali.',
    historicalSignificance:
      'Perched atop Lighthouse Hill, this park contains the historic 18th-century stone watchtower erected by Haider Ali in 1768, later adapted as Mangalore’s earliest naval guiding light during British administration.',
    visitorHighlights: [
      'Historical stone lighthouse tower structure on the hilltop summit',
      'Elevated panoramic views over central Mangalore and out toward the Arabian Sea',
      'Shaded benches under ancient banyan and mahogany canopy trees',
      'Quiet green oasis adjacent to St. Aloysius campus',
    ],
    bestVisitingTime: '4:30 PM – 7:30 PM.',
    visitorTips: [
      'Located steps away from St. Aloysius Chapel; perfect for a rest after visiting the chapel.',
      'Late afternoons offer pleasant breezes and lovely golden-hour skyline perspectives.',
    ],
    safetyInfo: 'Historical watchtower interior is gated; admire from the manicured perimeter.',
    estimatedVisitDurationMinutes: 30,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://www.mangalurusmartcity.net/tourism/',
    ],
    image: {
      assetKey: 'placeholder-tagore-park',
      altText: 'Tagore Park hilltop garden and historic lighthouse structure on Lighthouse Hill',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public park entry',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 1,
  },

  // ── 42. Adyar Falls ────────────────────────────────────────────────────────
  {
    id: 'adyar-falls',
    cityId: 'mangalore',
    name: 'Adyar Falls',
    alternateNames: ['Adyar Waterfalls', 'Valachil Falls'],
    coordinates: { latitude: 12.8678, longitude: 74.9250 },
    categories: ['nature'],
    catalogueCategory: 'Parks, Nature Reserves, Dams & Viewpoints',
    subcategory: 'Seasonal Waterfall',
    geographicScope: 'greater-mangaluru',
    regionGroup: 'eastern-outskirts',
    locality: 'Adyar (Eastern Outskirts)',
    shortDescription:
      'Scenic seasonal waterfall cascading through verdant laterite rocky terrain facing the winding Netravati River valley.',
    historicalSignificance:
      'A natural hill stream cascade flowing off the laterite plateaus of Valachil and Adyar into the Netravati River basin during and after monsoon seasons.',
    visitorHighlights: [
      'Natural freshwater cascade tumbling down laterite rock shelves',
      'Lush green countryside setting just outside Mangaluru city boundaries',
      'Refreshing natural pool beneath the lower cascade during active flow',
    ],
    bestVisitingTime: 'Monsoon and post-monsoon (July – December) for waterfall flow.',
    visitorTips: [
      'Check local flow conditions before visiting; falls typically run dry from January to May.',
      'Wear footwear with excellent traction; wet rocks and muddy trails can be slippery.',
    ],
    safetyInfo: 'Do not attempt to climb slippery wet rock ledges above the cascade.',
    estimatedVisitDurationMinutes: 45,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/',
    ],
    image: {
      assetKey: 'placeholder-adyar-falls',
      altText: 'Adyar Falls seasonal monsoon waterfall cascading down lush green rocks',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free natural site access',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 11,
  },

  // ── 43. Adyar View Point ───────────────────────────────────────────────────
  {
    id: 'adyar-view-point',
    cityId: 'mangalore',
    name: 'Adyar View Point',
    alternateNames: ['Adyar Hilltop Viewpoint', 'Netravati Valley Viewpoint Adyar'],
    coordinates: { latitude: 12.8644, longitude: 74.9208 },
    categories: ['nature'],
    catalogueCategory: 'Parks, Nature Reserves, Dams & Viewpoints',
    subcategory: 'Valley Viewpoint',
    geographicScope: 'greater-mangaluru',
    regionGroup: 'eastern-outskirts',
    locality: 'Adyar (Eastern Outskirts)',
    shortDescription:
      'Elevated riverside overlook facing the winding Netravati River valley and surrounding lush paddy fields.',
    historicalSignificance:
      'Promontory overlooking the ancient river valley corridor through which agricultural produce traveled from the Western Ghats to the coastal port.',
    visitorHighlights: [
      'Sweeping panoramic vista overlooking the broad Netravati River loop',
      'Lush emerald paddy fields and coconut palm orchards stretching to the riverbank',
      'Unbroken views of trains and traffic crossing the distant valley bridges',
      'Peaceful sunset observation point away from urban noise',
    ],
    bestVisitingTime: 'Late afternoon and sunset; especially lush during post-monsoon months.',
    visitorTips: [
      'Accessible via the Adyar hill road climbing up from the Mangalore–Bangalore highway.',
      'Great photographic vantage point for capturing the river winding through the countryside.',
    ],
    safetyInfo: 'Unfenced natural hillside edges; watch children and maintain safe distance from drops.',
    estimatedVisitDurationMinutes: 30,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/',
    ],
    image: {
      assetKey: 'placeholder-adyar-view-point',
      altText: 'Adyar View Point panoramic vista over Netravati river valley and paddy fields',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public viewpoint',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 10,
  },

  // ── 44. Moodushedde / Adyapady Dam ─────────────────────────────────────────
  {
    id: 'adyapady-dam',
    cityId: 'mangalore',
    name: 'Moodushedde / Adyapady Dam',
    alternateNames: ['Adyapady Dam', 'Malavoor Check Dam', 'Gurupura River Dam'],
    coordinates: { latitude: 12.9550, longitude: 74.8872 },
    categories: ['nature'],
    catalogueCategory: 'Parks, Nature Reserves, Dams & Viewpoints',
    subcategory: 'Check-Dam & Riverfront',
    geographicScope: 'greater-mangaluru',
    regionGroup: 'eastern-outskirts',
    locality: 'Adyapady (Gurupura River)',
    shortDescription:
      'Scenic check-dam across the Gurupura River surrounded by palm groves, popular for evening breezes, sunset reflections, and birdwatching.',
    historicalSignificance:
      'Vented check-dam constructed across the Phalguni (Gurupura) River to supply drinking water to Mangaluru and prevent saltwater intrusion into upstream agricultural wetlands.',
    visitorHighlights: [
      'Wide water sheet created by the check-dam reflecting surrounding coconut groves',
      'Panoramic sunset views across the Gurupura riverbed and distant hills',
      'Peaceful river breeze and freshwater birdwatching (egrets, kingfishers, cormorants)',
      'Scenic rural riverside road perfect for evening drives',
    ],
    bestVisitingTime: '4:30 PM – 6:30 PM.',
    visitorTips: [
      'Located near Mangalore International Airport approach road via Moodushedde / Adyapady.',
      'The walkway along the barrage offers beautiful views during dusk.',
    ],
    safetyInfo: 'Do not attempt to walk on the dam spillway or enter turbulent water near the gates.',
    estimatedVisitDurationMinutes: 35,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/',
    ],
    image: {
      assetKey: 'placeholder-adyapady-dam',
      altText: 'Adyapady Dam check-dam barrage on the Gurupura river with sunset reflections',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public access',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 12,
  },

  // ── 45. Saripalla Viewpoint ────────────────────────────────────────────────
  {
    id: 'saripalla-viewpoint',
    cityId: 'mangalore',
    name: 'Saripalla Viewpoint',
    alternateNames: ['Saripalla Hilltop', 'Saripalla Valley View'],
    coordinates: { latitude: 12.9150, longitude: 74.9125 },
    categories: ['nature'],
    catalogueCategory: 'Parks, Nature Reserves, Dams & Viewpoints',
    subcategory: 'Valley Viewpoint',
    geographicScope: 'greater-mangaluru',
    regionGroup: 'eastern-outskirts',
    locality: 'Vamanjoor',
    shortDescription:
      'Offbeat local nature spot offering lush valley overlooks and peaceful natural scenery near Vamanjoor.',
    historicalSignificance:
      'A quiet elevated hilltop ridge on the eastern outskirts of Mangaluru showcasing the rolling rural topography where the coastal plain transitions toward the Western Ghats foothills.',
    visitorHighlights: [
      'Tranquil, uncrowded hillside panoramic outlook over green valleys',
      'Sweeping views of undulating coconut groves and forested hills',
      'Refreshing cool evening breezes and scenic twilight colors',
    ],
    bestVisitingTime: 'Late afternoon; monsoon and post-monsoon for lush greenery.',
    visitorTips: [
      'Located near Vamanjoor; can be combined easily with a trip to Pilikula or Kudupu Temple.',
      'Narrow approach lanes; drive mindfully and respect neighborhood surroundings.',
    ],
    safetyInfo: 'Natural roadside edge; take care on unpaved gravel shoulders.',
    estimatedVisitDurationMinutes: 30,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/',
    ],
    image: {
      assetKey: 'placeholder-saripalla-viewpoint',
      altText: 'Saripalla Viewpoint scenic green valley overlook near Vamanjoor',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public viewpoint',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 10,
  },

  // ── 46. Arbi Falls ─────────────────────────────────────────────────────────
  {
    id: 'arbi-falls',
    cityId: 'mangalore',
    name: 'Arbi Falls',
    alternateNames: ['Malemar Arbi Falls', 'Kavoor Arbi Falls'],
    coordinates: { latitude: 12.9281, longitude: 74.8450 },
    categories: ['nature'],
    catalogueCategory: 'Parks, Nature Reserves, Dams & Viewpoints',
    subcategory: 'Seasonal Cascade',
    geographicScope: 'greater-mangaluru',
    regionGroup: 'northern-mangaluru',
    locality: 'Kavoor',
    shortDescription:
      'Offbeat local monsoon cascade offering fresh hillside streams and picturesque seasonal water flows.',
    historicalSignificance:
      'A seasonal natural cascade formed by runoff across laterite rocky shelves in the northern hills of Mangaluru, celebrated by neighborhood residents during heavy monsoon periods.',
    visitorHighlights: [
      'Charming natural monsoon water cascade falling over multi-tiered rocks',
      'Lush green canopy and quiet rural pocket tucked within northern suburbs',
      'Cool freshwater stream sounds and refreshing natural ambiance',
    ],
    bestVisitingTime: 'Late afternoon; monsoon/post-monsoon for waterfall flow.',
    visitorTips: [
      'Best visited strictly during active monsoon months (July to October); dry in summer.',
      'Wear waterproof sandals with good grip for muddy paths.',
    ],
    safetyInfo: 'Wet rocks are extremely slippery. Avoid climbing above active water flow.',
    estimatedVisitDurationMinutes: 30,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/',
    ],
    image: {
      assetKey: 'placeholder-arbi-falls',
      altText: 'Arbi Falls monsoon waterfall cascading through lush greenery near Kavoor',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free natural site access',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 7,
  },

  // ── 47. Netravathi View Point ──────────────────────────────────────────────
  {
    id: 'netravathi-view-point',
    cityId: 'mangalore',
    name: 'Netravathi View Point',
    alternateNames: ['Netravati River Bridge Viewpoint', 'Ullal Bridge Viewpoint'],
    coordinates: { latitude: 12.8397, longitude: 74.8469 },
    categories: ['nature', 'coastal'],
    catalogueCategory: 'Parks, Nature Reserves, Dams & Viewpoints',
    subcategory: 'River & Estuary Overlook',
    geographicScope: 'mangaluru-city',
    regionGroup: 'southern-mangaluru',
    locality: 'Ullal',
    shortDescription:
      'Scenic river-bridge viewpoint offering expansive panoramas across the broad Netravati River, railway bridges, and mangrove islands.',
    historicalSignificance:
      'The lifeline river of Dakshina Kannada, the Netravati flows from the Western Ghats past Dharmasthala before reaching the sea here, historically serving as the chief waterway for coastal transport.',
    visitorHighlights: [
      'Vast panoramic views of the wide Netravati River flowing toward the Arabian Sea',
      'Historic railway and highway bridges spanning the tidal waters',
      'Lush mangrove islets providing feeding grounds for herons and egrets',
      'Dramatic sunset reflections across the wide river expanse',
    ],
    bestVisitingTime: 'Late afternoon and golden hour before dusk.',
    visitorTips: [
      'View from the pedestrian walkways along the Netravati bridge approaches.',
      'Watch passenger and freight trains cross the historic rail bridge across the water.',
    ],
    safetyInfo: 'Stay safely inside pedestrian walkways along the bridge; keep away from highway motor lanes.',
    estimatedVisitDurationMinutes: 20,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://www.mangalurusmartcity.net/tourism/',
    ],
    image: {
      assetKey: 'placeholder-netravathi-view-point',
      altText: 'Netravathi View Point sunset panorama across the wide Netravati River estuary',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public viewpoint',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 5,
  },

  // ── 48. Swami Vivekananda Planetarium (Preserved Landmark) ─────────────────
  {
    id: 'swami-vivekananda-planetarium',
    cityId: 'mangalore',
    name: 'Swami Vivekananda Planetarium',
    alternateNames: ['Pilikula 3D Planetarium', 'Swami Vivekananda 3D 8K Planetarium'],
    coordinates: { latitude: 12.9272, longitude: 74.8988 },
    categories: ['culture', 'architecture'],
    catalogueCategory: 'Parks, Nature Reserves, Dams & Viewpoints',
    subcategory: 'Digital Planetarium & Science Center',
    geographicScope: 'greater-mangaluru',
    regionGroup: 'eastern-outskirts',
    locality: 'Vamanjoor (~10 km East)',
    shortDescription:
      "India's first 3D 8K digital planetarium located at the Pilikula Regional Science Centre, delivering immersive astronomical presentations.",
    historicalSignificance:
      'Inaugurated in 2018 as India’s first 3D digital hybrid planetarium with an 18-meter tilted dome, providing cutting-edge educational visualization of celestial mechanics and space exploration.',
    visitorHighlights: [
      'Advanced 3D 8K ultra-high-definition opto-mechanical digital projection system',
      'Immersive 18-meter tilted dome theater seating 170 spectators',
      'Shows presented in English, Kannada, and regional formats',
      'Adjacent Regional Science Centre with hands-on physics and technology exhibits',
    ],
    bestVisitingTime: 'Show timings between 10:00 AM and 4:30 PM (closed Mondays).',
    visitorTips: [
      'Book show tickets early upon arrival at Pilikula as weekend shows fill rapidly.',
      'Check language show schedules (English / Kannada) at the reception counter.',
      'Closed every Monday.',
    ],
    safetyInfo: 'Strobe lights and immersive movement effects during 3D astronomical presentations.',
    estimatedVisitDurationMinutes: 60,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://www.incredibleindia.gov.in/',
    ],
    image: {
      assetKey: 'placeholder-swami-vivekananda-planetarium',
      altText: 'Swami Vivekananda 3D 8K Planetarium dome structure at Pilikula',
      isPlaceholder: true,
    },
    admission: {
      isFree: false,
      currency: 'INR',
      amount: 80,
      notes: 'Ticketed planetarium show admission; concessions for students',
    },
    verificationStatus: 'independently-verified',
    distanceFromCityCenterKm: 10,
  },

  // ===========================================================================
  // CATEGORY 6: Nearby Day-Trip Destinations (~28–55 km)
  // ===========================================================================

  // ── 49. Sammilan Shetty's Butterfly Park, Belvai ───────────────────────────
  {
    id: 'sammilan-shetty-butterfly-park',
    cityId: 'mangalore',
    name: "Sammilan Shetty's Butterfly Park, Belvai",
    alternateNames: ["Sammilan Shetty's Butterfly Park", 'Belvai Butterfly Park'],
    coordinates: { latitude: 13.1417, longitude: 74.9867 },
    categories: ['nature'],
    catalogueCategory: 'Nearby Day-Trip Destinations',
    subcategory: 'Conservation Nature Reserve',
    geographicScope: 'nearby-day-trip',
    regionGroup: 'nearby-western-ghats',
    locality: 'Belvai (~38 km Northeast)',
    shortDescription:
      'Unenclosed 7.35-acre conservation reserve at the Western Ghats foothills hosting over 140 butterfly species in a natural forest habitat.',
    historicalSignificance:
      'Founded in 2011 by conservationist Sammilan Shetty as an entirely unenclosed, open-air butterfly sanctuary that nurtures indigenous host plants and nectar sources to foster wild butterfly breeding in their natural habitat.',
    visitorHighlights: [
      'Over 140 recorded species of wild butterflies in an open, cage-free natural habitat',
      'Sightings of rare species including Malabar Banded Peacock, Southern Birdwing, and Autumn Leaf',
      'Guided educational walkthroughs on butterfly biology, metamorphosis, and conservation',
      'Tranquil tropical flora and host-plant gardens nestled at the Western Ghats foothills',
    ],
    bestVisitingTime: '8:30 AM – 12:30 PM (August – December peak); prior phone registration required.',
    visitorTips: [
      'Prior phone registration / confirmation is required before visiting.',
      'Morning hours (8:30 AM to 11:30 AM) are essential; butterfly activity peaks in early morning sunlight.',
      'Peak season is post-monsoon from August through December.',
      'Easily combined into a day trip with Moodabidri Saavira Kambada Basadi.',
    ],
    safetyInfo: 'Natural forest paths; wear comfortable walking shoes and carry water.',
    estimatedVisitDurationMinutes: 90,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/',
    ],
    image: {
      assetKey: 'placeholder-sammilan-shetty-butterfly-park',
      altText: 'Sammilan Shettys Butterfly Park lush open-air forest habitat in Belvai',
      isPlaceholder: true,
    },
    admission: {
      isFree: false,
      currency: 'INR',
      amount: 50,
      notes: 'Conservation maintenance entry fee; prior phone registration required',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 38,
  },

  // ── 50. Moodabidri – Saavira Kambada Basadi ─────────────────────────────────
  {
    id: 'moodabidri-saavira-kambada-basadi',
    cityId: 'mangalore',
    name: 'Moodabidri – Saavira Kambada Basadi',
    alternateNames: ['Saavira Kambada Basadi', 'Thousand Pillar Temple Moodabidri', 'Tribhuvana Tilaka Chudamani'],
    coordinates: { latitude: 13.0722, longitude: 74.9950 },
    categories: ['history', 'architecture', 'religious', 'culture'],
    catalogueCategory: 'Nearby Day-Trip Destinations',
    subcategory: 'Jain Monument & Heritage Basadi',
    geographicScope: 'nearby-day-trip',
    regionGroup: 'nearby-western-ghats',
    locality: 'Moodabidri (~35 km Northeast)',
    shortDescription:
      'Historic Jain heritage town famed for the 15th-century Thousand Pillar Temple, featuring 1,000 intricately carved monolithic stone pillars.',
    historicalSignificance:
      'Constructed in 1430 CE under the Vijayanagara empire and local Jain rulers (Chowtas). Known formally as Tribhuvana Tilaka Chudamani, this architectural masterpiece has 1,000 unique monolithic granite pillars where no two pillars share the same carving.',
    visitorHighlights: [
      '1,000 intricately sculpted monolithic granite pillars with no two carvings alike',
      'Magnificent 8-foot monolithic marble statue of Lord Chandranatha in the garbhagriha',
      'Massive 50-foot freestanding monolithic stone pillar (Manastambha) in the courtyard',
      'Rare depictions of dragon motifs, Giraffe reliefs, and international trade links carved in stone',
      'Heart of Moodabidri, celebrated as the "Jain Varanasi of the South"',
    ],
    bestVisitingTime: 'Morning or afternoon; easily combined with Belvai Butterfly Park.',
    visitorTips: [
      'Located 35 km northeast of Mangalore; approximately 50 minutes by road.',
      'Photography is strictly prohibited inside the inner sanctum; allowed in the pillared mandapa.',
      'Hire a knowledgeable local guide on site to explain the fascinating carving details.',
    ],
    safetyInfo: 'Remove footwear before stepping onto the stone temple plinth.',
    estimatedVisitDurationMinutes: 60,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/tourist-place/moodabidri/',
      'https://en.wikipedia.org/wiki/Saavira_Kambada_Basadi',
    ],
    image: {
      assetKey: 'placeholder-moodabidri-saavira-kambada-basadi',
      altText: 'Saavira Kambada Basadi Thousand Pillar Jain Temple monumental stone architecture',
      isPlaceholder: true,
    },
    admission: {
      isFree: true,
      currency: 'INR',
      amount: 0,
      notes: 'Free public monument access; voluntary donations for temple preservation',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 35,
  },

  // ── 51. Mulki Backwaters & Surf Clubs ──────────────────────────────────────
  {
    id: 'mulki-backwaters-surf',
    cityId: 'mangalore',
    name: 'Mulki Backwaters & Surf Clubs',
    alternateNames: ['Mulki Kayaking', 'Mantra Surf Club Mulki', 'Shambhavi River Backwaters'],
    coordinates: { latitude: 13.0850, longitude: 74.7917 },
    categories: ['coastal', 'nature'],
    catalogueCategory: 'Nearby Day-Trip Destinations',
    subcategory: 'Watersports & Kayak Backwaters',
    geographicScope: 'nearby-day-trip',
    regionGroup: 'nearby-coastal',
    locality: 'Mulki (~28 km North)',
    shortDescription:
      "Scenic coastal town where the Shambhavi River forms calm mangrove backwaters ideal for kayaking, alongside India's earliest surf schools.",
    historicalSignificance:
      'The birthplace of modern recreational surfing in India (founded with the country’s pioneer surf school Mantra in 2004), transforming Mulki into an internationally recognized hub for board water sports and mangrove eco-paddling.',
    visitorHighlights: [
      'Calm mangrove-lined waters of the Shambhavi River ideal for beginner and expert kayaking',
      "Pioneer surf schools offering professional ISA-certified coaching in India's surf capital",
      'Stand-up paddleboarding (SUP) river safaris through quiet coastal backwater channels',
      'Bioluminescent night paddling and sunrise kayak tours during winter months',
    ],
    bestVisitingTime: 'Early morning (6:30 AM – 9:30 AM) for glassy water kayaking and surf.',
    visitorTips: [
      'Book morning kayak or surf sessions at least 24 hours in advance with local surf clubs.',
      'Wear quick-dry clothing and carry a waterproof pouch for your phone.',
      'Combine with an afternoon visit to Bappanadu Temple in central Mulki.',
    ],
    safetyInfo: 'Mandatory life jackets provided for all water activities. Follow club safety briefings.',
    estimatedVisitDurationMinutes: 90,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/',
    ],
    image: {
      assetKey: 'placeholder-mulki-backwaters-surf',
      altText: 'Mulki backwaters kayaking on calm Shambhavi river mangrove channels',
      isPlaceholder: true,
    },
    admission: {
      isFree: false,
      currency: 'INR',
      amount: 500,
      notes: 'Fee depends on kayak rental / guided tour package with local surf clubs',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 28,
  },

  // ── 52. Udupi, Malpe Beach & St. Mary's Island ─────────────────────────────
  {
    id: 'udupi-malpe-st-marys-island',
    cityId: 'mangalore',
    name: "Udupi, Malpe Beach & St. Mary's Island",
    alternateNames: ['Udupi Coastal Circuit', 'Malpe Beach & St. Marys Island', 'Udupi Sri Krishna Matha Circuit'],
    coordinates: { latitude: 13.3409, longitude: 74.7421 },
    categories: ['coastal', 'nature', 'religious', 'culture'],
    catalogueCategory: 'Nearby Day-Trip Destinations',
    subcategory: 'Day-Trip Coastal Circuit',
    geographicScope: 'nearby-day-trip',
    regionGroup: 'nearby-coastal',
    locality: 'Udupi District (~50–55 km North)',
    shortDescription:
      "Major coastal excursion combining the historic Udupi Sri Krishna Matha, Malpe Beach sea-walk, and ferry rides to St. Mary's Island's hexagonal basalt rock formations.",
    historicalSignificance:
      "St. Mary’s Island features world-renowned columnar hexagonal basaltic lava rock formations created by sub-aerial volcanic activity 88 million years ago when Madagascar split from India (National Geological Monument). Udupi city is the seat of the 13th-century Sri Krishna Matha founded by philosopher-saint Madhvacharya.",
    visitorHighlights: [
      "St. Mary's Island: Geo-heritage site with striking hexagonal basalt column formations",
      'Malpe Beach: Bustling shoreline featuring Karnataka’s premier sea-walk promenade',
      'Historic 13th-century Udupi Sri Krishna Matha and sacred Kanakana Kindi window',
      'Scenic ferry boat crossing from Malpe Harbor across the Arabian Sea',
      'World-famous authentic Udupi vegetarian cuisine and culinary heritage',
    ],
    bestVisitingTime: "Full day; ferries to St. Mary's Island operate October – May.",
    visitorTips: [
      "Ferries to St. Mary's Island are suspended during monsoon season (June to September).",
      'Plan a full day: visit Sri Krishna Matha in the morning, take midday ferry to St. Mary’s, and sunset on Malpe Beach.',
      'Carry sun protection and drinking water as St. Mary’s Island is an uninhabited geological reserve.',
    ],
    safetyInfo: 'Do not climb slippery seaward basalt columns. Strictly avoid swimming off St. Mary’s Island due to treacherous hidden underwater drop-offs.',
    estimatedVisitDurationMinutes: 180,
    sources: [
      'https://dk.nic.in/en/places-of-interest/',
      'https://karnatakatourism.org/tourist-place/st-marys-island/',
      'https://en.wikipedia.org/wiki/St._Mary%27s_Islands',
      'https://en.wikipedia.org/wiki/Malpe',
    ],
    image: {
      assetKey: 'placeholder-udupi-malpe-st-marys-island',
      altText: 'St Marys Island hexagonal columnar basalt rock formations and turquoise sea',
      isPlaceholder: true,
    },
    admission: {
      isFree: false,
      currency: 'INR',
      amount: 400,
      notes: 'Free beach access; ferry ticket to St. Marys Island ticketed by Malpe Beach Development Committee',
    },
    verificationStatus: 'founder-reviewed',
    distanceFromCityCenterKm: 52,
  },
];
