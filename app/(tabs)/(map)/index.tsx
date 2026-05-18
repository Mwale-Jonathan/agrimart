import React, { useMemo } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { router } from "expo-router";
import { AppContext } from "@/src/context/app-context";
import { DEFAULT_LOCATION } from "@/src/constants";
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
  }, [products, allUsers, userLat, userLon]);

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      className="flex-1 bg-background"
      contentContainerClassName="pb-8"
    >
      {/* Map placeholder */}
      <View className="m-4 h-[200px] items-center justify-center rounded-[20px] border-2 border-dashed border-primary/30 bg-primary/10">
        <Text className="mb-2 text-5xl">🗺️</Text>
        <Text className="text-[15px] font-semibold text-primary">
          Map View
        </Text>
        <Text className="mt-1 text-[13px] text-muted-foreground">
          Lusaka, Zambia (Default)
        </Text>
        <Text className="mt-2 px-6 text-center text-[11px] text-muted-foreground">
          Interactive map requires a custom build. Showing nearby suppliers list
          below.
        </Text>
      </View>

      {/* Nearby Suppliers */}
      <View className="px-4">
        <Text className="mb-3 text-xl font-bold text-foreground">
          Nearby Suppliers
        </Text>
        <Text className="mb-4 text-[13px] text-muted-foreground">
          Distances from Lusaka CBD
        </Text>

        <View className="gap-3">
          {suppliersWithDistance.map(({ user, products: supplierProducts, distance }) => (
            <Pressable
              key={user.id}
              onPress={() => router.push(`/suppliers/${user.id}`)}
              className="rounded-[14px] bg-card p-4 shadow-sm active:bg-muted"
            >
              <View className="flex-row items-start gap-3">
                {/* Avatar */}
                <View
                  className="size-12 items-center justify-center rounded-full"
                  style={{ backgroundColor: user.avatarColor }}
                >
                  <Text className="text-lg font-bold text-primary-foreground">
                    {user.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)}
                  </Text>
                </View>

                <View className="flex-1">
                  <Text className="text-[17px] font-bold text-foreground">
                    {user.name}
                  </Text>
                  <Text className="mt-0.5 text-[13px] text-muted-foreground">
                    📍 {user.location}, {user.province}
                  </Text>
                  <Text className="mt-1 text-[13px] font-semibold text-primary">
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
                className="mt-3"
                contentContainerClassName="gap-2"
              >
                {supplierProducts.slice(0, 4).map((p) => (
                  <View
                    key={p.id}
                    className="rounded-md bg-background px-3 py-2"
                  >
                    <Text className="text-[13px] font-semibold text-foreground">
                      {p.name}
                    </Text>
                    <Text className="text-[11px] font-semibold text-primary">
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
