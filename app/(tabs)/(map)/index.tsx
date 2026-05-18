import React, { useMemo } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { router } from "expo-router";
import { AppContext } from "@/src/context/app-context";
import { Colors, Spacing, FontSize, BorderRadius, DEFAULT_LOCATION } from "@/src/constants";
import { calculateDistance, formatDistance, formatPrice } from "@/src/lib/helpers";
import { ContactButtons } from "@/src/components/contact-buttons";

export default function MapScreen() {
  const { products, allUsers } = React.use(AppContext);

  const userLat = DEFAULT_LOCATION.latitude;
  const userLon = DEFAULT_LOCATION.longitude;

  const suppliersWithDistance = useMemo(() => {
    const supplierMap = new Map<
      string,
      {
        user: (typeof allUsers)[0];
        products: (typeof products)[0][];
        distance: number;
        lat: number;
        lon: number;
      }
    >();

    products
      .filter((p) => p.availability !== "hidden")
      .forEach((product) => {
        const existing = supplierMap.get(product.supplierId);
        if (existing) {
          existing.products.push(product);
        } else {
          const user = allUsers.find((u) => u.id === product.supplierId);
          if (user) {
            const dist = calculateDistance(
              userLat,
              userLon,
              product.latitude,
              product.longitude
            );
            supplierMap.set(product.supplierId, {
              user,
              products: [product],
              distance: dist,
              lat: product.latitude,
              lon: product.longitude,
            });
          }
        }
      });

    return Array.from(supplierMap.values()).sort(
      (a, b) => a.distance - b.distance
    );
  }, [products, allUsers]);

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ flex: 1, backgroundColor: Colors.background }}
      contentContainerStyle={{ paddingBottom: 32 }}
    >
      {/* Map placeholder */}
      <View
        style={{
          margin: Spacing.lg,
          height: 200,
          backgroundColor: Colors.primaryFaint,
          borderRadius: BorderRadius.xl,
          borderCurve: "continuous",
          justifyContent: "center",
          alignItems: "center",
          borderWidth: 2,
          borderColor: Colors.primaryLight,
          borderStyle: "dashed",
        }}
      >
        <Text style={{ fontSize: 48, marginBottom: Spacing.sm }}>🗺️</Text>
        <Text
          style={{
            fontSize: FontSize.md,
            fontWeight: "600",
            color: Colors.primary,
          }}
        >
          Map View
        </Text>
        <Text
          style={{
            fontSize: FontSize.sm,
            color: Colors.textSecondary,
            marginTop: 4,
          }}
        >
          Lusaka, Zambia (Default)
        </Text>
        <Text
          style={{
            fontSize: FontSize.xs,
            color: Colors.textTertiary,
            marginTop: Spacing.sm,
            textAlign: "center",
            paddingHorizontal: Spacing.xxl,
          }}
        >
          Interactive map requires a custom build. Showing nearby suppliers list
          below.
        </Text>
      </View>

      {/* Nearby Suppliers */}
      <View style={{ paddingHorizontal: Spacing.lg }}>
        <Text
          style={{
            fontSize: FontSize.xl,
            fontWeight: "700",
            color: Colors.text,
            marginBottom: Spacing.md,
          }}
        >
          Nearby Suppliers
        </Text>
        <Text
          style={{
            fontSize: FontSize.sm,
            color: Colors.textSecondary,
            marginBottom: Spacing.lg,
          }}
        >
          Distances from Lusaka CBD
        </Text>

        <View style={{ gap: Spacing.md }}>
          {suppliersWithDistance.map(({ user, products: supplierProducts, distance }) => (
            <Pressable
              key={user.id}
              onPress={() => router.push(`/suppliers/${user.id}`)}
              style={({ pressed }) => ({
                backgroundColor: pressed
                  ? Colors.borderLight
                  : Colors.surface,
                borderRadius: BorderRadius.lg,
                borderCurve: "continuous",
                padding: Spacing.lg,
                boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
              })}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "flex-start",
                  gap: Spacing.md,
                }}
              >
                {/* Avatar */}
                <View
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 24,
                    backgroundColor: user.avatarColor,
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
                    {user.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)}
                  </Text>
                </View>

                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontSize: FontSize.lg,
                      fontWeight: "700",
                      color: Colors.text,
                    }}
                  >
                    {user.name}
                  </Text>
                  <Text
                    style={{
                      fontSize: FontSize.sm,
                      color: Colors.textSecondary,
                      marginTop: 2,
                    }}
                  >
                    📍 {user.location}, {user.province}
                  </Text>
                  <Text
                    style={{
                      fontSize: FontSize.sm,
                      color: Colors.primary,
                      fontWeight: "600",
                      marginTop: 4,
                    }}
                  >
                    {formatDistance(distance)} away ·{" "}
                    {supplierProducts.length} product
                    {supplierProducts.length !== 1 ? "s" : ""}
                  </Text>
                </View>

                <ContactButtons phone={user.phone} compact />
              </View>

              {/* Products preview */}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={{ marginTop: Spacing.md }}
                contentContainerStyle={{ gap: Spacing.sm }}
              >
                {supplierProducts.slice(0, 4).map((p) => (
                  <View
                    key={p.id}
                    style={{
                      backgroundColor: Colors.background,
                      paddingHorizontal: Spacing.md,
                      paddingVertical: Spacing.sm,
                      borderRadius: BorderRadius.sm,
                      borderCurve: "continuous",
                    }}
                  >
                    <Text
                      style={{
                        fontSize: FontSize.sm,
                        fontWeight: "600",
                        color: Colors.text,
                      }}
                    >
                      {p.name}
                    </Text>
                    <Text
                      style={{
                        fontSize: FontSize.xs,
                        color: Colors.primary,
                        fontWeight: "600",
                      }}
                    >
                      {formatPrice(p.price)}/{p.unit}
                    </Text>
                  </View>
                ))}
              </ScrollView>
            </Pressable>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
