import React from "react";
import { View, Text, Pressable } from "react-native";
import { Image } from "expo-image";
import { Link } from "expo-router";
import { Colors, Spacing, FontSize, BorderRadius } from "@/src/constants";
import { formatPrice } from "@/src/lib/helpers";
import type { Product } from "@/src/types";

interface ProductCardProps {
  product: Product;
  supplierName?: string;
}

export function ProductCard({ product, supplierName }: ProductCardProps) {
  const statusColors: Record<string, { bg: string; text: string }> = {
    available: { bg: Colors.primaryFaint, text: Colors.available },
    limited: { bg: Colors.accentLight, text: Colors.limited },
    sold_out: { bg: Colors.dangerLight, text: Colors.soldOut },
    hidden: { bg: Colors.borderLight, text: Colors.hidden },
  };

  const status = statusColors[product.availability] || statusColors.available;

  return (
    <Link href={`/products/${product.id}`} asChild>
      <Pressable
        style={({ pressed }) => ({
          backgroundColor: Colors.surface,
          borderRadius: BorderRadius.lg,
          borderCurve: "continuous",
          overflow: "hidden",
          boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
          opacity: pressed ? 0.95 : 1,
          flex: 1,
        })}
      >
        <Image
          source={{ uri: product.imageUrl }}
          style={{
            width: "100%",
            height: 140,
            backgroundColor: Colors.borderLight,
          }}
          contentFit="cover"
        />
        <View style={{ padding: Spacing.md }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: Spacing.xs,
            }}
          >
            <Text
              style={{
                fontSize: FontSize.md,
                fontWeight: "600",
                color: Colors.text,
                flex: 1,
              }}
              numberOfLines={1}
            >
              {product.name}
            </Text>
            <View
              style={{
                backgroundColor: status.bg,
                paddingHorizontal: Spacing.sm,
                paddingVertical: 2,
                borderRadius: BorderRadius.full,
              }}
            >
              <Text
                style={{
                  fontSize: FontSize.xs,
                  fontWeight: "600",
                  color: status.text,
                }}
              >
                {product.availability === "available"
                  ? "In Stock"
                  : product.availability === "limited"
                  ? "Limited"
                  : "Sold Out"}
              </Text>
            </View>
          </View>

          <Text
            style={{
              fontSize: FontSize.lg,
              fontWeight: "700",
              color: Colors.primary,
              marginTop: Spacing.xs,
            }}
          >
            {formatPrice(product.price)}
            <Text
              style={{
                fontSize: FontSize.sm,
                fontWeight: "400",
                color: Colors.textSecondary,
              }}
            >
              {" "}
              / {product.unit}
            </Text>
          </Text>

          {supplierName && (
            <Text
              style={{
                fontSize: FontSize.sm,
                color: Colors.textSecondary,
                marginTop: Spacing.xs,
              }}
              numberOfLines={1}
            >
              {supplierName}
            </Text>
          )}

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 4,
              marginTop: Spacing.xs,
            }}
          >
            <Text style={{ fontSize: FontSize.xs }}>📍</Text>
            <Text
              style={{
                fontSize: FontSize.xs,
                color: Colors.textTertiary,
              }}
            >
              {product.location}, {product.province}
            </Text>
          </View>
        </View>
      </Pressable>
    </Link>
  );
}
