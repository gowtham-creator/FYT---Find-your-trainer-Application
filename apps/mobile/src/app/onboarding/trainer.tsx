import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { backend } from "../../backend";
import { Banner, Button, Screen, TextField, TopBar, Txt } from "../../components";
import { appEnv } from "../../config/env";
import { useSessionStore } from "../../session/store";

/**
 * Verification screen when a phone number not yet linked as a verified academy
 * trainer signs in under the "Trainer" option. Prevents unverified users from
 * self-publishing while allowing link requests and Learner / Dev switching.
 */
export default function TrainerOnboardingScreen() {
  const router = useRouter();
  const set = useSessionStore((s) => s.set);
  const phone = useSessionStore((s) => s.authUser?.phone);
  const [institute, setInstitute] = useState("");
  const [track, setTrack] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submitRequest = () => {
    if (institute.trim().length < 2 || track.trim().length < 2) {
      setError("Enter your academy name and primary teaching track.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const switchToLearner = () => {
    set({ loginIntent: "learner", workspaceMode: "learner" });
    router.replace("/onboarding/segment" as never);
  };

  return (
    <Screen
      header={<TopBar title="Trainer verification" onBack={() => void backend().signOut()} />}
      footer={
        <View style={styles.footer}>
          <Button
            label={submitted ? "Verification requested" : "Request trainer link"}
            onPress={submitRequest}
            disabled={submitted}
          />
          {appEnv.authBypass ? (
            <Button
              label="Preview Priya Raman trainer workspace"
              variant="tonal"
              onPress={() => set({ workspaceMode: "trainer" })}
            />
          ) : null}
          <Button label="Continue as Student or Working Pro" variant="secondary" onPress={switchToLearner} />
        </View>
      }
    >
      <View style={styles.head}>
        <Txt variant="h1" accessibilityRole="header">
          Link your instructor profile
        </Txt>
        <Txt variant="body" tone="ink2">
          Trainer workspaces open automatically for mobile numbers linked by an academy admin ({phone ?? "this number"} is not linked yet).
        </Txt>
      </View>

      {submitted ? (
        <Banner tone="info" icon="check-circle">
          Request queued for academy ops: {institute.trim()} ({track.trim()}) will be linked to your number once verified.
        </Banner>
      ) : null}

      <TextField
        label="Academy or institute name"
        value={institute}
        onChangeText={setInstitute}
        placeholder="e.g. Vidyarth Tech Academy, Ameerpet"
      />
      <TextField
        label="Primary teaching stack"
        value={track}
        onChangeText={setTrack}
        placeholder="e.g. MERN Stack, AWS and Kubernetes"
      />
      <TextField
        label="Official email (for calendar invites)"
        value={email}
        onChangeText={setEmail}
        placeholder="priya@vidyarth.in"
        keyboardType="email-address"
        autoCapitalize="none"
        error={error}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  head: { gap: 8, paddingTop: 12 },
  footer: { gap: 10 },
});
