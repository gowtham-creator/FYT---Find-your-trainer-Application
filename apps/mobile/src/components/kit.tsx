/**
 * Flat building blocks for the v3 screens: hairline lists, left-aligned
 * titles, the time rail, perforated tickets, banners, toggles and two-pane split.
 * Structure comes from type, spacing and 1 px rules.
 */
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import type { ReactNode } from "react";
import { useEffect } from "react";
import { Image, Pressable, ScrollView, StyleSheet, View, type ImageSourcePropType, type ViewStyle } from "react-native";
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { trainerAvatarFor } from "../assetsMap";
import { font, glassSurfaces, radius, useLayout, usePalette } from "../theme";
import { Icon, type IconName } from "./Icon";
import { PressScale } from "./Motion";
import { Txt } from "./Txt";

export function Hairline({ inset = 0, style }: { inset?: number; style?: ViewStyle }) {
  const p = usePalette();
  return <View style={[{ height: 1, backgroundColor: p.line, marginLeft: inset }, style]} />;
}

/** Tab-root header: big title left, optional actions right. */
export function LargeTitle({ title, sub, actions }: { title: string; sub?: string; actions?: ReactNode }) {
  const { gutter } = useLayout();
  return (
    <View style={[styles.largeTitle, { paddingHorizontal: gutter }]}>
      <View style={styles.flex}>
        <Txt variant="h1" accessibilityRole="header">
          {title}
        </Txt>
        {sub ? (
          <Txt variant="meta" tone="ink2" style={styles.mt4}>
            {sub}
          </Txt>
        ) : null}
      </View>
      {actions ? <View style={styles.actions}>{actions}</View> : null}
    </View>
  );
}

export function IconButton({ name, label, onPress, color }: { name: IconName; label: string; onPress?: () => void; color?: string }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={({ pressed }) => [styles.iconBtn, { opacity: pressed ? 0.6 : 1 }]}>
      <Icon name={name} size={24} color={color} />
    </Pressable>
  );
}

/** 52 pt nav bar: back chevron left, optional title and actions. */
export function TopBar({
  title,
  actions,
  onBack,
  back = true,
  backIcon = "back",
  backLabel = "Back",
}: {
  title?: string;
  actions?: ReactNode;
  onBack?: () => void;
  back?: boolean;
  backIcon?: IconName;
  backLabel?: string;
}) {
  const router = useRouter();
  const { gutter } = useLayout();
  return (
    <View style={[styles.topBar, { paddingHorizontal: Math.max(4, gutter - 12) }]}>
      {back ? <IconButton name={backIcon} label={backLabel} onPress={onBack ?? (() => (router.canGoBack() ? router.back() : router.replace("/home" as never)))} /> : <View style={styles.iconBtn} />}
      <Txt variant="h3" numberOfLines={1} style={styles.topTitle}>
        {title ?? ""}
      </Txt>
      <View style={[styles.actions, styles.topRight]}>{actions}</View>
    </View>
  );
}

/** Section heading: h2 left, optional text action right. */
export function SectionTitle({ title, caption, action, onAction }: { title: string; caption?: string; action?: string; onAction?: () => void }) {
  const { gutter } = useLayout();
  return (
    <View style={[styles.section, { paddingHorizontal: gutter }]}>
      <View style={styles.flex}>
        <Txt variant="h2" accessibilityRole="header">
          {title}
        </Txt>
        {caption ? (
          <Txt variant="meta" tone="ink3">
            {caption}
          </Txt>
        ) : null}
      </View>
      {action ? <TextLink label={action} onPress={onAction} /> : null}
    </View>
  );
}

/** Sentence-case group header used above day groups and lists. */
export function Eyebrow({ children, style }: { children: string; style?: ViewStyle }) {
  const { gutter } = useLayout();
  return (
    <View style={[{ paddingHorizontal: gutter, paddingTop: 22, paddingBottom: 8 }, style]}>
      <Txt variant="caption" tone="ink3">
        {children}
      </Txt>
    </View>
  );
}

export function TextLink({ label, onPress, tone = "accent" }: { label: string; onPress?: () => void; tone?: "accent" | "ink2" }) {
  const p = usePalette();
  return (
    <Pressable accessibilityRole="link" onPress={onPress} hitSlop={12}>
      <Txt variant="label" style={{ color: tone === "accent" ? p.onAccentSoft : p.ink2 }}>
        {label}
      </Txt>
    </Pressable>
  );
}

/** One list row: label (and optional sub) left, value right, hairline under. */
export function Row({
  label,
  sub,
  value,
  mono,
  chevron = true,
  onPress,
  last,
  icon,
  iconColor,
  labelTone = "ink",
  right,
  inset,
}: {
  label: string;
  sub?: string;
  value?: string;
  mono?: boolean;
  chevron?: boolean;
  onPress?: () => void;
  last?: boolean;
  icon?: IconName;
  iconColor?: string;
  labelTone?: "ink" | "bad" | "ink2";
  right?: ReactNode;
  inset?: number;
}) {
  const p = usePalette();
  const { gutter } = useLayout();
  return (
    <Pressable onPress={onPress} disabled={!onPress} accessibilityRole={onPress ? "button" : undefined} style={({ pressed }) => [{ backgroundColor: pressed ? p.sunken : "transparent" }]}>
      <View style={[styles.row, { paddingHorizontal: gutter }]}>
        {icon ? <Icon name={icon} size={20} color={iconColor ?? p.ink2} /> : null}
        <View style={styles.flex}>
          <Txt variant="body" tone={labelTone}>
            {label}
          </Txt>
          {sub ? (
            <Txt variant="caption" tone="ink3" style={styles.regular}>
              {sub}
            </Txt>
          ) : null}
        </View>
        {value ? (
          <Txt variant={mono ? "mono" : "meta"} tone="ink2" numberOfLines={1} style={styles.rowValue}>
            {value}
          </Txt>
        ) : null}
        {right}
        {onPress && chevron ? <Icon name="chevron" size={16} color={p.ink3} /> : null}
      </View>
      {last ? null : <Hairline inset={inset ?? gutter} />}
    </Pressable>
  );
}

/** Key-value row inside tickets and details (paddingVertical: 12, hairline under). */
export function KvRow({ label, right, last }: { label: string; right: ReactNode; last?: boolean }) {
  const p = usePalette();
  return (
    <View style={[styles.kv, !last && { borderBottomWidth: 1, borderBottomColor: p.line }]}>
      <Txt variant="body" tone="ink2" style={styles.kvLabel}>
        {label}
      </Txt>
      <View style={styles.kvRight}>{right}</View>
    </View>
  );
}

type PillTone = "ok" | "info" | "warn" | "bad" | "neutral" | "teal";
/** Status pill: always icon + label, never colour alone. */
export function Pill({ label, tone, icon }: { label: string; tone: PillTone; icon?: IconName }) {
  const p = usePalette();
  const map = {
    ok: [p.okSoft, p.onOkSoft],
    info: [p.infoSoft, p.onInfoSoft],
    warn: [p.warnSoft, p.onWarnSoft],
    bad: [p.badSoft, p.onBadSoft],
    neutral: [p.sunken, p.ink2],
    teal: [p.tealSoft, p.onTealSoft],
  } as const;
  const [bg, fg] = map[tone];
  return (
    <View style={[styles.pill, { backgroundColor: bg }]}>
      {icon ? <Icon name={icon} size={16} weight="fill" color={fg} /> : null}
      <Txt variant="caption" style={{ color: fg }}>
        {label}
      </Txt>
    </View>
  );
}

/** Compact inline status tag with a 6 px dot (v3 .tag). */
export function StatusTag({ label, dotColor }: { label: string; dotColor?: string }) {
  const p = usePalette();
  return (
    <View style={styles.tag}>
      <View style={[styles.tagDot, { backgroundColor: dotColor ?? p.ink3 }]} />
      <Txt variant="caption" tone="ink2">
        {label}
      </Txt>
    </View>
  );
}

/** Attendance bar. Teal is reserved for progress. */
export function Progress({ value, of }: { value: number; of: number }) {
  const p = usePalette();
  const pct = of > 0 ? Math.min(100, Math.round((value / of) * 1000) / 10) : 0;
  return (
    <View style={[styles.progress, { backgroundColor: p.sunken }]} accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: of, now: value }}>
      <View style={{ width: `${pct}%`, backgroundColor: p.teal, borderRadius: 2 }} />
    </View>
  );
}

export function Avatar({ name, size = 40, source }: { name: string; size?: 40 | 56 | 64; source?: ImageSourcePropType }) {
  const p = usePalette();
  const imgSource = source ?? trainerAvatarFor(name);
  if (imgSource) {
    return (
      <Image
        source={imgSource}
        accessibilityLabel={`${name} portrait`}
        style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: p.sunken }}
      />
    );
  }
  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: p.sunken, alignItems: "center", justifyContent: "center" }} accessibilityElementsHidden>
      <Txt variant={size > 40 ? "h2" : "meta"} style={{ fontFamily: font.sansMedium, color: p.ink2 }}>
        {initials}
      </Txt>
    </View>
  );
}

/**
 * The time rail (v3 signature): 76 px mono time (and sub) column, a 1 px rail
 * with a 7 px node (azure filled when active), content on the right.
 */
export function RailItem({
  time,
  sub,
  children,
  first: _first,
  last,
  active,
  onPress,
  insetPadding = true,
}: {
  time: string;
  sub?: string;
  children: ReactNode;
  first?: boolean;
  last?: boolean;
  active?: boolean;
  onPress?: () => void;
  insetPadding?: boolean;
}) {
  const p = usePalette();
  const { gutter } = useLayout();
  return (
    <PressScale
      onPress={onPress}
      disabled={!onPress}
      scaleTo={0.985}
      accessibilityRole={onPress ? "button" : undefined}
      style={[styles.rail, insetPadding && { paddingHorizontal: gutter }]}
    >
      <View style={styles.railTime}>
        <Txt variant="mono" numberOfLines={1} maxFontSizeMultiplier={1.3} tone="ink">
          {time}
        </Txt>
        {sub ? (
          <Txt variant="monoSm" tone="ink3" style={styles.railSub}>
            {sub}
          </Txt>
        ) : null}
      </View>
      <View style={styles.railBodyWrap}>
        <View style={[styles.railLineTop, { backgroundColor: "transparent" }]} />
        <View style={[styles.railLineBottom, { backgroundColor: last ? "transparent" : p.lineStrong }]} />
        <View style={[styles.railNode, { borderColor: active ? p.accent : p.ink3, backgroundColor: active ? p.accent : p.paper }]} />
        <View style={[styles.railBody, last && styles.railBodyLast]}>{children}</View>
      </View>
    </PressScale>
  );
}

/**
 * Perforated Ticket (v3 signature): `azure` on Home & Session detail, `light`
 * on Booking confirmed. Includes semicircular paper notches and a dashed cut.
 */
export function Ticket({
  variant = "azure",
  top,
  bottom,
  style,
}: {
  variant?: "azure" | "light";
  top: ReactNode;
  bottom: ReactNode;
  style?: ViewStyle;
}) {
  const p = usePalette();
  const { width } = useLayout();
  const isDark = p.paper === "#0B0F19";
  const glass = isDark ? glassSurfaces.dark : glassSurfaces.light;
  const light = variant === "light";
  const padH = width < 360 ? 16 : 20;
  return (
    <View
      style={[
        styles.ticket,
        {
          backgroundColor: light ? p.surface : p.band,
          borderColor: light ? p.line : glass.cobaltRim,
          borderWidth: 1,
          shadowColor: p.shadow,
        },
        styles.ticketShadow,
        style,
      ]}
    >
      {!light ? <LinearGradient colors={glass.cobaltTicket} style={StyleSheet.absoluteFill} /> : null}
      <View style={[styles.ticketTop, { paddingHorizontal: padH }]}>{top}</View>
      <View style={[styles.ticketBot, { paddingHorizontal: padH, borderTopColor: light ? p.lineStrong : p.bandDash }]}>
        <View style={[styles.notch, styles.notchL, { backgroundColor: p.paper }]} />
        <View style={[styles.notch, styles.notchR, { backgroundColor: p.paper }]} />
        {bottom}
      </View>
    </View>
  );
}

/** Inline alert / info banner (v3 .banner.bad / .banner.info). */
export function Banner({ tone = "info", icon = "info", children, style }: { tone?: "bad" | "info"; icon?: IconName; children: ReactNode; style?: ViewStyle }) {
  const p = usePalette();
  const isBad = tone === "bad";
  return (
    <View style={[styles.banner, { backgroundColor: isBad ? p.badSoft : p.sunken }, style]} accessibilityLiveRegion={isBad ? "polite" : "none"}>
      <Icon name={icon} size={16} color={isBad ? p.bad : p.ink2} />
      <Txt variant="meta" style={[styles.flex, { color: isBad ? p.bad : p.ink2 }]}>
        {children}
      </Txt>
    </View>
  );
}

/** Switch toggle matching v3 .toggle (44 x 26). */
export function Toggle({ value, onChange, label }: { value: boolean; onChange: (next: boolean) => void; label: string }) {
  const p = usePalette();
  const isDark = p.paper === "#0B0F19";
  const knobColor = isDark ? (value ? p.accentInk : p.ink2) : p.surface;
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value }}
      onPress={() => onChange(!value)}
      hitSlop={8}
      style={[
        styles.toggleTrack,
        {
          backgroundColor: value ? p.accent : p.sunken,
          borderColor: value ? p.accent : p.lineStrong,
        },
      ]}
    >
      <View style={[styles.toggleKnob, { backgroundColor: knobColor, shadowColor: p.shadow, transform: [{ translateX: value ? 18 : 0 }] }]} />
    </Pressable>
  );
}

/** Radio indicator matching v3 .radio (22 x 22). */
export function RadioDot({ selected }: { selected: boolean }) {
  const p = usePalette();
  return <View style={[styles.radio, { borderColor: selected ? p.accent : p.lineStrong, borderWidth: selected ? 6 : 1.5 }]} />;
}

/** Bottom action bar: summary left, action right, safe-area aware. */
export function StickyBar({ left, right }: { left: ReactNode; right: ReactNode }) {
  const p = usePalette();
  const isDark = p.paper === "#0B0F19";
  const glass = isDark ? glassSurfaces.dark : glassSurfaces.light;
  const insets = useSafeAreaInsets();
  const { gutter, width } = useLayout();
  return (
    <View
      style={[
        styles.sticky,
        {
          borderTopColor: p.line,
          gap: width < 360 ? 10 : 16,
          paddingBottom: Math.max(insets.bottom, 16),
          paddingLeft: gutter + insets.left,
          paddingRight: gutter + insets.right,
        },
      ]}
    >
      <BlurView intensity={isDark ? 36 : 45} tint={isDark ? "dark" : "light"} style={StyleSheet.absoluteFill} />
      <LinearGradient colors={glass.dock} style={StyleSheet.absoluteFill} />
      <View style={styles.flex}>{left}</View>
      <View style={styles.stickyRight}>{right}</View>
    </View>
  );
}

/** Text tabs with a solid ink underline on the active one (v3 Explore tabs). */
export function TabStrip<T extends string>({ tabs, value, onChange }: { tabs: readonly T[]; value: T; onChange: (t: T) => void }) {
  const p = usePalette();
  const { gutter } = useLayout();
  return (
    <View style={[styles.tabStrip, { borderBottomColor: p.line }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: gutter, gap: 20 }}>
        {tabs.map((t) => {
          const on = t === value;
          return (
            <Pressable key={t} onPress={() => onChange(t)} accessibilityRole="tab" accessibilityState={{ selected: on }} style={[styles.tab, { borderBottomColor: on ? p.ink : "transparent" }]}>
              <Txt variant="label" tone={on ? "ink" : "ink3"}>
                {t}
              </Txt>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

/** Two- or three-option segmented control on a sunken track (v3 .seg). */
export function Segmented<T extends string>({ options, value, onChange }: { options: readonly T[]; value: T; onChange: (t: T) => void }) {
  const p = usePalette();
  return (
    <View style={[styles.segTrack, { backgroundColor: p.sunken }]} accessibilityRole="tablist">
      {options.map((o) => {
        const on = o === value;
        return (
          <Pressable key={o} onPress={() => onChange(o)} accessibilityRole="tab" accessibilityState={{ selected: on }} style={[styles.seg, on && [styles.segOn, { backgroundColor: p.surface, borderColor: p.line, shadowColor: p.shadow }]]}>
            <Txt variant="meta" style={{ fontFamily: font.sansMedium, color: on ? p.ink : p.ink2 }}>
              {o}
            </Txt>
          </Pressable>
        );
      })}
    </View>
  );
}

/**
 * List/detail split for windows ≥ 600 pt. In landscape the panes meet either
 * side of the centre fold with a clear gap; in portrait a hairline divides them.
 */
export function SplitView({ lead, detail }: { lead: ReactNode; detail: ReactNode }) {
  const p = usePalette();
  const { split, leadWidth, paneGap } = useLayout();
  if (!split) return <>{lead}</>;
  return (
    <View style={styles.splitRow}>
      <View style={{ width: leadWidth }}>{lead}</View>
      <View style={{ width: paneGap, backgroundColor: paneGap > 1 ? p.sunken : p.lineStrong }} />
      <View style={[styles.flex, { backgroundColor: p.paper }]}>{detail}</View>
    </View>
  );
}

/** Route wrapper for pushed screens: paper ground, top/left/right safe areas (or edge-to-edge hero bleed). */
export function Page({ children, bottom, bleedTop }: { children: ReactNode; bottom?: boolean; bleedTop?: boolean }) {
  const p = usePalette();
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: p.paper, paddingTop: bleedTop ? 0 : insets.top, paddingLeft: insets.left, paddingRight: insets.right, paddingBottom: bottom ? insets.bottom : 0 }}>
      {children}
    </View>
  );
}

/** Sentence-case kicker above a title (Figtree, never mono). */
export function Kicker({ children, tone = "ink3", style }: { children: string; tone?: "ink3" | "accent" | "onAccentSoft"; style?: ViewStyle }) {
  return (
    <View style={style}>
      <Txt variant="caption" tone={tone} numberOfLines={1}>
        {children}
      </Txt>
    </View>
  );
}

/** Solid dot with a soft ring that breathes while a session is joinable. Stops under Reduce Motion. */
export function LiveDot({ color, size = 6 }: { color: string; size?: number }) {
  const reduced = useReducedMotion();
  const t = useSharedValue(0);
  useEffect(() => {
    if (reduced) return;
    t.set(withRepeat(withTiming(1, { duration: 1600, easing: Easing.out(Easing.quad) }), -1, false));
  }, [reduced, t]);
  const ring = useAnimatedStyle(() => ({ opacity: 0.5 * (1 - t.value), transform: [{ scale: 1 + t.value * 1.6 }] }));
  return (
    <View style={{ width: size * 2, height: size * 2, alignItems: "center", justifyContent: "center" }} accessibilityElementsHidden>
      <Animated.View style={[{ position: "absolute", width: size, height: size, borderRadius: size, backgroundColor: color }, ring]} />
      <View style={{ width: size, height: size, borderRadius: size, backgroundColor: color }} />
    </View>
  );
}

/** Hairline fact strip: mono value over a caption label, divided by 1 px rules. */
export function FactStrip({ facts, style }: { facts: { value: string; label: string; icon?: IconName }[]; style?: ViewStyle }) {
  const p = usePalette();
  const { width } = useLayout();
  const factPad = width < 360 ? 10 : 16;
  return (
    <View style={[styles.facts, { borderColor: p.line }, style]}>
      {facts.map((f, i) => (
        <View
          key={f.label}
          style={[styles.fact, { paddingLeft: i === 0 ? 0 : factPad }, i > 0 && { borderLeftColor: p.line, borderLeftWidth: 1 }]}
          accessible
          accessibilityLabel={`${f.label}: ${f.value}`}
        >
          <View style={styles.factValue}>
            {f.icon ? <Icon name={f.icon} size={16} weight="fill" color={p.accent} /> : null}
            <Txt variant="monoLg" numberOfLines={1}>
              {f.value}
            </Txt>
          </View>
          <Txt variant="caption" tone="ink3" style={styles.regular} numberOfLines={1}>
            {f.label}
          </Txt>
        </View>
      ))}
    </View>
  );
}

/** Icon + text line for facts like place and mode. Icons are 16 pt regular, ink3. */
export function MetaLine({ icon, children }: { icon: IconName; children: ReactNode }) {
  const p = usePalette();
  return (
    <View style={styles.metaLine}>
      <Icon name={icon} size={16} color={p.ink3} />
      <Txt variant="meta" tone="ink2" style={styles.flex}>
        {children}
      </Txt>
    </View>
  );
}

const NOTCH = 10;
const styles = StyleSheet.create({
  flex: { flex: 1, minWidth: 0 },
  regular: { fontFamily: font.sans },
  mt4: { marginTop: 4 },
  largeTitle: { flexDirection: "row", alignItems: "center", paddingTop: 8, paddingBottom: 12, gap: 12 },
  actions: { flexDirection: "row", alignItems: "center" },
  iconBtn: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  topBar: { minHeight: 52, flexDirection: "row", alignItems: "center", gap: 4 },
  topTitle: { flex: 1, textAlign: "center" },
  topRight: { minWidth: 44, justifyContent: "flex-end" },
  section: { flexDirection: "row", alignItems: "baseline", gap: 12, paddingTop: 28, paddingBottom: 12 },
  row: { flexDirection: "row", alignItems: "center", gap: 14, minHeight: 54, paddingVertical: 14 },
  rowValue: { maxWidth: "45%", textAlign: "right" },
  kv: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline", gap: 12, paddingVertical: 12 },
  kvLabel: { flexShrink: 1 },
  kvRight: { flexDirection: "row", alignItems: "center", gap: 8, flexShrink: 1 },
  pill: { flexDirection: "row", alignItems: "center", gap: 4, alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.pill },
  tag: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 4 },
  tagDot: { width: 6, height: 6, borderRadius: 3 },
  progress: { height: 4, borderRadius: 2, overflow: "hidden", flexDirection: "row" },
  rail: { flexDirection: "row", alignItems: "stretch", gap: 8 },
  railTime: { width: 76, paddingTop: 2 },
  railSub: { marginTop: 2 },
  railBodyWrap: { flex: 1, minWidth: 0, paddingLeft: 16, position: "relative" },
  railLineTop: { position: "absolute", left: 0, top: 0, height: 7, width: 1 },
  railLineBottom: { position: "absolute", left: 0, top: 7, bottom: 0, width: 1 },
  railNode: { position: "absolute", left: -3, top: 7, width: 7, height: 7, borderRadius: 4, borderWidth: 1.5 },
  railBody: { paddingBottom: 20, gap: 2 },
  railBodyLast: { paddingBottom: 0 },
  ticket: { borderRadius: radius.r16, overflow: "hidden" },
  ticketShadow: { shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.08, shadowRadius: 16, elevation: 2 },
  ticketTop: { paddingHorizontal: 20, paddingVertical: 18 },
  ticketBot: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 16, borderTopWidth: 1.5, borderStyle: "dashed", position: "relative" },
  notch: { position: "absolute", top: -NOTCH, width: NOTCH * 2, height: NOTCH * 2, borderRadius: NOTCH },
  notchL: { left: -NOTCH },
  notchR: { right: -NOTCH },
  banner: { borderRadius: radius.r12, paddingVertical: 12, paddingHorizontal: 14, flexDirection: "row", alignItems: "flex-start", gap: 10 },
  toggleTrack: { width: 44, height: 26, borderRadius: 13, borderWidth: 1, padding: 2, justifyContent: "center" },
  toggleKnob: { width: 20, height: 20, borderRadius: 10, shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.2, shadowRadius: 2, elevation: 1 },
  radio: { width: 22, height: 22, borderRadius: 11 },
  sticky: { flexDirection: "row", alignItems: "center", gap: 16, paddingTop: 12, borderTopWidth: 1 },
  stickyRight: { flexShrink: 0 },
  tabStrip: { borderBottomWidth: 1 },
  tab: { minHeight: 42, paddingVertical: 8, justifyContent: "center", borderBottomWidth: 2 },
  segTrack: { flexDirection: "row", padding: 3, borderRadius: radius.r10, minHeight: 40, gap: 2 },
  seg: { flex: 1, alignItems: "center", justifyContent: "center", paddingVertical: 6, borderRadius: 8, borderColor: "transparent", borderWidth: 1 },
  segOn: { shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 2, elevation: 1 },
  splitRow: { flex: 1, flexDirection: "row" },
  facts: { flexDirection: "row", borderTopWidth: 1, borderBottomWidth: 1 },
  fact: { flex: 1, paddingVertical: 12, paddingLeft: 16, gap: 2 },
  factValue: { flexDirection: "row", alignItems: "center", gap: 4 },
  metaLine: { flexDirection: "row", alignItems: "center", gap: 8 },
});
