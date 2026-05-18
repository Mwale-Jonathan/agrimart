import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { AppContext } from "@/src/context/app-context";
import { Colors, Spacing, FontSize, BorderRadius } from "@/src/constants";
import { CATEGORIES } from "@/src/data/mock-data";
import { ProductCard } from "@/src/components/product-card";
import { CategoryChips } from "@/src/components/category-chips";
import { EmptyState } from "@/src/components/empty-state";

type SortOption = "newest" | "price_low" | "price_high" | "name";

export default function ProductListScreen() {
  const { products, allUsers } = React.use(AppContext);
  const params = useLocalSearchParams<{ category?: string }>();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    params.category || null
  );
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [showSort, setShowSort] = useState(false);

  const getSupplierName = (supplierId: string) =>
    allUsers.find((u) => u.id === supplierId)?.name || "Unknown";

  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => p.availability !== "hidden");

    if (selectedCategory) {
      result = result.filter((p) => p.categoryId === selectedCategory);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.categoryId.toLowerCase().includes(q) ||
          getSupplierName(p.supplierId).toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case "price_low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price_high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "newest":
      default:
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
    }

    return result;
  }, [products, selectedCategory, search, sortBy, allUsers]);

  const sortLabels: Record<SortOption, string> = {
    newest: "Newest First",
    price_low: "Price: Low → High",
    price_high: "Price: High → Low",
    name: "Name A-Z",
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.background }}>
      {/* Search Bar */}
      <View
        style={{
          paddingHorizontal: Spacing.lg,
          paddingVertical: Spacing.md,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: Colors.surface,
            borderRadius: BorderRadius.md,
            borderCurve: "continuous",
            borderWidth: 1,
            borderColor: Colors.border,
            paddingHorizontal: Spacing.md,
          }}
        >
          <Text style={{ fontSize: 16, marginRight: Spacing.sm }}>🔍</Text>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search products, suppliers, locations..."
            placeholderTextColor={Colors.textTertiary}
            style={{
              flex: 1,
              paddingVertical: Spacing.md,
              fontSize: FontSize.md,
              color: Colors.text,
            }}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")}>
              <Text
                style={{
                  fontSize: 16,
                  color: Colors.textTertiary,
                  padding: 4,
                }}
              >
                ✕
              </Text>
            </Pressable>
          )}
        </View>
      </View>

      {/* Category Chips */}
      <View style={{ marginBottom: Spacing.sm }}>
        <CategoryChips
          categories={CATEGORIES}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />
      </View>

      {/* Sort bar */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          paddingHorizontal: Spacing.lg,
          paddingVertical: Spacing.sm,
        }}
      >
        <Text
          style={{
            fontSize: FontSize.sm,
            color: Colors.textSecondary,
            fontVariant: ["tabular-nums"],
          }}
        >
          {filteredProducts.length} product
          {filteredProducts.length !== 1 ? "s" : ""}
        </Text>
        <Pressable
          onPress={() => setShowSort(!showSort)}
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
          }}
        >
          <Text style={{ fontSize: FontSize.sm, color: Colors.primary, fontWeight: "600" }}>
            {sortLabels[sortBy]}
          </Text>
          <Text style={{ fontSize: 12 }}>{showSort ? "▲" : "▼"}</Text>
        </Pressable>
      </View>

      {/* Sort dropdown */}
      {showSort && (
        <View
          style={{
            marginHorizontal: Spacing.lg,
            marginBottom: Spacing.sm,
            backgroundColor: Colors.surface,
            borderRadius: BorderRadius.md,
            borderCurve: "continuous",
            borderWidth: 1,
            borderColor: Colors.border,
            overflow: "hidden",
          }}
        >
          {(Object.keys(sortLabels) as SortOption[]).map((option) => (
            <Pressable
              key={option}
              onPress={() => {
                setSortBy(option);
                setShowSort(false);
              }}
              style={({ pressed }) => ({
                paddingHorizontal: Spacing.lg,
                paddingVertical: Spacing.md,
                backgroundColor:
                  sortBy === option
                    ? Colors.primaryFaint
                    : pressed
                    ? Colors.borderLight
                    : "transparent",
                borderBottomWidth: 1,
                borderBottomColor: Colors.divider,
              })}
            >
              <Text
                style={{
                  fontSize: FontSize.md,
                  fontWeight: sortBy === option ? "600" : "400",
                  color: sortBy === option ? Colors.primary : Colors.text,
                }}
              >
                {sortLabels[option]}
              </Text>
            </Pressable>
          ))}
        </View>
      )}

      {/* Product List */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{
          paddingHorizontal: Spacing.lg,
          gap: Spacing.md,
        }}
        contentContainerStyle={{
          gap: Spacing.md,
          paddingBottom: 32,
        }}
        contentInsetAdjustmentBehavior="automatic"
        renderItem={({ item }) => (
          <View style={{ flex: 1 }}>
            <ProductCard
              product={item}
              supplierName={getSupplierName(item.supplierId)}
            />
          </View>
        )}
        ListEmptyComponent={
          <EmptyState
            icon="🔍"
            title="No Products Found"
            message={
              search
                ? `No products match "${search}". Try a different search term.`
                : "No products available in this category yet."
            }
            actionLabel="Clear Filters"
            onAction={() => {
              setSearch("");
              setSelectedCategory(null);
            }}
          />
        }
      />
    </View>
  );
}
