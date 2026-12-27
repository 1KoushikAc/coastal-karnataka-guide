// src/screens/ChooseInterestScreen.tsx
// =============================================================================
// ChooseInterestScreen — Destination & Walking Theme Discovery Hub
// =============================================================================
// Lets travelers explore Mangalore through both thematic curated walks and
// an image-led showcase of all verified local landmarks.
// =============================================================================

import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Colors, Spacing, Typography, Radius, Shadow } from '../theme';
import { InterestItem } from '../components/InterestItem';
import { PlaceImage } from '../components/PlaceImage';
import { CategoryPill } from '../components/CategoryPill';
import { EmptyState } from '../components/EmptyState';
import { resolveImageSource } from '../utils/images';
import type { RootStackParamList } from '../navigation/types';
import type { Category, Attraction } from '@shared-types/index';
import { tours, attractions } from '@data/index';
import {
  searchAttractions,
  getDiscoveryCollections,
  getStoryAvailability,
  getRelatedAttractions,
  type DiscoveryCollectionId,
} from '../engine/discovery';

type Props = NativeStackScreenProps<RootStackParamList, 'ChooseInterest'>;

interface CategoryMeta {
  icon: string;
  label: string;
  tagline: string;
}

const ALL_CATEGORY_META: Record<Category, CategoryMeta> = {
  history: {
    icon: '🏛',
    label: 'History & Heritage',
    tagline: 'Ancient temples, coastal lookouts, and layered civilisations',
  },
  religious: {
    icon: '🪔',
    label: 'Sacred Spaces',
    tagline: 'Centuries-old temples, chapels, and quiet sanctums',
  },
  coastal: {
    icon: '⛵',
    label: 'The Coastal Shore',
    tagline: 'River mouths, Arabian Sea shores, and maritime routes',
  },
  food: {
    icon: '🍛',
    label: 'Flavours of the Coast',
    tagline: 'Traditional fish markets, ghee roasts, and local bakeries',
  },
  architecture: {
    icon: '🕌',
    label: 'Architecture & Craft',
    tagline: 'Laterite stone carvings and European Renaissance frescoes',
  },
  nature: {
    icon: '🌿',
    label: 'Nature & Groves',
    tagline: 'Sacred groves, hillside springs, and coconut shores',
  },
  culture: {
    icon: '🎭',
    label: 'Living Culture',
    tagline: 'Folk traditions, Yakshagana roots, and artisan communities',
  },
};

export function ChooseInterestScreen({ navigation }: Props): React.JSX.Element {
  // Discover categories that currently have tours
  const activeCategories = useMemo<Category[]>(() => {
    const set = new Set<Category>();
    tours.forEach((t) => set.add(t.category));
    return Array.from(set);
  }, []);

  // Compute tour count per category
  const tourCounts = useMemo<Record<Category, number>>(() => {
    const counts = {} as Record<Category, number>;
    tours.forEach((t) => {
      counts[t.category] = (counts[t.category] ?? 0) + 1;
    });
    return counts;
  }, []);

  // Upcoming categories in development
  const upcomingCategories = useMemo<Category[]>(() => {
    const all = Object.keys(ALL_CATEGORY_META) as Category[];
    return all.filter((c) => !activeCategories.includes(c));
  }, [activeCategories]);

  // Mangalore curated tour stops map
  const curatedTour = tours.find((t) => t.id === 'mangalore-heritage-walk');
  const curatedStopAttractionIds = useMemo(() => {
    return new Set(curatedTour?.stops.map((s) => s.attractionId) ?? []);
  }, [curatedTour]);

  // M12: Discovery Search & Collection State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCollection, setSelectedCollection] = useState<DiscoveryCollectionId | null>(null);
  const [audioOnly, setAudioOnly] = useState(false);

  const collections = useMemo(() => getDiscoveryCollections(), []);

  // Filtered attractions based on search and collection/audio toggles
  const searchResults = useMemo(() => {
    return searchAttractions(searchQuery, {
      collectionId: selectedCollection ?? undefined,
      hasAudioStoryOnly: audioOnly,
    });
  }, [searchQuery, selectedCollection, audioOnly]);

  const displayedAttractions = useMemo(() => {
    return searchResults.map((r) => r.attraction);
  }, [searchResults]);

  const isFiltered = Boolean(searchQuery.trim() || selectedCollection || audioOnly);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCollection(null);
    setAudioOnly(false);
  };

  const handleOpenDetail = (attr: Attraction) => {
    navigation.navigate('AttractionDetail', { attractionId: attr.id });
  };

  const handleLandmarkAction = (attr: Attraction) => {
    if (curatedStopAttractionIds.has(attr.id) && curatedTour) {
      navigation.navigate('TourPreview', { tourId: curatedTour.id });
    } else {
      navigation.navigate('TripBuilder', { destinationId: attr.cityId });
    }
  };

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.pageHeader}>
          <Text style={styles.eyebrow}>DESTINATION DISCOVERY</Text>
          <Text style={styles.heading}>Explore Mangalore</Text>
          <Text style={styles.subheading}>
            Browse curated walking themes or explore {attractions.length} verified landmarks across the coastal city.
          </Text>
        </View>

        {/* ── 1. Curated Themes ─────────────────────────────── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>CURATED WALKING THEMES</Text>
          <View style={styles.list}>
            {activeCategories.map((cat) => {
              const meta = ALL_CATEGORY_META[cat];
              return (
                <InterestItem
                  key={cat}
                  icon={meta.icon}
                  label={meta.label}
                  tagline={meta.tagline}
                  tourCount={tourCounts[cat] ?? 0}
                  onPress={() => navigation.navigate('ChooseTour', { category: cat })}
                />
              );
            })}
          </View>
        </View>

        {/* ── 2. Build Your Own Guide Callout ───────────────── */}
        <View style={styles.customGuideCard}>
          <View style={styles.customGuideIconWrap}>
            <Text style={styles.customGuideIcon}>🧭</Text>
          </View>
          <View style={styles.customGuideTextCol}>
            <Text style={styles.customGuideTitle}>Build Your Own Itinerary</Text>
            <Text style={styles.customGuideDesc}>
              Tailor a personal walking route to your schedule, admission budget, and favorite themes.
            </Text>
          </View>
          <TouchableOpacity
            style={styles.customGuideBtn}
            onPress={() => navigation.navigate('TripBuilder')}
            accessibilityRole="button"
            accessibilityLabel="Open Trip Builder to create a personalized tour"
            activeOpacity={0.8}
          >
            <Text style={styles.customGuideBtnText}>Build Tour →</Text>
          </TouchableOpacity>
        </View>

        {/* ── 3. Featured Mangalore Landmarks (Image-Led & Smart Discovery) ──── */}
        <View style={styles.section}>
          <View style={styles.landmarksHeader}>
            <Text style={styles.sectionTitle}>
              MANGALORE LANDMARKS ({isFiltered ? `${displayedAttractions.length}/${attractions.length}` : attractions.length})
            </Text>
            <Text style={styles.landmarksHint}>Verified heritage places</Text>
          </View>

          {/* Search Bar */}
          <View style={styles.searchBarContainer}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search places, beaches, temples, areas..."
              placeholderTextColor={Colors.textTertiary}
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCapitalize="none"
              autoCorrect={false}
              clearButtonMode="while-editing"
              accessibilityLabel="Search attractions"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity
                onPress={() => setSearchQuery('')}
                style={styles.clearSearchBtn}
                accessibilityRole="button"
                accessibilityLabel="Clear search input"
              >
                <Text style={styles.clearSearchText}>✕</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Curated Collections & Audio Filter Chips */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterChipsRow}
          >
            <TouchableOpacity
              style={[
                styles.filterChip,
                !selectedCollection && !audioOnly && styles.filterChipActive,
              ]}
              onPress={() => {
                setSelectedCollection(null);
                setAudioOnly(false);
              }}
              accessibilityRole="button"
              accessibilityLabel="Show all attractions"
            >
              <Text
                style={[
                  styles.filterChipText,
                  !selectedCollection && !audioOnly && styles.filterChipTextActive,
                ]}
              >
                All ({attractions.length})
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.filterChip,
                audioOnly && styles.filterChipActiveAudio,
              ]}
              onPress={() => setAudioOnly((prev) => !prev)}
              accessibilityRole="button"
              accessibilityLabel="Toggle destinations with curated stories only"
            >
              <Text
                style={[
                  styles.filterChipText,
                  audioOnly && styles.filterChipTextActiveAudio,
                ]}
              >
                📖 Curated Stories (18)
              </Text>
            </TouchableOpacity>

            {collections.map((col) => {
              const isSelected = selectedCollection === col.id;
              return (
                <TouchableOpacity
                  key={col.id}
                  style={[
                    styles.filterChip,
                    isSelected && styles.filterChipActive,
                  ]}
                  onPress={() =>
                    setSelectedCollection((prev) => (prev === col.id ? null : col.id))
                  }
                  accessibilityRole="button"
                  accessibilityLabel={`Filter by ${col.title}`}
                >
                  <Text
                    style={[
                      styles.filterChipText,
                      isSelected && styles.filterChipTextActive,
                    ]}
                  >
                    {col.icon} {col.title}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Active Filter Summary */}
          {isFiltered && (
            <View style={styles.activeFilterBanner}>
              <Text style={styles.activeFilterText}>
                Showing {displayedAttractions.length} of {attractions.length} destinations
              </Text>
              <TouchableOpacity
                onPress={handleClearFilters}
                accessibilityRole="button"
                accessibilityLabel="Clear all filters"
              >
                <Text style={styles.clearFiltersLink}>Reset filters</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Empty State or Landmarks List */}
          {displayedAttractions.length === 0 ? (
            <EmptyState
              icon="🔍"
              title="No destinations found"
              body={
                searchQuery
                  ? `No landmarks matched "${searchQuery}". Try searching for beaches, temples, historic areas, or clear your filters.`
                  : 'No destinations match the selected filters. Try broadening your criteria.'
              }
              actionLabel="Clear Filters"
              onAction={handleClearFilters}
              style={styles.emptyStateContainer}
            />
          ) : (
            <View style={styles.landmarksList}>
              {displayedAttractions.map((attr) => {
                const primaryCategory = attr.categories[0] ?? 'history';
                const isIncludedInCurated = curatedStopAttractionIds.has(attr.id);
                const storyInfo = getStoryAvailability(attr.id);
                const related = getRelatedAttractions(attr.id, 1);
                const topRelated = related.length > 0 ? related[0] : undefined;

                return (
                  <TouchableOpacity
                    key={attr.id}
                    style={styles.landmarkCard}
                    onPress={() => handleOpenDetail(attr)}
                    activeOpacity={0.86}
                    accessibilityRole="button"
                    accessibilityLabel={`Open details for ${attr.name}`}
                  >
                    {/* Visual banner */}
                    <PlaceImage
                      source={resolveImageSource(attr.image?.assetKey)}
                      category={primaryCategory}
                      label={attr.name}
                      isPlaceholder={attr.image?.isPlaceholder}
                      height={130}
                      style={styles.landmarkImage}
                    />

                    {/* Body Content */}
                    <View style={styles.landmarkBody}>
                      <View style={styles.landmarkMetaRow}>
                        <CategoryPill category={primaryCategory} />
                        <View style={styles.admissionBadge}>
                          <Text style={styles.admissionText}>
                            {attr.admission?.isFree ? 'Free Admission' : 'Admission site'}
                          </Text>
                        </View>

                        {/* Story Availability Badge (text-honest label) */}
                        <View
                          style={
                            storyInfo.hasStory
                              ? styles.audioBadge
                              : styles.editorialBadge
                          }
                        >
                          <Text
                            style={
                              storyInfo.hasStory
                                ? styles.audioBadgeText
                                : styles.editorialBadgeText
                            }
                          >
                            {storyInfo.hasStory ? '📖 Story Ready' : '📝 Overview'}
                          </Text>
                        </View>

                        <Text style={styles.durationChip}>
                          ⏱ ~{attr.estimatedVisitDurationMinutes}m
                        </Text>
                      </View>

                      <Text style={styles.landmarkName}>{attr.name}</Text>

                      {/* Locality & Subcategory */}
                      {(attr.locality || attr.subcategory) && (
                        <Text style={styles.landmarkLocality}>
                          📍 {attr.locality || 'Mangaluru'}
                          {attr.subcategory ? ` · ${attr.subcategory}` : ''}
                        </Text>
                      )}

                      <Text style={styles.landmarkDesc} numberOfLines={2}>
                        {attr.shortDescription}
                      </Text>

                      {/* Related Destination Snippet */}
                      {topRelated && (
                        <View style={styles.relatedRow}>
                          <Text style={styles.relatedLabel}>Nearby:</Text>
                          <Text style={styles.relatedText} numberOfLines={1}>
                            {topRelated.attraction.name} ({topRelated.distanceFormatted})
                          </Text>
                        </View>
                      )}

                      {/* Action footer */}
                      <View style={styles.landmarkFooterRow}>
                        <Text style={styles.landmarkActionText}>
                          Explore Details →
                        </Text>

                        <TouchableOpacity
                          style={styles.landmarkTourAction}
                          onPress={() => handleLandmarkAction(attr)}
                          accessibilityRole="button"
                          accessibilityLabel={`Explore ${attr.name} in tour`}
                        >
                          <Text style={styles.landmarkTourActionText}>
                            {isIncludedInCurated
                              ? 'Heritage Walk →'
                              : 'Build Walk →'}
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </View>

        {/* ── 4. Upcoming Themes ────────────────────────────── */}
        {upcomingCategories.length > 0 && (
          <View style={styles.sectionUpcoming}>
            <View style={styles.upcomingHeader}>
              <Text style={styles.sectionTitle}>IN THE GUIDE ARCHIVES</Text>
              <Text style={styles.upcomingHint}>Upcoming themed walks</Text>
            </View>
            <View style={styles.list}>
              {upcomingCategories.slice(0, 3).map((cat) => {
                const meta = ALL_CATEGORY_META[cat];
                return (
                  <InterestItem
                    key={cat}
                    icon={meta.icon}
                    label={meta.label}
                    tagline={meta.tagline}
                    isUpcoming
                    onPress={() => {}}
                  />
                );
              })}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  pageHeader: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  eyebrow: {
    ...Typography.overline,
    color: Colors.laterite,
    marginBottom: 4,
  },
  heading: {
    ...Typography.heading,
    fontSize: 28,
    lineHeight: 36,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  subheading: {
    ...Typography.body,
    color: Colors.textSecondary,
    lineHeight: 23,
    fontSize: 15,
  },
  section: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    ...Typography.overline,
    color: Colors.textTertiary,
    marginBottom: Spacing.sm,
    letterSpacing: 1.2,
  },
  list: {
    gap: Spacing.sm,
  },
  customGuideCard: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
    padding: Spacing.md,
    backgroundColor: Colors.surfaceCoastal,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.arabianSeaBorder,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    ...Shadow.sm,
  },
  customGuideIconWrap: {
    width: 44,
    height: 44,
    borderRadius: Radius.sm,
    backgroundColor: Colors.arabianSeaSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  customGuideIcon: {
    fontSize: 22,
  },
  customGuideTextCol: {
    flex: 1,
    gap: 2,
  },
  customGuideTitle: {
    ...Typography.subheading,
    fontSize: 15,
    fontWeight: '700',
    color: Colors.primary,
  },
  customGuideDesc: {
    ...Typography.caption,
    color: Colors.textSecondary,
    lineHeight: 17,
  },
  customGuideBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: Radius.sm,
    minHeight: 38,
    justifyContent: 'center',
  },
  customGuideBtnText: {
    ...Typography.caption,
    color: Colors.white,
    fontWeight: '700',
    fontSize: 12,
  },
  landmarksHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: Spacing.sm,
  },
  landmarksHint: {
    ...Typography.caption,
    fontSize: 11,
    color: Colors.textTertiary,
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.sm,
    marginBottom: Spacing.sm,
    height: 44,
  },
  searchIcon: {
    fontSize: 15,
    marginRight: Spacing.xs,
  },
  searchInput: {
    flex: 1,
    height: 44,
    ...Typography.bodySmall,
    color: Colors.textPrimary,
  },
  clearSearchBtn: {
    padding: Spacing.xs,
  },
  clearSearchText: {
    fontSize: 13,
    color: Colors.textTertiary,
    fontWeight: '700',
  },
  filterChipsRow: {
    gap: Spacing.xs,
    paddingBottom: Spacing.xs,
    marginBottom: Spacing.sm,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radius.full,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterChipActiveAudio: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent,
  },
  filterChipText: {
    ...Typography.caption,
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  filterChipTextActive: {
    color: Colors.white,
  },
  filterChipTextActiveAudio: {
    color: Colors.white,
  },
  activeFilterBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radius.sm,
    marginBottom: Spacing.sm,
  },
  activeFilterText: {
    ...Typography.caption,
    fontWeight: '600',
    color: Colors.primary,
  },
  clearFiltersLink: {
    ...Typography.caption,
    fontWeight: '700',
    color: Colors.secondary,
  },
  emptyStateContainer: {
    paddingVertical: Spacing.xl,
    marginVertical: Spacing.md,
  },
  landmarksList: {
    gap: Spacing.md,
  },
  landmarkCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    ...Shadow.sm,
  },
  landmarkImage: {
    borderTopLeftRadius: Radius.lg,
    borderTopRightRadius: Radius.lg,
  },
  landmarkBody: {
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  landmarkMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.xs + 2,
    marginBottom: 2,
  },
  admissionBadge: {
    backgroundColor: Colors.surfaceWarm,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: Radius.xs,
    borderWidth: 1,
    borderColor: Colors.goldenSandBorder,
  },
  admissionText: {
    ...Typography.caption,
    fontSize: 10,
    fontWeight: '600',
    color: Colors.goldenSandDark,
  },
  audioBadge: {
    backgroundColor: Colors.surfaceNature,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: Radius.xs,
    borderWidth: 1,
    borderColor: Colors.coconutGreenBorder,
  },
  audioBadgeText: {
    ...Typography.caption,
    fontSize: 10,
    fontWeight: '700',
    color: Colors.accentDark,
  },
  editorialBadge: {
    backgroundColor: Colors.surfaceMuted,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: Radius.xs,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  editorialBadgeText: {
    ...Typography.caption,
    fontSize: 10,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  durationChip: {
    ...Typography.caption,
    fontSize: 11,
    color: Colors.textTertiary,
    marginLeft: 'auto',
  },
  landmarkName: {
    ...Typography.subheading,
    fontSize: 17,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  landmarkLocality: {
    ...Typography.caption,
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textTertiary,
    marginBottom: 2,
  },
  landmarkDesc: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    lineHeight: 20,
    fontSize: 13,
  },
  relatedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceMist,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.xs,
    borderWidth: 1,
    borderColor: Colors.lavenderBorder,
    gap: 4,
    marginTop: 2,
  },
  relatedLabel: {
    ...Typography.caption,
    fontSize: 11,
    fontWeight: '700',
    color: Colors.lavenderAccent,
  },
  relatedText: {
    ...Typography.caption,
    fontSize: 11,
    color: Colors.textSecondary,
    flex: 1,
  },
  landmarkAction: {
    paddingTop: Spacing.xs,
    marginTop: 2,
  },
  landmarkFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.xs,
    marginTop: 4,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
  },
  landmarkActionText: {
    ...Typography.caption,
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary,
  },
  landmarkTourAction: {
    paddingVertical: 2,
    paddingHorizontal: 6,
  },
  landmarkTourActionText: {
    ...Typography.caption,
    fontSize: 11,
    fontWeight: '600',
    color: Colors.secondary,
  },
  sectionUpcoming: {
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.xs,
  },
  upcomingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: Spacing.sm,
  },
  upcomingHint: {
    ...Typography.caption,
    fontSize: 11,
    color: Colors.textTertiary,
  },
});
