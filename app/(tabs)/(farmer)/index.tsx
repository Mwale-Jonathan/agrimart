import React from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { router } from "expo-router";
import { AppContext } from "@/src/context/app-context";
import { Colors, Spacing, FontSize, BorderRadius } from "@/src/constants";
import { formatPrice, formatDate } from "@/src/lib/helpers";
import { AvailabilityBadge } from "@/src/components/availability-badge";

export default function FarmerDashboard() {
  const { currentUser, products } = React.use(AppContext);

  const myProducts = products.filter(
    (p) => p.supplierId === currentUser?.id
  );
  const activeCount = myProducts.filter(
    (p) => p.availability === "available" || p.availability === "limited"
  ).length;
  const soldOutCount = myProducts.filter(
    (p) => p.availability === "sold_out"
  ).length;

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ flex: 1, backgroundColor: Colors.background }}
      contentContainerStyle={{ paddingBottom: 32 }}
    >
      {/* Stats */}
      <View
        style={{
          flexDirection: "row",
          gap: Spacing.md,
          padding: Spacing.lg,
        }}
      >
        {[
          { label: "Total", value: myProducts.length, color: Colors.primary },
          { label: "Active", value: activeCount, color: Colors.available },
          { label: "Sold Out", value: soldOutCount, color: Colors.soldOut },
        ].map((stat) => (
          <View
            key={stat.label}
            style={{
              flex: 1,
              backgroundColor: Colors.surface,
              borderRadius: BorderRadius.lg,
              borderCurve: "continuous",
              padding: Spacing.lg,
              alignItems: "center",
              boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            }}
          >
            <Text
              style={{
                fontSize: FontSize.xxl,
                fontWeight: "800",
                color: stat.color,
                fontVariant: ["tabular-nums"],
              }}
            >
              {stat.value}
            </Text>
            <Text
              style={{
                fontSize: FontSize.xs,
                fontWeight: "600",
                color: Colors.textSecondary,
                marginTop: 2,
              }}
            >
              {stat.label}
            </Text>
          </View>
        ))}
      </View>

      {/* Quick Actions */}
      <View style={{ paddingHorizontal: Spacing.lg, gap: Spacing.sm }}>
        <Pressable
          onPress={() => router.push("/products/create")}
          style={({ pressed }) => ({
            flexDirection: "row",
            alignItems: "center",
            gap: Spacing.md,
            padding: Spacing.lg,
            backgroundColor: pressed ? Colors.primaryDark : Colors.primary,
            borderRadius: BorderRadius.md,
            borderCurve: "continuous",
          })}
        >
          <Text style={{ fontSize: 24 }}>➕</Text>
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: FontSize.lg,
                fontWeight: "700",
                color: Colors.textInverse,
              }}
            >
              Add New Product
            </Text>
            <Text
              style={{
                fontSize: FontSize.sm,
                color: "rgba(255,255,255,0.8)",
              }}
            >
              List your produce for buyers
            </Text>
          </View>
        </Pressable>

        <Pressable
          onPress={() => router.push("/farmer/listings")}
          style={({ pressed }) => ({
            flexDirection: "row",
            alignItems: "center",
            gap: Spacing.md,
            padding: Spacing.lg,
            backgroundColor: pressed ? Colors.borderLight : Colors.surface,
            borderRadius: BorderRadius.md,
            borderCurve: "continuous",
            borderWidth: 1,
            borderColor: Colors.border,
          })}
        >
          <Text style={{ fontSize: 24 }}>📋</Text>
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: FontSize.lg,
                fontWeight: "600",
                color: Colors.text,
              }}
            >
              Manage Listings
            </Text>
            <Text
              style={{
                fontSize: FontSize.sm,
                color: Colors.textSecondary,
              }}
            >
              Edit, delete, or update stock
            </Text>
          </View>
          <Text style={{ color: Colors.textTertiary }}>→</Text>
        </Pressable>
      </View>

      {/* Recent Listings */}
      <View style={{ marginTop: Spacing.xxl, paddingHorizontal: Spacing.lg }}>
        <Text
          style={{
            fontSize: FontSize.xl,
            fontWeight: "700",
            color: Colors.text,
            marginBottom: Spacing.md,
          }}
        >
          Recent Listings
        </Text>

        {myProducts.length === 0 ? (
          <View
            style={{
              padding: Spacing.xxl,
              alignItems: "center",
              backgroundColor: Colors.surface,
              borderRadius: BorderRadius.lg,
              borderCurve: "continuous",
            }}
          >
            <Text style={{ fontSize: 40, marginBottom: Spacing.md }}>🌱</Text>
            <Text
              style={{
                fontSize: FontSize.md,
                fontWeight: "600",
                color: Colors.text,
              }}
            >
              No Listings Yet
            </Text>
            <Text
              style={{
                fontSize: FontSize.sm,
                color: Colors.textSecondary,
                textAlign: "center",
                marginTop: Spacing.xs,
              }}
            >
              Add your first product to start selling on AgriMart
            </Text>
          </View>
        ) : (
          <View style={{ gap: Spacing.sm }}>
            {myProducts.slice(0, 5).map((product) => (
              <Pressable
                key={product.id}
                onPress={() => router.push(`/products/${product.id}`)}
                style={({ pressed }) => ({
                  flexDirection: "row",
                  alignItems: "center",
                  gap: Spacing.md,
                  padding: Spacing.lg,
                  backgroundColor: pressed
                    ? Colors.borderLight
                    : Colors.surface,
                  borderRadius: BorderRadius.md,
                  borderCurve: "continuous",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
                })}
              >
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontSize: FontSize.md,
                      fontWeight: "600",
                      color: Colors.text,
                    }}
                  >
                    {product.name}
                  </Text>
                  <Text
                    style={{
                      fontSize: FontSize.sm,
                      color: Colors.textSecondary,
                      marginTop: 2,
                    }}
                  >
                    {formatPrice(product.price)} / {product.unit} · Qty:{" "}
                    {product.quantity}
                  </Text>
                </View>
                <AvailabilityBadge status={product.availability} size="sm" />
              </Pressable>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
}
