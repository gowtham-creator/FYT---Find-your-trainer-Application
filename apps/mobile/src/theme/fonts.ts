import {
  Figtree_400Regular,
  Figtree_500Medium,
  Figtree_600SemiBold,
  Figtree_700Bold,
} from "@expo-google-fonts/figtree";
import { JetBrainsMono_400Regular, JetBrainsMono_500Medium } from "@expo-google-fonts/jetbrains-mono";
import { SourceSerif4_600SemiBold, SourceSerif4_700Bold } from "@expo-google-fonts/source-serif-4";
import { useFonts } from "expo-font";

/** Bundled editorial + technical font pairing: Source Serif 4 + Figtree + JetBrains Mono. */
export function useFytFonts(): [loaded: boolean, error: Error | null] {
  return useFonts({
    SourceSerif4_600SemiBold,
    SourceSerif4_700Bold,
    Figtree_400Regular,
    Figtree_500Medium,
    Figtree_600SemiBold,
    Figtree_700Bold,
    JetBrainsMono_400Regular,
    JetBrainsMono_500Medium,
  });
}
