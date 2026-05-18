import React, { useState } from "react";
import { View, Text, TextInput, Pressable, ScrollView, Alert } from "react-native";
import { router } from "expo-router";
import { AppContext } from "@/src/context/app-context";
import { Colors, Spacing, FontSize, BorderRadius } from "@/src/constants";
import { CATEGORIES } from "@/src/data/mock-data";
import type { ProductUnit, AvailabilityStatus } from "@/src/types";

const UNITS: ProductUnit[] = ["kg", "25kg bag", "50kg bag", "crate", "bunch", "tonne", "litre", "piece"];

export default function CreateProductScreen() {
  const { currentUser, addProduct } = React.use(AppContext);
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [price, setPrice] = useState("");
  const [unit, setUnit] = useState<ProductUnit>("kg");
  const [quantity, setQuantity] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState(currentUser?.location || "");

  const handleSubmit = () => {
    if (!name.trim() || !categoryId || !price || !quantity) {
      Alert.alert("Error", "Please fill in all required fields (name, category, price, quantity)");
      return;
    }
    addProduct({
      name: name.trim(),
      categoryId,
      price: parseFloat(price),
      unit,
      quantity: parseInt(quantity, 10),
      description: description.trim(),
      imageUrl: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=300&fit=crop",
      supplierId: currentUser?.id || "",
      location: location.trim() || currentUser?.location || "Lusaka",
      province: currentUser?.province || "Lusaka",
      latitude: -15.3875 + (Math.random() - 0.5) * 0.5,
      longitude: 28.3228 + (Math.random() - 0.5) * 0.5,
      availability: "available" as AvailabilityStatus,
    });
    Alert.alert("Success", "Product listed successfully!", [{ text: "OK", onPress: () => router.back() }]);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: Colors.background }} contentContainerStyle={{ padding: Spacing.lg, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
      {/* Image placeholder */}
      <Pressable style={{ height: 160, backgroundColor: Colors.borderLight, borderRadius: BorderRadius.lg, borderCurve: "continuous", justifyContent: "center", alignItems: "center", borderWidth: 2, borderColor: Colors.border, borderStyle: "dashed", marginBottom: Spacing.xl }}>
        <Text style={{ fontSize: 36, marginBottom: Spacing.sm }}>📷</Text>
        <Text style={{ fontSize: FontSize.md, fontWeight: "600", color: Colors.textSecondary }}>Add Product Photo</Text>
        <Text style={{ fontSize: FontSize.xs, color: Colors.textTertiary, marginTop: 4 }}>Tap to upload (demo)</Text>
      </Pressable>

      {/* Product Name */}
      <Text style={{ fontSize: FontSize.sm, fontWeight: "600", color: Colors.text, marginBottom: Spacing.sm }}>Product Name *</Text>
      <TextInput value={name} onChangeText={setName} placeholder="e.g. White Maize, Tomatoes" placeholderTextColor={Colors.textTertiary} style={{ backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: BorderRadius.md, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, fontSize: FontSize.md, color: Colors.text, marginBottom: Spacing.lg }} />

      {/* Category */}
      <Text style={{ fontSize: FontSize.sm, fontWeight: "600", color: Colors.text, marginBottom: Spacing.sm }}>Category *</Text>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: Spacing.sm, marginBottom: Spacing.lg }}>
        {CATEGORIES.map(cat => (
          <Pressable key={cat.id} onPress={() => setCategoryId(cat.id)} style={{ flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm, borderRadius: BorderRadius.full, backgroundColor: categoryId === cat.id ? Colors.primary : Colors.surface, borderWidth: 1, borderColor: categoryId === cat.id ? Colors.primary : Colors.border }}>
            <Text style={{ fontSize: 14 }}>{cat.icon}</Text>
            <Text style={{ fontSize: FontSize.sm, fontWeight: "600", color: categoryId === cat.id ? Colors.textInverse : Colors.text }}>{cat.name}</Text>
          </Pressable>
        ))}
      </View>

      {/* Price & Unit */}
      <View style={{ flexDirection: "row", gap: Spacing.md, marginBottom: Spacing.lg }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: FontSize.sm, fontWeight: "600", color: Colors.text, marginBottom: Spacing.sm }}>Price (ZMW) *</Text>
          <TextInput value={price} onChangeText={setPrice} placeholder="0" placeholderTextColor={Colors.textTertiary} keyboardType="numeric" style={{ backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: BorderRadius.md, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, fontSize: FontSize.md, color: Colors.text }} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: FontSize.sm, fontWeight: "600", color: Colors.text, marginBottom: Spacing.sm }}>Quantity *</Text>
          <TextInput value={quantity} onChangeText={setQuantity} placeholder="0" placeholderTextColor={Colors.textTertiary} keyboardType="numeric" style={{ backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: BorderRadius.md, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, fontSize: FontSize.md, color: Colors.text }} />
        </View>
      </View>

      {/* Unit */}
      <Text style={{ fontSize: FontSize.sm, fontWeight: "600", color: Colors.text, marginBottom: Spacing.sm }}>Unit *</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: Spacing.lg }} contentContainerStyle={{ gap: Spacing.sm }}>
        {UNITS.map(u => (
          <Pressable key={u} onPress={() => setUnit(u)} style={{ paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm, borderRadius: BorderRadius.full, backgroundColor: unit === u ? Colors.primary : Colors.surface, borderWidth: 1, borderColor: unit === u ? Colors.primary : Colors.border }}>
            <Text style={{ fontSize: FontSize.sm, fontWeight: "600", color: unit === u ? Colors.textInverse : Colors.text }}>{u}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Description */}
      <Text style={{ fontSize: FontSize.sm, fontWeight: "600", color: Colors.text, marginBottom: Spacing.sm }}>Description</Text>
      <TextInput value={description} onChangeText={setDescription} placeholder="Describe your product..." placeholderTextColor={Colors.textTertiary} multiline numberOfLines={4} textAlignVertical="top" style={{ backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: BorderRadius.md, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, fontSize: FontSize.md, color: Colors.text, minHeight: 100, marginBottom: Spacing.lg }} />

      {/* Location */}
      <Text style={{ fontSize: FontSize.sm, fontWeight: "600", color: Colors.text, marginBottom: Spacing.sm }}>Location</Text>
      <TextInput value={location} onChangeText={setLocation} placeholder="e.g. Chongwe, Kafue" placeholderTextColor={Colors.textTertiary} style={{ backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: BorderRadius.md, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, fontSize: FontSize.md, color: Colors.text, marginBottom: Spacing.xxl }} />

      {/* Submit */}
      <Pressable onPress={handleSubmit} style={({ pressed }) => ({ backgroundColor: pressed ? Colors.primaryDark : Colors.primary, borderRadius: BorderRadius.md, borderCurve: "continuous", paddingVertical: Spacing.lg, alignItems: "center" })}>
        <Text style={{ fontSize: FontSize.lg, fontWeight: "700", color: Colors.textInverse }}>List Product</Text>
      </Pressable>
    </ScrollView>
  );
}
