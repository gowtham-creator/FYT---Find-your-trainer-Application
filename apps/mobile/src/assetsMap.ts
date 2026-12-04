import type { ImageSourcePropType } from "react-native";

const AVATARS: Record<string, ImageSourcePropType> = {
  "Priya Raman": require("../../assets/fyt/avatar-priya.png"),
  "Karthikeya Rao": require("../../assets/fyt/avatar-karthikeya.png"),
  "Vikram Menon": require("../../assets/fyt/avatar-vikram.png"),
  "Vikram Deshmukh": require("../../assets/fyt/avatar-vikram.png"),
  "Vikram Deshpande": require("../../assets/fyt/avatar-vikram.png"),
};

/** Full-bleed editorial photography assets synchronized with FYT Figma Section 12 & 14. */
export const heroPhotos = {
  codingDemo: require("../../assets/fyt/hero-coding-demo.png"),
  fullstackCohort: require("../../assets/fyt/hero-fullstack-cohort.png"),
  trainerMentoring: require("../../assets/fyt/hero-trainer-mentoring.png"),
  vidyarthCampus: require("../../assets/fyt/campus-vidyarth.png"),
  devopsLab: require("../../assets/fyt/banner-devops-lab.png"),
  abroadIntake: require("../../assets/fyt/banner-abroad-intake.png"),
} as const;

/** Returns a local bundled trainer/mentor portrait asset when available. */
export function trainerAvatarFor(name: string): ImageSourcePropType | undefined {
  return AVATARS[name];
}
