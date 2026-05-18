import React from "react";
import { View, Text, ScrollView, Pressable, Alert } from "react-native";
import { router } from "expo-router";
import { AppContext } from "@/src/context/app-context";
import { Colors, Spacing, FontSize, BorderRadius } from "@/src/constants";
import { formatPrice } from "@/src/lib/helpers";
import { AvailabilityBadge } from "@/src/components/availability-badge";
import { EmptyState } from "@/src/components/empty-state";

export default function FarmerListingsScreen() {
  const { currentUser, products, deleteProduct, markSoldOut } = React.use(AppContext);
  const myProducts = products.filter(p => p.supplierId === currentUser?.id);

  const handleDelete = (id: string, name: string) => {
    Alert.alert("Delete Product", `Remove "${name}" from your listings?`, [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => deleteProduct(id) },
    ]);
  };

  const handleSoldOut = (id: string, name: string) => {
    Alert.alert("Mark Sold Out", `Mark "${name}" as sold out?`, [
      { text: "Cancel", style: "cancel" },
      { text: "Confirm", onPress: () => markSoldOut(id) },
    ]);
  };

  if (myProducts.length === 0) {
    return <EmptyState icon="📦" title="No Listings" message="You haven't listed any products yet." actionLabel="Add Product" onAction={() => router.push("/products/create")} />;
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: Colors.background }} contentContainerStyle={{ padding: Spacing.lg, paddingBottom: 40 }}>
      <Text style={{ fontSize: FontSize.sm, color: Colors.textSecondary, marginBottom: Spacing.lg }}>{myProducts.length} listing{myProducts.length !== 1 ? "s" : ""}</Text>

      <View style={{ gap: Spacing.md }}>
        {myProducts.map(product => (
          <View key={product.id} style={{ backgroundColor: Colors.surface, borderRadius: BorderRadius.lg, borderCurve: "continuous", overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
            <Pressable onPress={() => router.push(`/products/${product.id}`)} style={{ padding: Spacing.lg }}>
              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: FontSize.lg, fontWeight: "700", color: Colors.text }}>{product.name}</Text>
                  <Text style={{ fontSize: FontSize.md, color: Colors.primary, fontWeight: "600", marginTop: 4 }}>{formatPrice(product.price)} / {product.unit}</Text>
                  <Text style={{ fontSize: FontSize.sm, color: Colors.textSecondary, marginTop: 4 }}>Qty: {product.quantity} · {product.location}</Text>
                </View>
                <AvailabilityBadge status={product.availability} size="sm" />
              </View>
            </Pressable>

            {/* Actions */}
            <View style={{ flexDirection: "row", borderTopWidth: 1, borderTopColor: Colors.divider }}>
              <Pressable onPress={() => router.push(`/farmer/edit-product/${product.id}`)} style={({ pressed }) => ({ flex: 1, paddingVertical: Spacing.md, alignItems: "center", backgroundColor: pressed ? Colors.borderLight : "transparent" })}>
                <Text style={{ fontSize: FontSize.sm, fontWeight: "600", color: Colors.primary }}>✏️ Edit</Text>
              </Pressable>
              {product.availability !== "sold_out" && (
                <Pressable onPress={() => handleSoldOut(product.id, product.name)} style={({ pressed }) => ({ flex: 1, paddingVertical: Spacing.md, alignItems: "center", backgroundColor: pressed ? Colors.borderLight : "transparent", borderLeftWidth: 1, borderLeftColor: Colors.divider })}>
                  <Text style={{ fontSize: FontSize.sm, fontWeight: "600", color: Colors.accent }}>🚫 Sold Out</Text>
                </Pressable>
              )}
              <Pressable onPress={() => handleDelete(product.id, product.name)} style={({ pressed }) => ({ flex: 1, paddingVertical: Spacing.md, alignItems: "center", backgroundColor: pressed ? Colors.dangerLight : "transparent", borderLeftWidth: 1, borderLeftColor: Colors.divider })}>
                <Text style={{ fontSize: FontSize.sm, fontWeight: "600", color: Colors.danger }}>🗑 Delete</Text>
              </Pressable>
            </View>
          </View>
        ))}
      </View>

      <Pressable onPress={() => router.push("/products/create")} style={({ pressed }) => ({ marginTop: Spacing.xl, backgroundColor: pressed ? Colors.primaryDark : Colors.primary, borderRadius: BorderRadius.md, borderCurve: "continuous", paddingVertical: Spacing.lg, alignItems: "center" })}>
        <Text style={{ fontSize: FontSize.md, fontWeight: "700", color: Colors.textInverse }}>➕ Add New Product</Text>
      </Pressable>
    </ScrollView>
  );
}
