import "../global.css";

import React from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  ThemeProvider,
  DefaultTheme,
} from "@react-navigation/native";
import { AppProvider } from "@/src/context/app-context";
import { Colors } from "@/src/constants";

const AgriMartTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: Colors.primary,
    background: Colors.background,
    card: Colors.surface,
    text: Colors.text,
    border: Colors.border,
  },
};

export default function RootLayout() {
  return (
    <AppProvider>
      <ThemeProvider value={AgriMartTheme}>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="products/[id]"
            options={{ headerShown: true, title: "Product Details" }}
          />
          <Stack.Screen
            name="suppliers/[id]"
            options={{ headerShown: true, title: "Supplier Profile" }}
          />
          <Stack.Screen
            name="products/create"
            options={{
              headerShown: true,
              title: "Add Product",
              presentation: "modal",
            }}
          />
          <Stack.Screen
            name="farmer/listings"
            options={{ headerShown: true, title: "My Listings" }}
          />
          <Stack.Screen
            name="farmer/edit-product/[id]"
            options={{ headerShown: true, title: "Edit Product" }}
          />
          <Stack.Screen
            name="saved"
            options={{ headerShown: true, title: "Saved Products" }}
          />
          <Stack.Screen
            name="price-compare"
            options={{ headerShown: true, title: "Price Comparison" }}
          />
          <Stack.Screen
            name="predictions"
            options={{ headerShown: true, title: "Price Predictions" }}
          />
          <Stack.Screen name="+not-found" />
        </Stack>
      </ThemeProvider>
    </AppProvider>
  );
}
