import { Text, View } from "react-native";
import { Link } from "expo-router";
export default function Screen() {
  return (
    <View style={{ flex: 1, padding: 24, backgroundColor: "#F7F8FC" }}>
      <Text
        testID="preview-heading-profile" accessibilityRole="header"
        style={{ fontSize: 28, fontWeight: "700", color: "#14213D" }}
      >
        Profile
      </Text>
      <Text
        style={{
          fontSize: 16,
          lineHeight: 26,
          marginVertical: 20,
          color: "#536079",
        }}
      >
        Navigation preview only. This area will become available after secure
        accounts and Dating profiles are implemented.
      </Text>
      <Link
        href="/"
        style={{ fontSize: 16, color: "#7056D8", paddingVertical: 12 }}
      >
        Back to welcome
      </Link>
    </View>
  );
}
