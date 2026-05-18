import React from "react";
import { View, Text, ScrollView, Pressable, Switch, Alert } from "react-native";
import { router } from "expo-router";
import { AppContext } from "@/src/context/app-context";
import { Colors, Spacing, FontSize, BorderRadius } from "@/src/constants";
import { getInitials } from "@/src/lib/helpers";

export default function SettingsScreen() {
  const { currentUser, switchRole, logout } = React.use(AppContext);

  const isFarmer = currentUser?.role === "farmer";

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => {
          logout();
          router.replace("/(auth)/login");
        },
      },
    ]);
  };

  const handleRoleSwitch = () => {
    const newRole = isFarmer ? "consumer" : "farmer";
    switchRole(newRole);
    Alert.alert(
      "Role Switched",
      `You are now using AgriMart as a ${
        newRole === "farmer" ? "Farmer/Supplier" : "Buyer/Consumer"
      }. Restart navigation to see updated tabs.`,
      [
        {
          text: "OK",
          onPress: () => router.replace("/(tabs)/(home)"),
        },
      ]
    );
  };

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ flex: 1, backgroundColor: Colors.background }}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      {/* Profile Card */}
      <View
        style={{
          margin: Spacing.lg,
          backgroundColor: Colors.surface,
          borderRadius: BorderRadius.xl,
          borderCurve: "continuous",
          padding: Spacing.xxl,
          alignItems: "center",
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        }}
      >
        <View
          style={{
            width: 72,
            height: 72,
            borderRadius: 36,
            backgroundColor: currentUser?.avatarColor || Colors.primary,
            justifyContent: "center",
            alignItems: "center",
            marginBottom: Spacing.md,
          }}
        >
          <Text
            style={{
              fontSize: FontSize.xxl,
              fontWeight: "800",
              color: Colors.textInverse,
            }}
          >
            {getInitials(currentUser?.name || "U")}
          </Text>
        </View>
        <Text
          style={{
            fontSize: FontSize.xl,
            fontWeight: "700",
            color: Colors.text,
          }}
        >
          {currentUser?.name}
        </Text>
        <Text
          style={{
            fontSize: FontSize.sm,
            color: Colors.textSecondary,
            marginTop: 4,
          }}
        >
          {currentUser?.email}
        </Text>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: Spacing.sm,
            marginTop: Spacing.sm,
          }}
        >
          <Text style={{ fontSize: 14 }}>📍</Text>
          <Text style={{ fontSize: FontSize.sm, color: Colors.textSecondary }}>
            {currentUser?.location}, {currentUser?.province}
          </Text>
        </View>
        <View
          style={{
            marginTop: Spacing.md,
            backgroundColor: isFarmer ? Colors.primaryFaint : Colors.infoLight,
            paddingHorizontal: Spacing.lg,
            paddingVertical: Spacing.xs,
            borderRadius: BorderRadius.full,
          }}
        >
          <Text
            style={{
              fontSize: FontSize.sm,
              fontWeight: "700",
              color: isFarmer ? Colors.primary : Colors.info,
            }}
          >
            {isFarmer ? "🧑‍🌾 Farmer / Supplier" : "🛒 Buyer / Consumer"}
          </Text>
        </View>
      </View>

      {/* Role Switcher */}
      <View style={{ paddingHorizontal: Spacing.lg }}>
        <Text
          style={{
            fontSize: FontSize.sm,
            fontWeight: "600",
            color: Colors.textSecondary,
            textTransform: "uppercase",
            letterSpacing: 0.5,
            marginBottom: Spacing.sm,
            marginLeft: Spacing.xs,
          }}
        >
          Simulation
        </Text>
        <Pressable
          onPress={handleRoleSwitch}
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: Spacing.md,
            padding: Spacing.lg,
            backgroundColor: Colors.accentLight,
            borderRadius: BorderRadius.md,
            borderCurve: "continuous",
            borderWidth: 1,
            borderColor: Colors.accent,
            marginBottom: Spacing.xxl,
          }}
        >
          <Text style={{ fontSize: 28 }}>🔄</Text>
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: FontSize.md,
                fontWeight: "700",
                color: Colors.text,
              }}
            >
              Switch to {isFarmer ? "Buyer" : "Farmer"} Mode
            </Text>
            <Text
              style={{
                fontSize: FontSize.sm,
                color: Colors.textSecondary,
                marginTop: 2,
              }}
            >
              Currently: {isFarmer ? "Farmer/Supplier" : "Buyer/Consumer"}
            </Text>
          </View>
          <Text style={{ color: Colors.accent, fontWeight: "600" }}>→</Text>
        </Pressable>
      </View>

      {/* Settings List */}
      <View style={{ paddingHorizontal: Spacing.lg }}>
        <Text
          style={{
            fontSize: FontSize.sm,
            fontWeight: "600",
            color: Colors.textSecondary,
            textTransform: "uppercase",
            letterSpacing: 0.5,
            marginBottom: Spacing.sm,
            marginLeft: Spacing.xs,
          }}
        >
          Account
        </Text>
        <View
          style={{
            backgroundColor: Colors.surface,
            borderRadius: BorderRadius.lg,
            borderCurve: "continuous",
            overflow: "hidden",
            marginBottom: Spacing.xxl,
          }}
        >
          {[
            { icon: "👤", label: "Edit Profile", action: () => {} },
            { icon: "🔒", label: "Change Password", action: () => {} },
            { icon: "📍", label: "Manage Location", action: () => {} },
            { icon: "🔔", label: "Notifications", action: () => {} },
          ].map((item, i) => (
            <Pressable
              key={item.label}
              onPress={item.action}
              style={({ pressed }) => ({
                flexDirection: "row",
                alignItems: "center",
                gap: Spacing.md,
                paddingHorizontal: Spacing.lg,
                paddingVertical: Spacing.lg,
                backgroundColor: pressed ? Colors.borderLight : "transparent",
                borderBottomWidth: i < 3 ? 1 : 0,
                borderBottomColor: Colors.divider,
              })}
            >
              <Text style={{ fontSize: 20 }}>{item.icon}</Text>
              <Text
                style={{
                  flex: 1,
                  fontSize: FontSize.md,
                  color: Colors.text,
                }}
              >
                {item.label}
              </Text>
              <Text style={{ color: Colors.textTertiary }}>→</Text>
            </Pressable>
          ))}
        </View>

        {/* Quick Links */}
        <Text
          style={{
            fontSize: FontSize.sm,
            fontWeight: "600",
            color: Colors.textSecondary,
            textTransform: "uppercase",
            letterSpacing: 0.5,
            marginBottom: Spacing.sm,
            marginLeft: Spacing.xs,
          }}
        >
          Quick Links
        </Text>
        <View
          style={{
            backgroundColor: Colors.surface,
            borderRadius: BorderRadius.lg,
            borderCurve: "continuous",
            overflow: "hidden",
            marginBottom: Spacing.xxl,
          }}
        >
          {[
            {
              icon: "💾",
              label: "Saved Products",
              action: () => router.push("/saved"),
            },
            {
              icon: "📊",
              label: "Price Comparison",
              action: () => router.push("/price-compare"),
            },
            {
              icon: "📈",
              label: "Price Predictions",
              action: () => router.push("/predictions"),
            },
          ].map((item, i) => (
            <Pressable
              key={item.label}
              onPress={item.action}
              style={({ pressed }) => ({
                flexDirection: "row",
                alignItems: "center",
                gap: Spacing.md,
                paddingHorizontal: Spacing.lg,
                paddingVertical: Spacing.lg,
                backgroundColor: pressed ? Colors.borderLight : "transparent",
                borderBottomWidth: i < 2 ? 1 : 0,
                borderBottomColor: Colors.divider,
              })}
            >
              <Text style={{ fontSize: 20 }}>{item.icon}</Text>
              <Text
                style={{
                  flex: 1,
                  fontSize: FontSize.md,
                  color: Colors.text,
                }}
              >
                {item.label}
              </Text>
              <Text style={{ color: Colors.textTertiary }}>→</Text>
            </Pressable>
          ))}
        </View>

        {/* Logout */}
        <Pressable
          onPress={handleLogout}
          style={({ pressed }) => ({
            padding: Spacing.lg,
            backgroundColor: pressed ? Colors.dangerLight : Colors.surface,
            borderRadius: BorderRadius.md,
            borderCurve: "continuous",
            alignItems: "center",
            borderWidth: 1,
            borderColor: Colors.danger,
          })}
        >
          <Text
            style={{
              fontSize: FontSize.md,
              fontWeight: "700",
              color: Colors.danger,
            }}
          >
            Log Out
          </Text>
        </Pressable>

        {/* App version */}
        <Text
          style={{
            fontSize: FontSize.xs,
            color: Colors.textTertiary,
            textAlign: "center",
            marginTop: Spacing.xxl,
          }}
        >
          AgriMart v1.0.0 · Expo SDK 54
        </Text>
      </View>
    </ScrollView>
  );
}
