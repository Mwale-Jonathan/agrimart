import React, { useState, useMemo } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { router } from "expo-router";
import { AppContext } from "@/src/context/app-context";
import { Colors, Spacing, FontSize, BorderRadius } from "@/src/constants";
import { formatPrice } from "@/src/lib/helpers";

export default function PriceCompareScreen() {
  const { products, allUsers } = React.use(AppContext);

  const productGroups = useMemo(() => {
    const groups = new Map<string, typeof products>();
    products.filter(p => p.availability !== "hidden").forEach(p => {
      const key = p.name.toLowerCase();
      const existing = groups.get(key) || [];
      existing.push(p);
      groups.set(key, existing);
    });
    return Array.from(groups.entries()).filter(([, items]) => items.length >= 2).sort((a, b) => a[0].localeCompare(b[0]));
  }, [products]);

  const getName = (sid: string) => allUsers.find(u => u.id === sid)?.name || "Unknown";

  return (
    <ScrollView style={{ flex: 1, backgroundColor: Colors.background }} contentContainerStyle={{ padding: Spacing.lg, paddingBottom: 40 }}>
      <Text style={{ fontSize: FontSize.sm, color: Colors.textSecondary, marginBottom: Spacing.lg }}>Compare prices across suppliers for the same product.</Text>

      {productGroups.length === 0 ? (
        <View style={{ padding: Spacing.xxl, alignItems: "center" }}>
          <Text style={{ fontSize: 40, marginBottom: Spacing.md }}>📊</Text>
          <Text style={{ fontSize: FontSize.md, color: Colors.textSecondary, textAlign: "center" }}>No products with multiple suppliers to compare yet.</Text>
        </View>
      ) : (
        <View style={{ gap: Spacing.xl }}>
          {productGroups.map(([name, items]) => {
            const sorted = [...items].sort((a, b) => a.price - b.price);
            const min = sorted[0].price;
            const max = sorted[sorted.length - 1].price;
            return (
              <View key={name} style={{ backgroundColor: Colors.surface, borderRadius: BorderRadius.lg, borderCurve: "continuous", overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
                <View style={{ padding: Spacing.lg, backgroundColor: Colors.primaryFaint, borderBottomWidth: 1, borderBottomColor: Colors.border }}>
                  <Text style={{ fontSize: FontSize.lg, fontWeight: "700", color: Colors.text }}>{sorted[0].name}</Text>
                  <Text style={{ fontSize: FontSize.sm, color: Colors.textSecondary, marginTop: 4 }}>
                    {sorted.length} suppliers · {formatPrice(min)} – {formatPrice(max)} per {sorted[0].unit}
                  </Text>
                </View>
                {sorted.map((p, i) => (
                  <Pressable key={p.id} onPress={() => router.push(`/products/${p.id}`)} style={({ pressed }) => ({
                    flexDirection: "row", alignItems: "center", padding: Spacing.md,
                    backgroundColor: pressed ? Colors.borderLight : i === 0 ? "rgba(22,163,74,0.04)" : "transparent",
                    borderTopWidth: i > 0 ? 1 : 0, borderTopColor: Colors.divider,
                    borderLeftWidth: i === 0 ? 3 : 0, borderLeftColor: Colors.primary,
                  })}>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: FontSize.md, fontWeight: "600", color: Colors.text }}>
                        {getName(p.supplierId)} {i === 0 ? "⭐" : ""}
                      </Text>
                      <Text style={{ fontSize: FontSize.xs, color: Colors.textSecondary }}>{p.location}, {p.province}</Text>
                    </View>
                    <Text style={{ fontSize: FontSize.lg, fontWeight: "700", color: i === 0 ? Colors.available : Colors.text }}>{formatPrice(p.price)}</Text>
                  </Pressable>
                ))}
              </View>
            );
          })}
        </View>
      )}
    </ScrollView>
  );
}
