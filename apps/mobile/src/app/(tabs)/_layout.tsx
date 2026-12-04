import { Tabs } from "expo-router";
import type { ColorValue } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Icon, type IconName } from "../../components";
import { font, usePalette } from "../../theme";

const tab = (title: string, icon: IconName) => ({
  title,
  tabBarIcon: ({ color, focused }: { color: ColorValue; focused: boolean }) => (
    <Icon name={icon} size={24} weight={focused ? "fill" : "regular"} color={color} />
  ),
});

/** Learner shell (v3): Home, Explore, Bookings, Profile. Active = solid ink icon & label. */
export default function LearnerTabs() {
  const p = usePalette();
  const insets = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: p.ink,
        tabBarInactiveTintColor: p.ink3,
        tabBarStyle: {
          backgroundColor: p.surface,
          borderTopColor: p.line,
          borderTopWidth: 1,
          height: 62 + insets.bottom,
          paddingTop: 8,
          paddingBottom: Math.max(insets.bottom, 8),
        },
        tabBarItemStyle: { height: 50, justifyContent: "center" },
        tabBarLabelStyle: { fontFamily: font.sansMedium, fontSize: 12, lineHeight: 14, marginTop: 2 },
        sceneStyle: { backgroundColor: p.paper },
      }}
    >
      <Tabs.Screen name="home" options={tab("Home", "home")} />
      <Tabs.Screen name="explore" options={tab("Explore", "explore")} />
      <Tabs.Screen name="bookings" options={tab("Bookings", "calendar")} />
      <Tabs.Screen name="profile" options={tab("Profile", "profile")} />
    </Tabs>
  );
}
