import { dark, glassSurfaces, light, type Palette } from "../tokens";
import { useUiStore } from "../../session/uiStore";

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const n = parseInt(full, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function srgbToLin(c: number): number {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function relLum([r, g, b]: [number, number, number]): number {
  return 0.2126 * srgbToLin(r) + 0.7152 * srgbToLin(g) + 0.0722 * srgbToLin(b);
}

function contrastRatio(fgHex: string, bgHex: string): number {
  const l1 = relLum(hexToRgb(fgHex));
  const l2 = relLum(hexToRgb(bgHex));
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

describe("FYT Light & Dark theme tokens WCAG 2.1 contrast", () => {
  const checkPalette = (name: string, p: Palette) => {
    it(`${name} palette meets WCAG AA >= 4.5:1 for all text and interactive pairs`, () => {
      expect(contrastRatio(p.ink, p.paper)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(p.ink, p.surface)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(p.ink, p.raised)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(p.ink2, p.paper)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(p.ink2, p.surface)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(p.ink3, p.paper)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(p.ink3, p.surface)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(p.onInk, p.ink)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(p.accent, p.paper)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(p.accent, p.surface)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(p.accentInk, p.accent)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(p.onAccentSoft, p.accentSoft)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(p.onBand, p.band)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(p.onOkSoft, p.okSoft)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(p.onWarnSoft, p.warnSoft)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(p.onBadSoft, p.badSoft)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(p.onInfoSoft, p.infoSoft)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(p.onTealSoft, p.tealSoft)).toBeGreaterThanOrEqual(4.5);
    });
  };

  checkPalette("light", light);
  checkPalette("dark", dark);

  it("provides distinct frosted Liquid Glass surfaces for both Light and Dark", () => {
    expect(glassSurfaces.light.dock).toHaveLength(2);
    expect(glassSurfaces.dark.dock).toHaveLength(2);
    expect(glassSurfaces.light.activeTabPill).not.toEqual(glassSurfaces.dark.activeTabPill);
    expect(glassSurfaces.light.dockBorder).not.toEqual(glassSurfaces.dark.dockBorder);
  });

  it("switches appearance preference cleanly in uiStore", () => {
    const store = useUiStore.getState();
    store.setAppearance("Dark");
    expect(useUiStore.getState().appearance).toBe("Dark");
    store.setAppearance("Light");
    expect(useUiStore.getState().appearance).toBe("Light");
    store.setAppearance("System");
    expect(useUiStore.getState().appearance).toBe("System");
  });
});
