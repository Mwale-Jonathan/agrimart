import React from "react";
import { View, Text, ScrollView } from "react-native";
import { Colors, Spacing, FontSize, BorderRadius } from "@/src/constants";

export default function PredictionsScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: Colors.background }} contentContainerStyle={{ padding: Spacing.lg, paddingBottom: 40 }}>
      {/* Placeholder hero */}
      <View style={{ alignItems: "center", paddingVertical: 40, backgroundColor: Colors.surface, borderRadius: BorderRadius.xl, borderCurve: "continuous", marginBottom: Spacing.xl }}>
        <Text style={{ fontSize: 64, marginBottom: Spacing.lg }}>📈</Text>
        <Text style={{ fontSize: FontSize.xxl, fontWeight: "800", color: Colors.text }}>Price Predictions</Text>
        <Text style={{ fontSize: FontSize.md, color: Colors.textSecondary, marginTop: Spacing.sm, textAlign: "center", paddingHorizontal: Spacing.xxl }}>
          AI-powered price trend analysis for Zambian agricultural products.
        </Text>
        <View style={{ marginTop: Spacing.xl, backgroundColor: Colors.accentLight, paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md, borderRadius: BorderRadius.full }}>
          <Text style={{ fontSize: FontSize.md, fontWeight: "700", color: Colors.accentDark }}>🚀 Coming Soon</Text>
        </View>
      </View>

      {/* Mock preview */}
      <Text style={{ fontSize: FontSize.lg, fontWeight: "700", color: Colors.text, marginBottom: Spacing.md }}>What to Expect</Text>
      {[
        { icon: "📊", title: "Price Trend Charts", desc: "Visualize price trends for maize, tomatoes, and other crops over time." },
        { icon: "🔮", title: "Future Price Estimates", desc: "Machine learning models will predict price changes based on seasons and supply." },
        { icon: "📍", title: "Location-Based Analysis", desc: "Prices may vary by region. Get predictions specific to your area." },
        { icon: "⚠️", title: "Estimates Only", desc: "Predictions are based on historical data and patterns. Actual prices may differ." },
      ].map(item => (
        <View key={item.title} style={{ flexDirection: "row", gap: Spacing.md, padding: Spacing.lg, backgroundColor: Colors.surface, borderRadius: BorderRadius.md, borderCurve: "continuous", marginBottom: Spacing.sm, boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}>
          <Text style={{ fontSize: 28 }}>{item.icon}</Text>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: FontSize.md, fontWeight: "600", color: Colors.text }}>{item.title}</Text>
            <Text style={{ fontSize: FontSize.sm, color: Colors.textSecondary, marginTop: 4, lineHeight: 20 }}>{item.desc}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}
