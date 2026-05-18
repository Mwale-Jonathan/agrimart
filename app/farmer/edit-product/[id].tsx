import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Pressable, ScrollView, Alert } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { AppContext } from "@/src/context/app-context";
import { Colors, Spacing, FontSize, BorderRadius } from "@/src/constants";
import { CATEGORIES } from "@/src/data/mock-data";
import { EmptyState } from "@/src/components/empty-state";
import type { ProductUnit, AvailabilityStatus } from "@/src/types";

const UNITS: ProductUnit[] = ["kg", "25kg bag", "50kg bag", "crate", "bunch", "tonne", "litre", "piece"];
const STATUSES: { value: AvailabilityStatus; label: string }[] = [
  { value: "available", label: "Available" },
  { value: "limited", label: "Limited Stock" },
  { value: "sold_out", label: "Sold Out" },
  { value: "hidden", label: "Hidden" },
];

export default function EditProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getProductById, updateProduct } = React.use(AppContext);
  const product = getProductById(id);

  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [price, setPrice] = useState("");
  const [unit, setUnit] = useState<ProductUnit>("kg");
  const [quantity, setQuantity] = useState("");
  const [description, setDescription] = useState("");
  const [availability, setAvailability] = useState<AvailabilityStatus>("available");

  useEffect(() => {
    if (product) {
      setName(product.name);
      setCategoryId(product.categoryId);
      setPrice(String(product.price));
      setUnit(product.unit);
      setQuantity(String(product.quantity));
      setDescription(product.description);
      setAvailability(product.availability);
    }
  }, [product]);

  if (!product) return <EmptyState icon="🔍" title="Not Found" message="Product not found." actionLabel="Go Back" onAction={() => router.back()} />;

  const handleSave = () => {
    if (!name.trim() || !price) { Alert.alert("Error", "Name and price are required."); return; }
    updateProduct(product.id, { name: name.trim(), categoryId, price: parseFloat(price), unit, quantity: parseInt(quantity, 10) || 0, description: description.trim(), availability });
    Alert.alert("Updated", "Product updated successfully!", [{ text: "OK", onPress: () => router.back() }]);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: Colors.background }} contentContainerStyle={{ padding: Spacing.lg, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
      <Text style={{ fontSize: FontSize.sm, fontWeight: "600", color: Colors.text, marginBottom: Spacing.sm }}>Product Name</Text>
      <TextInput value={name} onChangeText={setName} style={{ backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: BorderRadius.md, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, fontSize: FontSize.md, color: Colors.text, marginBottom: Spacing.lg }} />

      <Text style={{ fontSize: FontSize.sm, fontWeight: "600", color: Colors.text, marginBottom: Spacing.sm }}>Category</Text>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: Spacing.sm, marginBottom: Spacing.lg }}>
        {CATEGORIES.map(cat => (
          <Pressable key={cat.id} onPress={() => setCategoryId(cat.id)} style={{ flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm, borderRadius: BorderRadius.full, backgroundColor: categoryId === cat.id ? Colors.primary : Colors.surface, borderWidth: 1, borderColor: categoryId === cat.id ? Colors.primary : Colors.border }}>
            <Text style={{ fontSize: 14 }}>{cat.icon}</Text>
            <Text style={{ fontSize: FontSize.sm, fontWeight: "600", color: categoryId === cat.id ? Colors.textInverse : Colors.text }}>{cat.name}</Text>
          </Pressable>
        ))}
      </View>

      <View style={{ flexDirection: "row", gap: Spacing.md, marginBottom: Spacing.lg }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: FontSize.sm, fontWeight: "600", color: Colors.text, marginBottom: Spacing.sm }}>Price (ZMW)</Text>
          <TextInput value={price} onChangeText={setPrice} keyboardType="numeric" style={{ backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: BorderRadius.md, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, fontSize: FontSize.md, color: Colors.text }} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: FontSize.sm, fontWeight: "600", color: Colors.text, marginBottom: Spacing.sm }}>Quantity</Text>
          <TextInput value={quantity} onChangeText={setQuantity} keyboardType="numeric" style={{ backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: BorderRadius.md, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, fontSize: FontSize.md, color: Colors.text }} />
        </View>
      </View>

      <Text style={{ fontSize: FontSize.sm, fontWeight: "600", color: Colors.text, marginBottom: Spacing.sm }}>Unit</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: Spacing.lg }} contentContainerStyle={{ gap: Spacing.sm }}>
        {UNITS.map(u => (
          <Pressable key={u} onPress={() => setUnit(u)} style={{ paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm, borderRadius: BorderRadius.full, backgroundColor: unit === u ? Colors.primary : Colors.surface, borderWidth: 1, borderColor: unit === u ? Colors.primary : Colors.border }}>
            <Text style={{ fontSize: FontSize.sm, fontWeight: "600", color: unit === u ? Colors.textInverse : Colors.text }}>{u}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <Text style={{ fontSize: FontSize.sm, fontWeight: "600", color: Colors.text, marginBottom: Spacing.sm }}>Status</Text>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: Spacing.sm, marginBottom: Spacing.lg }}>
        {STATUSES.map(s => (
          <Pressable key={s.value} onPress={() => setAvailability(s.value)} style={{ paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm, borderRadius: BorderRadius.full, backgroundColor: availability === s.value ? Colors.primary : Colors.surface, borderWidth: 1, borderColor: availability === s.value ? Colors.primary : Colors.border }}>
            <Text style={{ fontSize: FontSize.sm, fontWeight: "600", color: availability === s.value ? Colors.textInverse : Colors.text }}>{s.label}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={{ fontSize: FontSize.sm, fontWeight: "600", color: Colors.text, marginBottom: Spacing.sm }}>Description</Text>
      <TextInput value={description} onChangeText={setDescription} multiline numberOfLines={4} textAlignVertical="top" style={{ backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: BorderRadius.md, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, fontSize: FontSize.md, color: Colors.text, minHeight: 100, marginBottom: Spacing.xxl }} />

      <Pressable onPress={handleSave} style={({ pressed }) => ({ backgroundColor: pressed ? Colors.primaryDark : Colors.primary, borderRadius: BorderRadius.md, borderCurve: "continuous", paddingVertical: Spacing.lg, alignItems: "center" })}>
        <Text style={{ fontSize: FontSize.lg, fontWeight: "700", color: Colors.textInverse }}>Save Changes</Text>
      </Pressable>
    </ScrollView>
  );
}
