import type { ImageSourcePropType } from "react-native";

const AVATARS: Record<string, ImageSourcePropType> = {
  "Priya Raman": require("../../assets/fyt/avatar-priya.png"),
  "Karthikeya Rao": require("../../assets/fyt/avatar-karthikeya.png"),
  "Vikram Menon": require("../../assets/fyt/avatar-vikram.png"),
  "Vikram Deshmukh": require("../../assets/fyt/avatar-vikram.png"),
};

/** Returns a local bundled trainer/mentor portrait asset when available. */
export function trainerAvatarFor(name: string): ImageSourcePropType | undefined {
  return AVATARS[name];
}
