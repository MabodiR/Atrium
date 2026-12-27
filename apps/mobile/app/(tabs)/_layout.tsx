import { Tabs } from "expo-router";
import { colors } from "@atrium/design-tokens";
export default function Shell() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.violet,
        headerTitle: "Dating · navigation preview",
      }}
    >
      <Tabs.Screen name="connect" options={{ title: "Connect" }} />
      <Tabs.Screen name="explore" options={{ title: "Explore" }} />
      <Tabs.Screen name="inbox" options={{ title: "Inbox" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  );
}
