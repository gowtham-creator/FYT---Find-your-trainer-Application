import { Image, type ImageSource } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  type SharedValue,
} from "react-native-reanimated";
import { heroPhotos } from "../assetsMap";
import { computeAdCardWidth, font, radius, useLayout, usePalette } from "../theme";
import { Icon, type IconName } from "./Icon";
import { PressScale } from "./Motion";
import { Txt } from "./Txt";

export interface LaunchAdBanner {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  cta: string;
  icon: IconName;
  accentTone: "cobalt" | "teal";
  image: ImageSource;
  route: string;
}

export const FEATURED_ADS: readonly LaunchAdBanner[] = [
  {
    id: "ad-devops-nov",
    tag: "NEW BATCH · STARTS 24 NOV",
    title: "DevOps & AWS Cloud Lab",
    subtitle: "Nexora, Kukatpally · Docker, Terraform & live CI demos",
    cta: "Book free demo",
    icon: "education",
    accentTone: "cobalt",
    image: heroPhotos.devopsLab,
    route: "/courses/devops-aws",
  },
  {
    id: "ad-mern-seats",
    tag: "8 SEATS LEFT · EVENING 7 PM",
    title: "MERN Full Stack Cohort",
    subtitle: "Vidyarth Academy · Live hooks & Express reviews with Priya",
    cta: "Grab free seat",
    icon: "trainer",
    accentTone: "teal",
    image: heroPhotos.codingDemo,
    route: "/courses/mern-vidyarth",
  },
  {
    id: "ad-abroad-2026",
    tag: "SPRING & FALL 2026 · ₹0 VISIT",
    title: "Abroad Admission Desks",
    subtitle: "USA, Germany, UK & Australia SOP and shortlist counselling",
    cta: "View desks",
    icon: "language",
    accentTone: "cobalt",
    image: heroPhotos.abroadIntake,
    route: "/explore",
  },
  {
    id: "ad-mentor-1on1",
    tag: "1-ON-1 MENTORSHIP OPEN",
    title: "System Design Mock Sprint",
    subtitle: "Live architecture review & feedback with senior engineers",
    cta: "Meet mentors",
    icon: "people",
    accentTone: "teal",
    image: heroPhotos.trainerMentoring,
    route: "/trainers/priya-raman",
  },
];

const CARD_GAP = 12;

export { computeAdCardWidth } from "../theme";

function AdCard({
  item,
  index,
  cardWidth,
  snapInterval,
  scrollX,
  onPress,
}: {
  item: LaunchAdBanner;
  index: number;
  cardWidth: number;
  snapInterval: number;
  scrollX: SharedValue<number>;
  onPress: () => void;
}) {
  const p = usePalette();
  const reduced = useReducedMotion();
  const inputRange = [(index - 1) * snapInterval, index * snapInterval, (index + 1) * snapInterval];

  const cardMotion = useAnimatedStyle(() => {
    if (reduced) return {};
    const scale = interpolate(scrollX.value, inputRange, [0.95, 1, 0.95], Extrapolation.CLAMP);
    return { transform: [{ scale }] };
  });

  return (
    <Animated.View style={cardMotion}>
      <PressScale
        onPress={onPress}
        scaleTo={0.985}
        accessibilityLabel={`${item.tag}. ${item.title}. ${item.subtitle}. ${item.cta}`}
        style={[styles.card, { width: cardWidth, borderColor: p.lineStrong }]}
      >
        <Image source={item.image} contentFit="cover" transition={200} style={StyleSheet.absoluteFill} />
        <LinearGradient
          colors={["rgba(15,27,61,0.34)", "rgba(15,27,61,0.72)", "rgba(11,21,48,0.94)"]}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.cardInner}>
          <View
            style={[
              styles.badge,
              {
                backgroundColor: item.accentTone === "teal" ? "rgba(14,159,142,0.88)" : "rgba(30,79,184,0.88)",
              },
            ]}
          >
            <Icon name={item.icon} size={16} weight="fill" color="#FFFFFF" />
            <Txt variant="micro" style={styles.badgeText} numberOfLines={1}>
              {item.tag}
            </Txt>
          </View>

          <View style={styles.copy}>
            <Txt variant="h3" style={styles.title} numberOfLines={1}>
              {item.title}
            </Txt>
            <Txt variant="caption" style={styles.sub} numberOfLines={2}>
              {item.subtitle}
            </Txt>
          </View>

          <View style={styles.ctaRow}>
            <View style={styles.ctaPill}>
              <Txt variant="caption" style={styles.ctaLabel}>
                {item.cta}
              </Txt>
              <Icon name="arrow" size={16} weight="bold" color="#FFFFFF" />
            </View>
          </View>
        </View>
      </PressScale>
    </Animated.View>
  );
}

/** Scrollable horizontal Ads & New Cohort Launches banner strip with kinetic snap + pagination. */
export function FeaturedAdsCarousel({ heading = "New batches & launches" }: { heading?: string }) {
  const p = usePalette();
  const router = useRouter();
  const { gutter, contentWidth } = useLayout();
  const cardWidth = computeAdCardWidth(contentWidth, gutter);
  const snapInterval = cardWidth + CARD_GAP;
  const scrollX = useSharedValue(0);
  const [active, setActive] = useState(0);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollX.value = e.contentOffset.x;
    },
  });

  return (
    <View style={styles.wrap}>
      <View style={[styles.head, { paddingHorizontal: gutter }]}>
        <Txt variant="h2" accessibilityRole="header">
          {heading}
        </Txt>
        <View style={styles.dots} accessibilityElementsHidden>
          {FEATURED_ADS.map((ad, i) => (
            <View
              key={ad.id}
              style={[
                styles.dot,
                {
                  width: i === active ? 18 : 6,
                  backgroundColor: i === active ? p.accent : p.lineStrong,
                },
              ]}
            />
          ))}
        </View>
      </View>

      <Animated.ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={snapInterval}
        snapToAlignment="start"
        onScroll={onScroll}
        scrollEventThrottle={16}
        onMomentumScrollEnd={(e) => {
          const idx = Math.round(e.nativeEvent.contentOffset.x / snapInterval);
          setActive(Math.max(0, Math.min(FEATURED_ADS.length - 1, idx)));
        }}
        contentContainerStyle={{ paddingHorizontal: gutter, gap: CARD_GAP }}
      >
        {FEATURED_ADS.map((item, idx) => (
          <AdCard
            key={item.id}
            item={item}
            index={idx}
            cardWidth={cardWidth}
            snapInterval={snapInterval}
            scrollX={scrollX}
            onPress={() => router.push(item.route as never)}
          />
        ))}
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingTop: 22, gap: 12 },
  head: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  dots: { flexDirection: "row", alignItems: "center", gap: 5 },
  dot: { height: 6, borderRadius: 3 },
  card: {
    minHeight: 164,
    borderRadius: radius.r20,
    borderWidth: 1,
    overflow: "hidden",
  },
  cardInner: {
    flex: 1,
    padding: 16,
    justifyContent: "space-between",
  },
  badge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.pill,
  },
  badgeText: { color: "#FFFFFF", fontSize: 12, lineHeight: 16, fontFamily: font.sansSemi },
  copy: { gap: 3 },
  title: { color: "#FFFFFF", fontFamily: font.sansSemi },
  sub: { color: "rgba(255,255,255,0.86)", fontFamily: font.sans },
  ctaRow: { flexDirection: "row", alignItems: "center" },
  ctaPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(255,255,255,0.18)",
    borderColor: "rgba(255,255,255,0.38)",
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  ctaLabel: { color: "#FFFFFF", fontFamily: font.sansSemi, fontSize: 12, lineHeight: 16 },
});
