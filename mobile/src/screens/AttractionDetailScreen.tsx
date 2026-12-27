// mobile/src/screens/AttractionDetailScreen.tsx
// =============================================================================
// AttractionDetailScreen — Complete Destination Information View (M13.1)
// =============================================================================
// Presents all verified M11 metadata for any destination, integrates curated
// Heritage Story previews (and StopStory deep-linking where tour context exists),
// clearly distinguishes founder-reviewed vs. independently verified entries, and
// connects travelers to related nearby destinations without circular loops.
// =============================================================================

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Colors, Spacing, Typography, Radius, Shadow } from '../theme';
import {
  PlaceImage,
  CategoryPill,
  SectionHeader,
  PrimaryButton,
  SecondaryButton,
  EmptyState,
} from '../components';
import { resolveImageSource } from '../utils/images';
import {
  resolveAttractionDetail,
  type AttractionDetailData,
} from '../engine/discovery/detail';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'AttractionDetail'>;

type DetailNavigationProp = Pick<
  Props['navigation'],
  'navigate' | 'goBack'
> & {
  push?: Props['navigation']['push'];
  getState?: Props['navigation']['getState'];
  canGoBack?: Props['navigation']['canGoBack'];
};

/**
 * Navigates cleanly to another destination's detail screen while preventing
 * self-navigation and unbounded circular A -> B -> A -> B back stacks.
 */
export function navigateToRelatedAttraction(
  navigation: DetailNavigationProp,
  currentAttractionId: string,
  targetAttractionId: string,
): void {
  if (!targetAttractionId || targetAttractionId === currentAttractionId) {
    return;
  }

  const routes = navigation.getState?.()?.routes;
  if (Array.isArray(routes) && routes.length >= 2) {
    const previousRoute = routes[routes.length - 2];
    if (
      previousRoute?.name === 'AttractionDetail' &&
      (previousRoute.params as { attractionId?: string } | undefined)?.attractionId ===
        targetAttractionId
    ) {
      navigation.goBack();
      return;
    }

    const alreadyVisited = routes.some(
      (r) =>
        r.name === 'AttractionDetail' &&
        (r.params as { attractionId?: string } | undefined)?.attractionId ===
          targetAttractionId,
    );
    if (alreadyVisited) {
      navigation.navigate('AttractionDetail', {
        attractionId: targetAttractionId,
      });
      return;
    }
  }

  if (typeof navigation.push === 'function') {
    navigation.push('AttractionDetail', { attractionId: targetAttractionId });
    return;
  }

  navigation.navigate('AttractionDetail', { attractionId: targetAttractionId });
}

export type ScrollViewRef = React.ComponentRef<typeof ScrollView>;

export interface AttractionDetailContentProps {
  detail: AttractionDetailData | null;
  attractionId?: string;
  navigation: DetailNavigationProp;
  storyExpanded?: boolean;
  onToggleStory?: () => void;
  scrollRef?: React.RefObject<ScrollViewRef | null>;
}

/**
 * Pure presentational view of AttractionDetailScreen so layout, conditional
 * visibility of optional fields, verification labels, story states, and
 * navigation handlers can be rendered and verified cleanly.
 */
export function AttractionDetailContent({
  detail,
  attractionId,
  navigation,
  storyExpanded = false,
  onToggleStory,
  scrollRef,
}: AttractionDetailContentProps): React.JSX.Element {
  if (!detail) {
    return (
      <SafeAreaView style={styles.root}>
        <EmptyState
          icon="🗺️"
          title="Destination Not Found"
          body={
            attractionId
              ? `We could not find destination details for "${attractionId}". It may have been moved or removed.`
              : 'No destination identifier was provided.'
          }
          actionLabel="Explore Landmarks"
          onAction={() => {
            if (navigation.canGoBack?.()) {
              navigation.goBack();
            } else {
              navigation.navigate('ChooseInterest');
            }
          }}
        />
      </SafeAreaView>
    );
  }

  const {
    attraction,
    story,
    storyParagraphs,
    storyPreview,
    tourContext,
    relatedAttractions,
    verification,
    geographicScopeLabel,
    distanceLabel,
    admissionSummary,
    admissionNotes,
    alternateNamesText,
    historicalSignificance,
    visitorHighlights,
    bestVisitingTime,
    visitorTips,
    safetyInfo,
  } = detail;

  const primaryCategory = attraction.categories[0] ?? 'history';

  const verificationStyle =
    verification.tone === 'verified'
      ? styles.verificationCardVerified
      : verification.tone === 'reviewed'
        ? styles.verificationCardReviewed
        : styles.verificationCardPending;

  const verificationBadgeStyle =
    verification.tone === 'verified'
      ? styles.verificationPillVerified
      : verification.tone === 'reviewed'
        ? styles.verificationPillReviewed
        : styles.verificationPillPending;

  const verificationTextStyle =
    verification.tone === 'verified'
      ? styles.verificationPillTextVerified
      : verification.tone === 'reviewed'
        ? styles.verificationPillTextReviewed
        : styles.verificationPillTextPending;

  const hasPracticalDetails = Boolean(
    bestVisitingTime ||
      admissionSummary ||
      distanceLabel ||
      geographicScopeLabel ||
      attraction.estimatedVisitDurationMinutes,
  );

  return (
    <SafeAreaView style={styles.root} edges={['bottom', 'left', 'right']}>
      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* ── Hero Photography / Editorial Banner ───────────────── */}
        <PlaceImage
          source={resolveImageSource(attraction.image?.assetKey)}
          category={primaryCategory}
          label={attraction.name}
          isPlaceholder={attraction.image?.isPlaceholder}
          height={240}
        />

        <View style={styles.content}>
          {/* ── Category & Subcategory Metadata ─────────────────── */}
          <View style={styles.categoryWrap}>
            {attraction.categories.map((cat) => (
              <CategoryPill key={cat} category={cat} colorAccent />
            ))}
          </View>

          {(attraction.catalogueCategory || attraction.subcategory) && (
            <View style={styles.taxonomyRow}>
              {attraction.catalogueCategory ? (
                <Text style={styles.taxonomyText}>
                  {attraction.catalogueCategory}
                </Text>
              ) : null}
              {attraction.catalogueCategory && attraction.subcategory ? (
                <Text style={styles.taxonomyDot}>·</Text>
              ) : null}
              {attraction.subcategory ? (
                <Text style={styles.taxonomySubText}>
                  {attraction.subcategory}
                </Text>
              ) : null}
            </View>
          )}

          {/* ── Title, Locality & Alternate Names ───────────────── */}
          <Text style={styles.title} accessibilityRole="header">
            {attraction.name}
          </Text>

          {attraction.locality ? (
            <Text style={styles.localityText}>📍 {attraction.locality}</Text>
          ) : null}

          {alternateNamesText ? (
            <Text style={styles.alternateNamesText}>
              Also known as: {alternateNamesText}
            </Text>
          ) : null}

          {/* ── Short Overview ──────────────────────────────────── */}
          <Text style={styles.shortDescription}>
            {attraction.shortDescription}
          </Text>

          {/* ── Verification Status Card ────────────────────────── */}
          <View
            style={[styles.verificationCard, verificationStyle]}
            accessibilityLabel={`Verification status: ${verification.label}`}
          >
            <View style={styles.verificationHeader}>
              <View style={[styles.verificationPill, verificationBadgeStyle]}>
                <Text style={[styles.verificationPillText, verificationTextStyle]}>
                  {verification.tone === 'verified'
                    ? '✓ '
                    : verification.tone === 'reviewed'
                      ? '◈ '
                      : '◔ '}
                  {verification.label}
                </Text>
              </View>
            </View>
            <Text style={styles.verificationDescription}>
              {verification.description}
            </Text>
          </View>

          {/* ── Story Integration (Text-Only Honest Presentation) ─ */}
          <View style={styles.storySectionCard}>
            <Text style={styles.storyEyebrow}>HERITAGE STORY</Text>
            {story ? (
              <>
                <Text style={styles.storyTitle}>{story.title}</Text>
                {storyExpanded ? (
                  <View style={styles.storyParagraphsWrap}>
                    {storyParagraphs.map((paragraph, idx) => (
                      <Text key={idx} style={styles.storyParagraph}>
                        {paragraph}
                      </Text>
                    ))}
                  </View>
                ) : storyPreview ? (
                  <Text style={styles.storyParagraph}>{storyPreview}</Text>
                ) : null}

                <View style={styles.storyActions}>
                  {storyParagraphs.length > 1 && onToggleStory ? (
                    <SecondaryButton
                      label={storyExpanded ? 'Show Story Preview' : 'Read Full Story Text'}
                      onPress={onToggleStory}
                      accessibilityLabel={
                        storyExpanded ? 'Collapse full story text' : 'Expand full story text'
                      }
                    />
                  ) : null}

                  {tourContext ? (
                    <PrimaryButton
                      label={`Open Stop Story (${tourContext.tourName}) →`}
                      onPress={() =>
                        navigation.navigate('StopStory', {
                          tourId: tourContext.tourId,
                          stopIndex: tourContext.stopIndex,
                        })
                      }
                      accessibilityLabel={`Open curated story view in ${tourContext.tourName}`}
                    />
                  ) : (
                    <Text style={styles.storyTourHint}>
                      This destination story is available as text above and unlocks automatically when included in a guided walking tour.
                    </Text>
                  )}
                </View>
              </>
            ) : (
              <Text style={styles.storyUnavailableText}>
                A full curated story is not yet written for this destination. Verified historical context and practical visitor information appear below.
              </Text>
            )}
          </View>

          {/* ── Historical & Cultural Significance ──────────────── */}
          {historicalSignificance ? (
            <View style={styles.sectionBlock}>
              <SectionHeader
                title="HISTORICAL & CULTURAL SIGNIFICANCE"
                spaceAbove={false}
              />
              <View style={styles.card}>
                <Text style={styles.bodyText}>{historicalSignificance}</Text>
              </View>
            </View>
          ) : null}

          {/* ── Visitor Highlights ──────────────────────────────── */}
          {visitorHighlights.length > 0 ? (
            <View style={styles.sectionBlock}>
              <SectionHeader title="VISITOR HIGHLIGHTS" spaceAbove={false} />
              <View style={styles.card}>
                {visitorHighlights.map((item, idx) => (
                  <View key={idx} style={styles.bulletRow}>
                    <Text style={styles.bulletMark}>•</Text>
                    <Text style={styles.bulletText}>{item}</Text>
                  </View>
                ))}
              </View>
            </View>
          ) : null}

          {/* ── Practical Visiting Details ──────────────────────── */}
          {hasPracticalDetails ? (
            <View style={styles.sectionBlock}>
              <SectionHeader title="VISITING INFORMATION" spaceAbove={false} />
              <View style={styles.factsCard}>
                {bestVisitingTime ? (
                  <View style={styles.factRow}>
                    <Text style={styles.factLabel}>Best Time to Visit</Text>
                    <Text style={styles.factValue}>{bestVisitingTime}</Text>
                  </View>
                ) : null}

                {admissionSummary ? (
                  <View style={styles.factRow}>
                    <Text style={styles.factLabel}>Admission</Text>
                    <Text style={styles.factValue}>{admissionSummary}</Text>
                    {admissionNotes ? (
                      <Text style={styles.factSubnote}>{admissionNotes}</Text>
                    ) : null}
                  </View>
                ) : null}

                <View style={styles.factRow}>
                  <Text style={styles.factLabel}>Estimated Visit Duration</Text>
                  <Text style={styles.factValue}>
                    ~{attraction.estimatedVisitDurationMinutes} minutes
                  </Text>
                </View>

                {distanceLabel ? (
                  <View style={styles.factRow}>
                    <Text style={styles.factLabel}>Distance from City Centre</Text>
                    <Text style={styles.factValue}>{distanceLabel}</Text>
                  </View>
                ) : null}

                {geographicScopeLabel ? (
                  <View style={styles.factRowLast}>
                    <Text style={styles.factLabel}>Geographic Scope</Text>
                    <Text style={styles.factValue}>{geographicScopeLabel}</Text>
                  </View>
                ) : null}
              </View>
            </View>
          ) : null}

          {/* ── Visitor Tips ────────────────────────────────────── */}
          {visitorTips.length > 0 ? (
            <View style={styles.sectionBlock}>
              <SectionHeader title="VISITOR TIPS" spaceAbove={false} />
              <View style={styles.card}>
                {visitorTips.map((tip, idx) => (
                  <View key={idx} style={styles.bulletRow}>
                    <Text style={styles.tipBulletMark}>✓</Text>
                    <Text style={styles.bulletText}>{tip}</Text>
                  </View>
                ))}
              </View>
            </View>
          ) : null}

          {/* ── Safety Information ──────────────────────────────── */}
          {safetyInfo ? (
            <View style={styles.sectionBlock}>
              <SectionHeader title="SAFETY & SITE GUIDANCE" spaceAbove={false} />
              <View style={styles.safetyCard}>
                <Text style={styles.safetyIcon}>🛡️</Text>
                <Text style={styles.safetyText}>{safetyInfo}</Text>
              </View>
            </View>
          ) : null}

          {/* ── Related Destinations ────────────────────────────── */}
          {relatedAttractions.length > 0 ? (
            <View style={styles.sectionBlock}>
              <SectionHeader
                title="RELATED & NEARBY DESTINATIONS"
                subtitle="Places connected by proximity, setting, or heritage theme"
                spaceAbove={false}
              />
              <View style={styles.relatedList}>
                {relatedAttractions.map((item) => {
                  const relCategory = item.attraction.categories[0] ?? 'history';
                  return (
                    <TouchableOpacity
                      key={item.attraction.id}
                      style={styles.relatedCard}
                      onPress={() =>
                        navigateToRelatedAttraction(
                          navigation,
                          attraction.id,
                          item.attraction.id,
                        )
                      }
                      activeOpacity={0.82}
                      accessibilityRole="button"
                      accessibilityLabel={`Open details for ${item.attraction.name}`}
                    >
                      <View style={styles.relatedCardTop}>
                        <CategoryPill category={relCategory} />
                        <Text style={styles.relatedDistance}>
                          {item.distanceFormatted}
                        </Text>
                      </View>
                      <Text style={styles.relatedName}>
                        {item.attraction.name}
                      </Text>
                      <Text style={styles.relatedReason}>
                        {item.relationshipReason}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          ) : null}

          {/* ── Trip Planning Action ────────────────────────────── */}
          <View style={styles.footerActions}>
            <PrimaryButton
              label="Plan a Custom Walk →"
              onPress={() =>
                navigation.navigate('TripBuilder', {
                  destinationId: attraction.cityId,
                })
              }
              accessibilityLabel={`Plan a custom walk including ${attraction.name}`}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export function AttractionDetailScreen({
  route,
  navigation,
}: Props): React.JSX.Element {
  const attractionId = route.params?.attractionId;
  const scrollRef = useRef<ScrollViewRef | null>(null);
  const [storyExpanded, setStoryExpanded] = useState(false);

  const detail = useMemo(
    () => resolveAttractionDetail(attractionId),
    [attractionId],
  );

  useEffect(() => {
    setStoryExpanded(false);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [attractionId]);

  useEffect(() => {
    if (detail?.attraction?.name) {
      navigation.setOptions({ title: detail.attraction.name });
    } else {
      navigation.setOptions({ title: 'Destination Details' });
    }
  }, [detail, navigation]);

  return (
    <AttractionDetailContent
      detail={detail}
      attractionId={attractionId}
      navigation={navigation}
      storyExpanded={storyExpanded}
      onToggleStory={() => setStoryExpanded((prev) => !prev)}
      scrollRef={scrollRef}
    />
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.backgroundClean,
  },
  scroll: {
    paddingBottom: Spacing.xxl,
  },
  content: {
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  categoryWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  taxonomyRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
  },
  taxonomyText: {
    ...Typography.caption,
    color: Colors.laterite,
    fontWeight: '700',
  },
  taxonomyDot: {
    ...Typography.caption,
    color: Colors.textTertiary,
  },
  taxonomySubText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  title: {
    ...Typography.heading,
    fontSize: 27,
    lineHeight: 34,
    color: Colors.textPrimary,
  },
  localityText: {
    ...Typography.label,
    color: Colors.textSecondary,
  },
  alternateNamesText: {
    ...Typography.caption,
    color: Colors.textTertiary,
    fontStyle: 'italic',
    lineHeight: 18,
  },
  shortDescription: {
    ...Typography.editorialLead,
    color: Colors.textPrimary,
    fontSize: 16,
    lineHeight: 25,
  },
  verificationCard: {
    borderRadius: Radius.md,
    padding: Spacing.md,
    borderWidth: 1,
    gap: Spacing.xs,
  },
  verificationCardVerified: {
    backgroundColor: Colors.successLight,
    borderColor: Colors.successBorder,
  },
  verificationCardReviewed: {
    backgroundColor: Colors.warningLight,
    borderColor: Colors.warningBorder,
  },
  verificationCardPending: {
    backgroundColor: Colors.warmNeutral,
    borderColor: Colors.border,
  },
  verificationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  verificationPill: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radius.full,
  },
  verificationPillVerified: {
    backgroundColor: Colors.coconutGreenSoft,
  },
  verificationPillReviewed: {
    backgroundColor: Colors.goldenSandSoft,
  },
  verificationPillPending: {
    backgroundColor: Colors.surfaceMuted,
  },
  verificationPillText: {
    ...Typography.caption,
    fontSize: 11,
    fontWeight: '700',
  },
  verificationPillTextVerified: {
    color: Colors.success,
  },
  verificationPillTextReviewed: {
    color: Colors.goldDark,
  },
  verificationPillTextPending: {
    color: Colors.textSecondary,
  },
  verificationDescription: {
    ...Typography.caption,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  storySectionCard: {
    backgroundColor: Colors.surfaceWarm,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.goldenSandBorder,
    gap: Spacing.sm,
    ...Shadow.sm,
  },
  storyEyebrow: {
    ...Typography.overline,
    color: Colors.laterite,
    fontSize: 10,
    letterSpacing: 1.4,
  },
  storyTitle: {
    ...Typography.editorialHeading,
    fontSize: 20,
    lineHeight: 27,
    color: Colors.textPrimary,
  },
  storyParagraphsWrap: {
    gap: Spacing.md,
  },
  storyParagraph: {
    ...Typography.editorialBody,
    fontSize: 15,
    lineHeight: 25,
    color: Colors.textPrimary,
  },
  storyActions: {
    marginTop: Spacing.xs,
    gap: Spacing.sm,
  },
  storyTourHint: {
    ...Typography.caption,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  storyUnavailableText: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    lineHeight: 21,
  },
  sectionBlock: {
    gap: Spacing.xs,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.sm,
    ...Shadow.sm,
  },
  bodyText: {
    ...Typography.body,
    fontSize: 15,
    lineHeight: 24,
    color: Colors.textPrimary,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
  },
  bulletMark: {
    ...Typography.body,
    color: Colors.laterite,
    fontWeight: '700',
    lineHeight: 22,
  },
  tipBulletMark: {
    ...Typography.bodySmall,
    color: Colors.accent,
    fontWeight: '700',
    lineHeight: 22,
  },
  bulletText: {
    ...Typography.bodySmall,
    flex: 1,
    fontSize: 14,
    lineHeight: 22,
    color: Colors.textPrimary,
  },
  factsCard: {
    backgroundColor: Colors.warmNeutral,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.sm,
  },
  factRow: {
    paddingVertical: Spacing.sm + 2,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
    gap: 2,
  },
  factRowLast: {
    paddingVertical: Spacing.sm + 2,
    gap: 2,
  },
  factLabel: {
    ...Typography.caption,
    color: Colors.textTertiary,
    fontWeight: '700',
    textTransform: 'uppercase',
    fontSize: 10,
    letterSpacing: 0.8,
  },
  factValue: {
    ...Typography.bodySmall,
    color: Colors.textPrimary,
    fontWeight: '600',
    fontSize: 14,
  },
  factSubnote: {
    ...Typography.caption,
    color: Colors.textSecondary,
    lineHeight: 17,
    marginTop: 2,
  },
  safetyCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Colors.lateriteLight,
    borderRadius: Radius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.lateriteBorder,
    gap: Spacing.sm,
  },
  safetyIcon: {
    fontSize: 18,
    marginTop: 1,
  },
  safetyText: {
    ...Typography.bodySmall,
    flex: 1,
    color: Colors.lateriteDark,
    lineHeight: 21,
  },
  relatedList: {
    gap: Spacing.sm,
  },
  relatedCard: {
    backgroundColor: Colors.surfaceMist,
    borderRadius: Radius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.lavenderBorder,
    gap: Spacing.xs,
    ...Shadow.sm,
  },
  relatedCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  relatedDistance: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '700',
  },
  relatedName: {
    ...Typography.subheading,
    fontSize: 16,
    color: Colors.textPrimary,
  },
  relatedReason: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  footerActions: {
    marginTop: Spacing.xs,
  },
});
