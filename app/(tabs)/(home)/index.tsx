import React from "react";
import { View, Text, ScrollView, Pressable, FlatList } from "react-native";
import { Link, router } from "expo-router";
import { AppContext } from "@/src/context/app-context";
import { Colors, Spacing, FontSize, BorderRadius } from "@/src/constants";
import { CATEGORIES } from "@/src/data/mock-data";
import { ProductCard } from "@/src/components/product-card";

export default function HomeScreen() {
  const { currentUser, products, allUsers } = React.use(AppContext);
  const isFarmer = currentUser?.role === "farmer";

  const featuredProducts = products
    .filter((p) => p.availability !== "hidden" && p.availability !== "sold_out")
    .slice(0, 6);

  const getSupplierName = (supplierId: string) =>
    allUsers.find((u) => u.id === supplierId)?.name || "Unknown";

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ flex: 1, backgroundColor: Colors.background }}
      contentContainerStyle={{ paddingBottom: 32 }}
    >
      {/* Welcome Hero */}
      <View
        style={{
          marginHorizontal: Spacing.lg,
          marginTop: Spacing.lg,
          borderRadius: BorderRadius.xl,
          borderCurve: "continuous",
          overflow: "hidden",
          backgroundColor: Colors.primary,
          padding: Spacing.xxl,
        }}
      >
        <Text
          style={{
            fontSize: FontSize.sm,
            color: "rgba(255,255,255,0.8)",
            fontWeight: "500",
          }}
        >
          Welcome back,
        </Text>
        <Text
          style={{
            fontSize: FontSize.xxl,
            fontWeight: "800",
            color: Colors.textInverse,
            marginTop: 2,
          }}
        >
          {currentUser?.name || "User"} 👋
        </Text>
        <Text
          style={{
            fontSize: FontSize.sm,
            color: "rgba(255,255,255,0.75)",
            marginTop: Spacing.sm,
            lineHeight: 20,
          }}
        >
          {isFarmer
            ? "Manage your produce listings and connect with buyers across Zambia."
            : "Find fresh produce, compare prices, and connect with local farmers."}
        </Text>

        {/* Quick Actions */}
        <View
          style={{
            flexDirection: "row",
            gap: Spacing.md,
            marginTop: Spacing.xl,
          }}
        >
          <Pressable
            onPress={() =>
              isFarmer
                ? router.push("/products/create")
                : router.push("/(tabs)/(products)")
            }
            style={({ pressed }) => ({
              flex: 1,
              backgroundColor: pressed
                ? "rgba(255,255,255,0.95)"
                : "rgba(255,255,255,0.9)",
              borderRadius: BorderRadius.md,
              borderCurve: "continuous",
              paddingVertical: Spacing.md,
              alignItems: "center",
            })}
          >
            <Text style={{ fontSize: 20, marginBottom: 4 }}>
              {isFarmer ? "➕" : "🛒"}
            </Text>
            <Text
              style={{
                fontSize: FontSize.sm,
                fontWeight: "700",
                color: Colors.primary,
              }}
            >
              {isFarmer ? "Add Product" : "Browse"}
            </Text>
          </Pressable>
          <Pressable
            onPress={() => router.push("/(tabs)/(map)")}
            style={({ pressed }) => ({
              flex: 1,
              backgroundColor: pressed
                ? "rgba(255,255,255,0.95)"
                : "rgba(255,255,255,0.9)",
              borderRadius: BorderRadius.md,
              borderCurve: "continuous",
              paddingVertical: Spacing.md,
              alignItems: "center",
            })}
          >
            <Text style={{ fontSize: 20, marginBottom: 4 }}>📍</Text>
            <Text
              style={{
                fontSize: FontSize.sm,
                fontWeight: "700",
                color: Colors.primary,
              }}
            >
              Nearby
            </Text>
          </Pressable>
          {isFarmer && (
            <Pressable
              onPress={() => router.push("/farmer/listings")}
              style={({ pressed }) => ({
                flex: 1,
                backgroundColor: pressed
                  ? "rgba(255,255,255,0.95)"
                  : "rgba(255,255,255,0.9)",
                borderRadius: BorderRadius.md,
                borderCurve: "continuous",
                paddingVertical: Spacing.md,
                alignItems: "center",
              })}
            >
              <Text style={{ fontSize: 20, marginBottom: 4 }}>📋</Text>
              <Text
                style={{
                  fontSize: FontSize.sm,
                  fontWeight: "700",
                  color: Colors.primary,
                }}
              >
                Listings
              </Text>
            </Pressable>
          )}
        </View>
      </View>

      {/* Categories */}
      <View style={{ marginTop: Spacing.xxl }}>
        <Text
          style={{
            fontSize: FontSize.xl,
            fontWeight: "700",
            color: Colors.text,
            marginHorizontal: Spacing.lg,
            marginBottom: Spacing.md,
          }}
        >
          Categories
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: Spacing.lg,
            gap: Spacing.md,
          }}
        >
          {CATEGORIES.map((cat) => (
            <Pressable
              key={cat.id}
              onPress={() =>
                router.push({
                  pathname: "/(tabs)/(products)",
                  params: { category: cat.id },
                })
              }
              style={({ pressed }) => ({
                width: 100,
                alignItems: "center",
                paddingVertical: Spacing.lg,
                paddingHorizontal: Spacing.sm,
                backgroundColor: pressed
                  ? Colors.primaryFaint
                  : Colors.surface,
                borderRadius: BorderRadius.lg,
                borderCurve: "continuous",
                boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
              })}
            >
              <Text style={{ fontSize: 32, marginBottom: Spacing.sm }}>
                {cat.icon}
              </Text>
              <Text
                style={{
                  fontSize: FontSize.sm,
                  fontWeight: "600",
                  color: Colors.text,
                  textAlign: "center",
                }}
              >
                {cat.name}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* Featured Products */}
      <View style={{ marginTop: Spacing.xxl }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginHorizontal: Spacing.lg,
            marginBottom: Spacing.md,
          }}
        >
          <Text
            style={{
              fontSize: FontSize.xl,
              fontWeight: "700",
              color: Colors.text,
            }}
          >
            Featured Products
          </Text>
          <Link href="/(tabs)/(products)" asChild>
            <Pressable>
              <Text
                style={{
                  fontSize: FontSize.sm,
                  fontWeight: "600",
                  color: Colors.primary,
                }}
              >
                View All →
              </Text>
            </Pressable>
          </Link>
        </View>

        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            paddingHorizontal: Spacing.lg,
            gap: Spacing.md,
          }}
        >
          {featuredProducts.map((product) => (
            <View key={product.id} style={{ width: "48%" }}>
              <ProductCard
                product={product}
                supplierName={getSupplierName(product.supplierId)}
              />
            </View>
          ))}
        </View>
      </View>

      {/* Quick Links */}
      <View style={{ marginTop: Spacing.xxl, paddingHorizontal: Spacing.lg }}>
        <Text
          style={{
            fontSize: FontSize.xl,
            fontWeight: "700",
            color: Colors.text,
            marginBottom: Spacing.md,
          }}
        >
          Quick Links
        </Text>
        {[
          { icon: "📊", label: "Price Comparison", href: "/price-compare" as const },
          { icon: "💾", label: "Saved Products", href: "/saved" as const },
          { icon: "📈", label: "Price Predictions", href: "/predictions" as const },
        ].map((link) => (
          <Link key={link.href} href={link.href} asChild>
            <Pressable
              style={({ pressed }) => ({
                flexDirection: "row",
                alignItems: "center",
                gap: Spacing.md,
                padding: Spacing.lg,
                backgroundColor: pressed
                  ? Colors.primaryFaint
                  : Colors.surface,
                borderRadius: BorderRadius.md,
                borderCurve: "continuous",
                marginBottom: Spacing.sm,
                boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
              })}
            >
              <Text style={{ fontSize: 24 }}>{link.icon}</Text>
              <Text
                style={{
                  flex: 1,
                  fontSize: FontSize.md,
                  fontWeight: "600",
                  color: Colors.text,
                }}
              >
                {link.label}
              </Text>
              <Text style={{ fontSize: 16, color: Colors.textTertiary }}>
                →
              </Text>
            </Pressable>
          </Link>
        ))}
      </View>
    </ScrollView>
  );
}
