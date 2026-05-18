import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
} from "react-native";
import { Link, router } from "expo-router";
import { AppContext } from "@/src/context/app-context";
import { Colors, Spacing, FontSize, BorderRadius } from "@/src/constants";

export default function LoginScreen() {
  const { login, loginAs } = React.use(AppContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email.trim()) {
      Alert.alert("Error", "Please enter your email");
      return;
    }
    const success = login(email.trim(), password);
    if (success) {
      router.replace("/(tabs)/(home)");
    } else {
      Alert.alert("Error", "Account not found. Try a demo account below.");
    }
  };

  const handleDemoLogin = (userId: string) => {
    loginAs(userId);
    router.replace("/(tabs)/(home)");
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: Colors.background }}
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
    >
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          paddingHorizontal: Spacing.xxl,
          paddingVertical: 60,
        }}
      >
        {/* Logo */}
        <View style={{ alignItems: "center", marginBottom: 40 }}>
          <View
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              borderCurve: "continuous",
              backgroundColor: Colors.primary,
              justifyContent: "center",
              alignItems: "center",
              marginBottom: Spacing.lg,
            }}
          >
            <Text style={{ fontSize: 36 }}>🌱</Text>
          </View>
          <Text
            style={{
              fontSize: FontSize.xxxl,
              fontWeight: "800",
              color: Colors.text,
              letterSpacing: -0.5,
            }}
          >
            AgriMart
          </Text>
          <Text
            style={{
              fontSize: FontSize.md,
              color: Colors.textSecondary,
              marginTop: Spacing.xs,
            }}
          >
            Zambia's Agricultural Marketplace
          </Text>
        </View>

        {/* Form */}
        <View style={{ gap: Spacing.lg }}>
          <View>
            <Text
              style={{
                fontSize: FontSize.sm,
                fontWeight: "600",
                color: Colors.text,
                marginBottom: Spacing.sm,
              }}
            >
              Email
            </Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              placeholderTextColor={Colors.textTertiary}
              keyboardType="email-address"
              autoCapitalize="none"
              style={{
                backgroundColor: Colors.surface,
                borderWidth: 1,
                borderColor: Colors.border,
                borderRadius: BorderRadius.md,
                borderCurve: "continuous",
                paddingHorizontal: Spacing.lg,
                paddingVertical: Spacing.md,
                fontSize: FontSize.md,
                color: Colors.text,
              }}
            />
          </View>

          <View>
            <Text
              style={{
                fontSize: FontSize.sm,
                fontWeight: "600",
                color: Colors.text,
                marginBottom: Spacing.sm,
              }}
            >
              Password
            </Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              placeholderTextColor={Colors.textTertiary}
              secureTextEntry
              style={{
                backgroundColor: Colors.surface,
                borderWidth: 1,
                borderColor: Colors.border,
                borderRadius: BorderRadius.md,
                borderCurve: "continuous",
                paddingHorizontal: Spacing.lg,
                paddingVertical: Spacing.md,
                fontSize: FontSize.md,
                color: Colors.text,
              }}
            />
          </View>

          <Pressable
            onPress={handleLogin}
            style={({ pressed }) => ({
              backgroundColor: pressed ? Colors.primaryDark : Colors.primary,
              borderRadius: BorderRadius.md,
              borderCurve: "continuous",
              paddingVertical: Spacing.lg,
              alignItems: "center",
              marginTop: Spacing.sm,
            })}
          >
            <Text
              style={{
                fontSize: FontSize.lg,
                fontWeight: "700",
                color: Colors.textInverse,
              }}
            >
              Log In
            </Text>
          </Pressable>

          <Link href="/(auth)/register" asChild>
            <Pressable
              style={{
                paddingVertical: Spacing.md,
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontSize: FontSize.md,
                  color: Colors.textSecondary,
                }}
              >
                Don't have an account?{" "}
                <Text style={{ color: Colors.primary, fontWeight: "600" }}>
                  Register
                </Text>
              </Text>
            </Pressable>
          </Link>
        </View>

        {/* Demo Accounts */}
        <View
          style={{
            marginTop: 40,
            paddingTop: Spacing.xxl,
            borderTopWidth: 1,
            borderTopColor: Colors.border,
          }}
        >
          <Text
            style={{
              fontSize: FontSize.sm,
              fontWeight: "600",
              color: Colors.textSecondary,
              textAlign: "center",
              marginBottom: Spacing.lg,
            }}
          >
            Quick Demo Access
          </Text>

          <View style={{ gap: Spacing.sm }}>
            <Pressable
              onPress={() => handleDemoLogin("farmer-1")}
              style={({ pressed }) => ({
                flexDirection: "row",
                alignItems: "center",
                gap: Spacing.md,
                backgroundColor: pressed
                  ? Colors.primaryFaint
                  : Colors.surface,
                borderWidth: 1,
                borderColor: Colors.border,
                borderRadius: BorderRadius.md,
                borderCurve: "continuous",
                paddingHorizontal: Spacing.lg,
                paddingVertical: Spacing.md,
              })}
            >
              <Text style={{ fontSize: 24 }}>🧑‍🌾</Text>
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: FontSize.md,
                    fontWeight: "600",
                    color: Colors.text,
                  }}
                >
                  Login as Farmer
                </Text>
                <Text
                  style={{ fontSize: FontSize.sm, color: Colors.textSecondary }}
                >
                  Mwansa Chanda — Chongwe
                </Text>
              </View>
              <Text
                style={{
                  fontSize: FontSize.xs,
                  fontWeight: "600",
                  color: Colors.primary,
                }}
              >
                LOGIN →
              </Text>
            </Pressable>

            <Pressable
              onPress={() => handleDemoLogin("consumer-1")}
              style={({ pressed }) => ({
                flexDirection: "row",
                alignItems: "center",
                gap: Spacing.md,
                backgroundColor: pressed
                  ? Colors.primaryFaint
                  : Colors.surface,
                borderWidth: 1,
                borderColor: Colors.border,
                borderRadius: BorderRadius.md,
                borderCurve: "continuous",
                paddingHorizontal: Spacing.lg,
                paddingVertical: Spacing.md,
              })}
            >
              <Text style={{ fontSize: 24 }}>🛒</Text>
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: FontSize.md,
                    fontWeight: "600",
                    color: Colors.text,
                  }}
                >
                  Login as Buyer
                </Text>
                <Text
                  style={{ fontSize: FontSize.sm, color: Colors.textSecondary }}
                >
                  Joseph Phiri — Lusaka CBD
                </Text>
              </View>
              <Text
                style={{
                  fontSize: FontSize.xs,
                  fontWeight: "600",
                  color: Colors.primary,
                }}
              >
                LOGIN →
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
