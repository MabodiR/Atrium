import { Link } from "expo-router";
import { ScrollView, Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { brand, colors, spaces, spacing, radii, typography } from "@atrium/design-tokens";
export default function Welcome() {
  return (
    <SafeAreaView style={s.safe}>
      <ScrollView contentContainerStyle={s.content}>
        <Text accessibilityRole="header" style={s.brand}>
          {brand.productName}
        </Text>
        <Text style={s.label}>YOUR NEXT CHAPTER</Text>
        <Text style={s.heading}>Good things begin with people.</Text>
        <Text style={s.body}>
          {brand.tagline} One account, separate spaces for your personal and
          professional life.
        </Text>
        {spaces.map((space) => (
          <View
            key={space.id}
            style={[s.card, { borderLeftColor: space.color }]}
          >
            <Text style={s.title}>{space.name}</Text>
            <Text style={s.body}>{space.description}</Text>
            <Text style={s.status}>
              {space.enabled ? "First space · in development" : "Coming later"}
            </Text>
          </View>
        ))}
        <Link href="/(tabs)/explore" style={s.button}>
          Preview navigation
        </Link>
        <Text style={s.note}>
          18+ · Development preview · Provisional brand. Accounts are not
          available yet.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.cloud },
  content: { padding: spacing.lg, paddingBottom: 45 },
  brand: {
    fontSize: 30,
    fontWeight: "800",
    color: colors.navy,
    marginBottom: 35,
  },
  label: {
    fontSize: 12,
    letterSpacing: 2,
    color: colors.violet,
    fontWeight: "700",
  },
  heading: {
    fontSize: 42,
    lineHeight: 47,
    fontWeight: "700",
    color: colors.navy,
    marginVertical: 18,
  },
  body: { fontSize: typography.body, lineHeight: 25, color: "#536079" },
  card: {
    padding: 20,
    marginTop: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    backgroundColor: "white",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.navy,
    marginBottom: 7,
  },
  status: { fontSize: 13, color: "#536079", marginTop: 12 },
  button: {
    backgroundColor: colors.violet,
    color: "white",
    textAlign: "center",
    padding: 17,
    borderRadius: radii.control,
    marginTop: 25,
    fontSize: typography.body,
    fontWeight: "700",
    overflow: "hidden",
  },
  note: { fontSize: 13, lineHeight: 20, color: "#536079", marginTop: 20 },
});
