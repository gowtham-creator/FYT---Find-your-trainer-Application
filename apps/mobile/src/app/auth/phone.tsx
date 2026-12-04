import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { normalizeIndianPhone } from "@fyt/domain";
import { backend, BackendError } from "../../backend";
import { Button, FadeUp, FytSymbol, Icon, Screen, TextField, Txt } from "../../components";
import { OpenDemos } from "../../features/auth/AuthAside";
import { appEnv } from "../../config/env";
import { messageFor } from "../../lib/messages";
import { useSessionStore } from "../../session/store";
import { font, usePalette, useTwoPane } from "../../theme";

/**
 * S02 Sign in, which is also the welcome: one screen, no tour, no social
 * proof. Under the form, this week's open demos run down the TimeRail
 * (or sit in the right pane on an iPhone Duo inner display).
 */
export default function PhoneEntry() {
  const p = usePalette();
  const router = useRouter();
  const set = useSessionStore((s) => s.set);
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const digits = value.replace(/\D/g, "");
  const valid = /^[6-9]\d{9}$/.test(digits);

  const send = useMutation({
    mutationFn: (phone: string) => backend().sendCode(phone),
    onSuccess: (_d, phone) => {
      set({ pendingPhone: phone });
      router.push("/auth/otp");
    },
    onError: (e) => setError(messageFor(e instanceof BackendError ? e.code : undefined)),
  });

  const submit = () => {
    const phone = normalizeIndianPhone(value);
    if (!phone) return setError("Enter the 10-digit number. It starts with 6, 7, 8 or 9.");
    setError(null);
    send.mutate(phone);
  };

  const twoPane = useTwoPane();
  return (
    <Screen
      aside={<OpenDemos />}
      footer={
        <View style={styles.footer}>
          <Button label="Send code" onPress={submit} disabled={!valid} loading={send.isPending} />
          <Txt variant="caption" tone="ink3" style={[styles.center, styles.regular]}>
            By continuing you agree to the{" "}
            <Txt variant="caption" tone="accent" style={styles.regular}>
              Terms
            </Txt>{" "}
            and{" "}
            <Txt variant="caption" tone="accent" style={styles.regular}>
              Privacy policy
            </Txt>
          </Txt>
        </View>
      }
    >
      <FadeUp index={0} style={styles.hero}>
        <FytSymbol size={36} />
        <View style={styles.headline}>
          <Txt variant="display" accessibilityRole="header">
            Try the class before you pay the fee
          </Txt>
          <Txt variant="body" tone="ink2">
            Free demo classes from institutes and trainers in Ameerpet, Madhapur and online. MERN, Java, DevOps, data science and testing.
          </Txt>
        </View>
      </FadeUp>
      <FadeUp index={1} style={styles.form}>
        <TextField
          label="Mobile number"
          value={value}
          onChangeText={(t) => {
            setValue(t.replace(/[^\d\s]/g, ""));
            if (error) setError(null);
          }}
          keyboardType="number-pad"
          textContentType="telephoneNumber"
          autoComplete="tel"
          maxLength={11}
          placeholder="98765 43210"
          returnKeyType="send"
          onSubmitEditing={submit}
          error={error}
          hint="We text a 6-digit code. No password to remember"
          mono
          prefix={
            <View style={[styles.prefix, { borderRightColor: p.lineStrong }]}>
              <Txt variant="mono" tone="ink3">
                +91
              </Txt>
            </View>
          }
        />
        {appEnv.authBypass ? (
          <View style={styles.dev}>
            <Icon name="info" size={16} color={p.ink3} />
            <Txt variant="caption" tone="ink3" style={[styles.flex, styles.regular]}>
              Dev build, no SMS is sent. Code{" "}
              <Txt variant="caption" mono tone="ink2">
                123456
              </Txt>
              .{" "}
              <Txt variant="caption" mono tone="ink2">
                90000 00001
              </Txt>{" "}
              signs in a student,{" "}
              <Txt variant="caption" mono tone="ink2">
                90000 00002
              </Txt>{" "}
              a working professional.
            </Txt>
          </View>
        ) : null}
      </FadeUp>
      {twoPane ? null : (
        <View style={styles.preview}>
          <OpenDemos />
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  regular: { fontFamily: font.sans },
  hero: { gap: 28, paddingTop: 12 },
  headline: { gap: 12, maxWidth: 560 },
  form: { gap: 12, paddingTop: 12 },
  prefix: { paddingRight: 10, borderRightWidth: 1, height: 22, justifyContent: "center" },
  dev: { flexDirection: "row", gap: 6, alignItems: "flex-start" },
  preview: { marginTop: 12 },
  footer: { gap: 14 },
  center: { textAlign: "center" },
});
