import React from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { Image } from "expo-image";
import { AppContext } from "@/src/context/app-context";
import { Colors, Spacing, FontSize, BorderRadius } from "@/src/constants";
import { formatPrice, formatDate, getInitials } from "@/src/lib/helpers";
import { CATEGORIES } from "@/src/data/mock-data";
import { AvailabilityBadge } from "@/src/components/availability-badge";
import { ContactButtons } from "@/src/components/contact-buttons";
import { EmptyState } from "@/src/components/empty-state";

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getProductById, getUserById, products, allUsers, toggleSaved, isSaved } =
    React.use(AppContext);

  const product = getProductById(id);
  if (!product) {
    return (
      <EmptyState
        icon="🔍"
        title="Product Not Found"
        message="This product may have been removed."
        actionLabel="Go Back"
        onAction={() => router.back()}
      />
    );
  }

  const supplier = getUserById(product.supplierId);
  const category = CATEGORIES.find((c) => c.id === product.categoryId);
  const saved = isSaved(product.id);

  // Find same-product listings from other suppliers
  const comparisons = products.filter(
    (p) =>
      p.name.toLowerCase() === product.name.toLowerCase() &&
      p.id !== product.id &&
      p.availability !== "hidden"
  );

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: Colors.background }}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      {/* Product Image */}
      <Image
        source={{ uri: product.imageUrl }}
        style={{ width: "100%", height: 280, backgroundColor: Colors.borderLight }}
        contentFit="cover"
      />

      {/* Main Info */}
      <View style={{ padding: Spacing.lg }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: FontSize.xxl,
                fontWeight: "800",
                color: Colors.text,
              }}
            >
              {product.name}
            </Text>
            {category && (
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 4,
                  marginTop: Spacing.xs,
                }}
              >
                <Text style={{ fontSize: 14 }}>{category.icon}</Text>
                <Text
                  style={{ fontSize: FontSize.sm, color: Colors.textSecondary }}
                >
                  {category.name}
                </Text>
              </View>
            )}
          </View>
          <Pressable
            onPress={() => toggleSaved(product.id)}
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              backgroundColor: saved ? Colors.dangerLight : Colors.borderLight,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ fontSize: 20 }}>{saved ? "❤️" : "🤍"}</Text>
          </Pressable>
        </View>

        {/* Price */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "baseline",
            gap: Spacing.sm,
            marginTop: Spacing.lg,
          }}
        >
          <Text
            style={{
              fontSize: FontSize.xxxl,
              fontWeight: "800",
              color: Colors.primary,
            }}
          >
            {formatPrice(product.price)}
          </Text>
          <Text
            style={{
              fontSize: FontSize.lg,
              color: Colors.textSecondary,
            }}
          >
            per {product.unit}
          </Text>
        </View>

        {/* Status & Quantity */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: Spacing.lg,
            marginTop: Spacing.md,
          }}
        >
          <AvailabilityBadge status={product.availability} />
          <Text
            style={{
              fontSize: FontSize.sm,
              color: Colors.textSecondary,
              fontVariant: ["tabular-nums"],
            }}
          >
            Qty: {product.quantity.toLocaleString()} {product.unit}
            {product.quantity !== 1 ? "s" : ""}
          </Text>
        </View>

        {/* Description */}
        <View
          style={{
            marginTop: Spacing.xl,
            padding: Spacing.lg,
            backgroundColor: Colors.surface,
            borderRadius: BorderRadius.lg,
            borderCurve: "continuous",
          }}
        >
          <Text
            style={{
              fontSize: FontSize.md,
              fontWeight: "600",
              color: Colors.text,
              marginBottom: Spacing.sm,
            }}
          >
            Description
          </Text>
          <Text
            selectable
            style={{
              fontSize: FontSize.md,
              color: Colors.textSecondary,
              lineHeight: 24,
            }}
          >
            {product.description}
          </Text>
        </View>

        {/* Location */}
        <View
          style={{
            marginTop: Spacing.md,
            flexDirection: "row",
            alignItems: "center",
            gap: Spacing.sm,
            padding: Spacing.lg,
            backgroundColor: Colors.surface,
            borderRadius: BorderRadius.lg,
            borderCurve: "continuous",
          }}
        >
          <Text style={{ fontSize: 20 }}>📍</Text>
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: FontSize.md,
                fontWeight: "600",
                color: Colors.text,
              }}
            >
              {product.location}
            </Text>
            <Text
              style={{
                fontSize: FontSize.sm,
                color: Colors.textSecondary,
              }}
            >
              {product.province} Province
            </Text>
          </View>
        </View>

        {/* Supplier Info */}
        {supplier && (
          <Pressable
            onPress={() => router.push(`/suppliers/${supplier.id}`)}
            style={({ pressed }) => ({
              marginTop: Spacing.md,
              flexDirection: "row",
              alignItems: "center",
              gap: Spacing.md,
              padding: Spacing.lg,
              backgroundColor: pressed
                ? Colors.borderLight
                : Colors.surface,
              borderRadius: BorderRadius.lg,
              borderCurve: "continuous",
            })}
          >
            <View
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                backgroundColor: supplier.avatarColor,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "700",
                  color: Colors.textInverse,
                }}
              >
                {getInitials(supplier.name)}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: FontSize.md,
                  fontWeight: "700",
                  color: Colors.text,
                }}
              >
                {supplier.name}
              </Text>
              <Text
                style={{
                  fontSize: FontSize.sm,
                  color: Colors.textSecondary,
                }}
              >
                {supplier.location} · Joined{" "}
                {formatDate(supplier.joinedDate)}
              </Text>
            </View>
            <Text style={{ color: Colors.primary, fontWeight: "600" }}>
              View →
            </Text>
          </Pressable>
        )}

        {/* Contact Buttons */}
        {supplier && (
          <View style={{ marginTop: Spacing.lg }}>
            <ContactButtons
              phone={supplier.phone}
              productName={product.name}
            />
          </View>
        )}

        {/* Price Comparison */}
        {comparisons.length > 0 && (
          <View style={{ marginTop: Spacing.xxl }}>
            <Text
              style={{
                fontSize: FontSize.xl,
                fontWeight: "700",
                color: Colors.text,
                marginBottom: Spacing.md,
              }}
            >
              Price Comparison
            </Text>
            <Text
              style={{
                fontSize: FontSize.sm,
                color: Colors.textSecondary,
                marginBottom: Spacing.md,
              }}
            >
              Other suppliers selling {product.name}
            </Text>

            <View
              style={{
                backgroundColor: Colors.surface,
                borderRadius: BorderRadius.lg,
                borderCurve: "continuous",
                overflow: "hidden",
              }}
            >
              {/* Current product - highlighted */}
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  padding: Spacing.md,
                  backgroundColor: Colors.primaryFaint,
                  borderLeftWidth: 4,
                  borderLeftColor: Colors.primary,
                }}
              >
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontSize: FontSize.sm,
                      fontWeight: "600",
                      color: Colors.text,
                    }}
                  >
                    {supplier?.name} ⭐
                  </Text>
                  <Text
                    style={{
                      fontSize: FontSize.xs,
                      color: Colors.textSecondary,
                    }}
                  >
                    {product.location}
                  </Text>
                </View>
                <Text
                  style={{
                    fontSize: FontSize.lg,
                    fontWeight: "700",
                    color: Colors.primary,
                  }}
                >
                  {formatPrice(product.price)}
                </Text>
              </View>

              {comparisons
                .sort((a, b) => a.price - b.price)
                .map((comp) => {
                  const compSupplier = allUsers.find(
                    (u) => u.id === comp.supplierId
                  );
                  return (
                    <Pressable
                      key={comp.id}
                      onPress={() => router.push(`/products/${comp.id}`)}
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        padding: Spacing.md,
                        borderTopWidth: 1,
                        borderTopColor: Colors.divider,
                      }}
                    >
                      <View style={{ flex: 1 }}>
                        <Text
                          style={{
                            fontSize: FontSize.sm,
                            fontWeight: "600",
                            color: Colors.text,
                          }}
                        >
                          {compSupplier?.name}
                        </Text>
                        <Text
                          style={{
                            fontSize: FontSize.xs,
                            color: Colors.textSecondary,
                          }}
                        >
                          {comp.location}
                        </Text>
                      </View>
                      <Text
                        style={{
                          fontSize: FontSize.lg,
                          fontWeight: "700",
                          color:
                            comp.price < product.price
                              ? Colors.available
                              : comp.price > product.price
                              ? Colors.soldOut
                              : Colors.text,
                        }}
                      >
                        {formatPrice(comp.price)}
                      </Text>
                    </Pressable>
                  );
                })}
            </View>
          </View>
        )}

        {/* Listed date */}
        <Text
          style={{
            fontSize: FontSize.xs,
            color: Colors.textTertiary,
            textAlign: "center",
            marginTop: Spacing.xxl,
          }}
        >
          Listed on {formatDate(product.createdAt)}
        </Text>
      </View>
    </ScrollView>
  );
}
