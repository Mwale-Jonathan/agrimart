import React from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { AppContext } from "@/src/context/app-context";
import { Colors, Spacing, FontSize, BorderRadius } from "@/src/constants";
import { formatPrice, formatDate, formatPhone, getInitials } from "@/src/lib/helpers";
import { ProductCard } from "@/src/components/product-card";
import { ContactButtons } from "@/src/components/contact-buttons";
import { EmptyState } from "@/src/components/empty-state";

export default function SupplierProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getUserById, getProductsBySupplier } = React.use(AppContext);
  const supplier = getUserById(id);

  if (!supplier) {
    return <EmptyState icon="👤" title="Not Found" message="Supplier unavailable." actionLabel="Go Back" onAction={() => router.back()} />;
  }

  const supplierProducts = getProductsBySupplier(supplier.id).filter(p => p.availability !== "hidden");

  return (
    <ScrollView style={{ flex: 1, backgroundColor: Colors.background }} contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={{ alignItems: "center", padding: Spacing.xxl, backgroundColor: Colors.surface }}>
        <View style={{ width: 80, height: 80, borderRadius: 40, backgroundColor: supplier.avatarColor, justifyContent: "center", alignItems: "center", marginBottom: Spacing.md }}>
          <Text style={{ fontSize: FontSize.xxxl, fontWeight: "800", color: Colors.textInverse }}>{getInitials(supplier.name)}</Text>
        </View>
        <Text style={{ fontSize: FontSize.xxl, fontWeight: "800", color: Colors.text }}>{supplier.name}</Text>
        <Text style={{ fontSize: FontSize.md, color: Colors.textSecondary, marginTop: Spacing.sm }}>📍 {supplier.location}, {supplier.province}</Text>
        <Text selectable style={{ fontSize: FontSize.sm, color: Colors.textSecondary, marginTop: Spacing.sm }}>📞 {formatPhone(supplier.phone)}</Text>
        <Text style={{ fontSize: FontSize.xs, color: Colors.textTertiary, marginTop: Spacing.sm }}>Joined {formatDate(supplier.joinedDate)}</Text>
        <View style={{ marginTop: Spacing.xl, width: "100%" }}>
          <ContactButtons phone={supplier.phone} />
        </View>
      </View>

      <View style={{ flexDirection: "row", gap: Spacing.md, padding: Spacing.lg }}>
        {[{ v: supplierProducts.length, l: "Products", c: Colors.primary }, { v: supplierProducts.filter(p => p.availability === "available").length, l: "Active", c: Colors.available }].map(s => (
          <View key={s.l} style={{ flex: 1, backgroundColor: Colors.surface, borderRadius: BorderRadius.md, padding: Spacing.md, alignItems: "center" }}>
            <Text style={{ fontSize: FontSize.xxl, fontWeight: "800", color: s.c }}>{s.v}</Text>
            <Text style={{ fontSize: FontSize.xs, color: Colors.textSecondary }}>{s.l}</Text>
          </View>
        ))}
      </View>

      <View style={{ paddingHorizontal: Spacing.lg }}>
        <Text style={{ fontSize: FontSize.xl, fontWeight: "700", color: Colors.text, marginBottom: Spacing.md }}>Products</Text>
        {supplierProducts.length === 0 ? (
          <EmptyState icon="📦" title="No Products" message="No products listed yet." />
        ) : (
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: Spacing.md }}>
            {supplierProducts.map(p => <View key={p.id} style={{ width: "48%" }}><ProductCard product={p} /></View>)}
          </View>
        )}
      </View>
    </ScrollView>
  );
}
