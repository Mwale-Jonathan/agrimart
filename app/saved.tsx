import React from "react";
import { View, ScrollView } from "react-native";
import { AppContext } from "@/src/context/app-context";
import { Colors, Spacing } from "@/src/constants";
import { ProductCard } from "@/src/components/product-card";
import { EmptyState } from "@/src/components/empty-state";

export default function SavedProductsScreen() {
  const { savedProducts, products, allUsers } = React.use(AppContext);
  const saved = savedProducts.map(s => products.find(p => p.id === s.productId)).filter(Boolean) as typeof products;
  const getName = (sid: string) => allUsers.find(u => u.id === sid)?.name || "";

  if (saved.length === 0) return <EmptyState icon="💾" title="No Saved Products" message="Products you bookmark will appear here. Tap the heart on any product to save it." />;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: Colors.background }} contentContainerStyle={{ padding: Spacing.lg, paddingBottom: 40 }}>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: Spacing.md }}>
        {saved.map(p => <View key={p.id} style={{ width: "48%" }}><ProductCard product={p} supplierName={getName(p.supplierId)} /></View>)}
      </View>
    </ScrollView>
  );
}
