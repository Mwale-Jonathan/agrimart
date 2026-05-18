import React from "react";
import { View, Text, Pressable } from "react-native";
import { Link } from "expo-router";
import { Colors, Spacing, FontSize, BorderRadius } from "@/src/constants";

export default function NotFoundScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: Colors.background, padding: Spacing.xxl }}>
      <Text style={{ fontSize: 64, marginBottom: Spacing.lg }}>🌾</Text>
      <Text style={{ fontSize: FontSize.xxl, fontWeight: "800", color: Colors.text }}>Page Not Found</Text>
      <Text style={{ fontSize: FontSize.md, color: Colors.textSecondary, marginTop: Spacing.sm, textAlign: "center" }}>The page you're looking for doesn't exist.</Text>
      <Link href="/" asChild>
        <Pressable style={{ marginTop: Spacing.xxl, backgroundColor: Colors.primary, paddingHorizontal: Spacing.xxl, paddingVertical: Spacing.md, borderRadius: BorderRadius.md, borderCurve: "continuous" }}>
          <Text style={{ fontSize: FontSize.md, fontWeight: "600", color: Colors.textInverse }}>Go Home</Text>
        </Pressable>
      </Link>
    </View>
  );
}
