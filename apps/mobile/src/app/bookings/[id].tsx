import { useLocalSearchParams } from "expo-router";
import { Page } from "../../components";
import { SessionDetail } from "../../features/bookings/SessionDetail";
import { useUiStore } from "../../session/uiStore";

/** S18 Session detail on narrow windows (wide windows show it beside the Bookings list). */
export default function SessionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const sessions = useUiStore((s) => s.sessions);
  const session = sessions.find((s) => s.id === id) ?? sessions[0];
  return (
    <Page bottom>
      {session ? <SessionDetail session={session} /> : null}
    </Page>
  );
}
