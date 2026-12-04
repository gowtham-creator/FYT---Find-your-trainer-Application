import { Tabs } from "expo-router";
import type { ColorValue } from "react-native";
import { FloatingGlassDock, Icon, type IconName } from "../../components";
import { font, usePalette } from "../../theme";

const tab = (title: string, icon: IconName) => ({
  title,
  tabBarIcon: ({ color, focused }: { color: ColorValue; focused: boolean }) => (
    <Icon name={icon} size={22} weight={focused ? "fill" : "regular"} color={color} />
  ),
});

/** Trainer shell synced 1:1 with FYT Liquid Glass Floating Dock. */
export default function TrainerTabs() {
  const p = usePalette();
  return (
    <Tabs
      tabBar={(props) => <FloatingGlassDock {...props} />}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: p.accent,
        tabBarInactiveTintColor: p.ink3,
        tabBarLabelStyle: { fontFamily: font.sansSemi, fontSize: 12, lineHeight: 16 },
        sceneStyle: { backgroundColor: p.paper },
      }}
    >
      <Tabs.Screen name="home" options={tab("Today", "home")} />
      <Tabs.Screen name="schedule" options={tab("Schedule", "calendar")} />
      <Tabs.Screen name="sessions" options={tab("Sessions", "people")} />
      <Tabs.Screen name="profile" options={tab("Profile", "profile")} />
    </Tabs>
  );
}
