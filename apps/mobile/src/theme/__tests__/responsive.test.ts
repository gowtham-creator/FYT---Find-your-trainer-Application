import {
  computeAdCardWidth,
  computeDockMetrics,
  computeGutter,
  computeLayout,
  FOLD_GAP,
  MAX_CONTENT_WIDTH,
  SPLIT_MIN_WIDTH,
} from "../responsive";
import { glassSurfaces } from "../tokens";
import { MIN_TEXT_SIZE, type } from "../typography";

interface DeviceViewport {
  name: string;
  width: number;
  height: number;
  platform: "ios" | "android";
  expectedGutter: number;
  expectedCompact: boolean;
  expectedShort: boolean;
  expectedSplit: boolean;
}

const DEVICE_VIEWPORTS: readonly DeviceViewport[] = [
  { name: "Ultra-Compact Stress", width: 320, height: 568, platform: "android", expectedGutter: 14, expectedCompact: true, expectedShort: true, expectedSplit: false },
  { name: "Android Compact", width: 360, height: 800, platform: "android", expectedGutter: 16, expectedCompact: true, expectedShort: false, expectedSplit: false },
  { name: "iPhone SE", width: 375, height: 667, platform: "ios", expectedGutter: 16, expectedCompact: true, expectedShort: true, expectedSplit: false },
  { name: "iPhone Mini", width: 375, height: 812, platform: "ios", expectedGutter: 16, expectedCompact: true, expectedShort: false, expectedSplit: false },
  { name: "iPhone 14/15/16", width: 390, height: 844, platform: "ios", expectedGutter: 20, expectedCompact: false, expectedShort: false, expectedSplit: false },
  { name: "iPhone 16 Base", width: 393, height: 852, platform: "ios", expectedGutter: 20, expectedCompact: false, expectedShort: false, expectedSplit: false },
  { name: "iPhone 16 Pro", width: 402, height: 874, platform: "ios", expectedGutter: 20, expectedCompact: false, expectedShort: false, expectedSplit: false },
  { name: "Android Medium (Pixel)", width: 412, height: 915, platform: "android", expectedGutter: 20, expectedCompact: false, expectedShort: false, expectedSplit: false },
  { name: "iPhone Plus", width: 430, height: 932, platform: "ios", expectedGutter: 20, expectedCompact: false, expectedShort: false, expectedSplit: false },
  { name: "iPhone 16 Pro Max", width: 440, height: 956, platform: "ios", expectedGutter: 20, expectedCompact: false, expectedShort: false, expectedSplit: false },
  { name: "Two-Pane Foldable Inner", width: 951, height: 669, platform: "ios", expectedGutter: 20, expectedCompact: false, expectedShort: true, expectedSplit: true },
];

describe("Responsive multi-device layout system", () => {
  it.each(DEVICE_VIEWPORTS)(
    "computes accurate layout metrics for $name ($width×$height)",
    ({ width, height, expectedGutter, expectedCompact, expectedShort, expectedSplit }) => {
      const layout = computeLayout(width, height);
      expect(computeGutter(width)).toBe(expectedGutter);
      expect(layout.gutter).toBe(expectedGutter);
      expect(layout.isCompact).toBe(expectedCompact);
      expect(layout.isShort).toBe(expectedShort);
      expect(layout.split).toBe(expectedSplit);

      if (!expectedSplit) {
        expect(layout.contentWidth).toBe(Math.min(width, MAX_CONTENT_WIDTH));
        expect(layout.paneGap).toBe(0);
        expect(layout.leadWidth).toBe(width);
      } else {
        expect(layout.paneGap).toBe(FOLD_GAP);
        expect(layout.leadWidth).toBe(Math.floor((width - FOLD_GAP) / 2));
        expect(layout.contentWidth).toBe(layout.leadWidth);
      }
    },
  );

  it("caps single-pane contentWidth at 440 below split threshold and splits >= 600", () => {
    const phablet = computeLayout(520, 900);
    expect(phablet.split).toBe(false);
    expect(phablet.contentWidth).toBe(MAX_CONTENT_WIDTH);

    const portraitTablet = computeLayout(SPLIT_MIN_WIDTH, 960);
    expect(portraitTablet.split).toBe(true);
    expect(portraitTablet.paneGap).toBe(1);
    expect(portraitTablet.leadWidth).toBe(300);

    const foldable = computeLayout(951, 669);
    expect(foldable.split).toBe(true);
    expect(foldable.paneGap).toBe(32);
    expect(foldable.leadWidth).toBe(459);
  });

  it("sizes FeaturedAdsCarousel cards across all phone widths with zero overflow and clean next-card peek", () => {
    for (const vp of DEVICE_VIEWPORTS) {
      const { contentWidth, gutter } = computeLayout(vp.width, vp.height);
      const cardW = computeAdCardWidth(contentWidth, gutter);
      expect(cardW).toBeGreaterThanOrEqual(240);
      expect(cardW).toBeLessThanOrEqual(312);
      // Card + 2 gutters must remain strictly narrower than contentWidth so the next banner peeks
      expect(cardW + gutter * 2).toBeLessThan(contentWidth);
    }
  });

  it("computes FloatingGlassDock geometry and platform touch heights across all phone widths", () => {
    for (const vp of DEVICE_VIEWPORTS.filter((v) => !v.expectedSplit)) {
      const dock = computeDockMetrics(vp.width, vp.platform);
      expect(dock.maxWidth).toBe(440);
      expect(dock.horizontalMargin).toBe(vp.width < 360 ? 12 : 16);
      expect(dock.dockWidth).toBe(vp.width - dock.horizontalMargin * 2);
      expect(dock.dockWidth).toBeLessThanOrEqual(440);
      expect(dock.tabMinHeight).toBe(vp.platform === "android" ? 48 : 44);
    }
  });

  it("enforces >= 12px minimum font size across every typography variant", () => {
    expect(MIN_TEXT_SIZE).toBe(12);
    for (const [, style] of Object.entries(type)) {
      expect(style.fontSize).toBeGreaterThanOrEqual(12);
    }
  });

  it("maintains balanced translucency and high-contrast smoked clearBadge tokens on Liquid Glass surfaces", () => {
    expect(glassSurfaces.light.dock).toEqual(["rgba(255,255,255,0.80)", "rgba(250,248,243,0.68)"]);
    expect(glassSurfaces.light.clearBadge).toBe("rgba(15,27,61,0.68)");
    expect(glassSurfaces.dark.dock).toEqual(["rgba(20,25,38,0.80)", "rgba(15,20,32,0.70)"]);
    expect(glassSurfaces.dark.clearBadge).toBe("rgba(11,15,25,0.74)");
  });
});
