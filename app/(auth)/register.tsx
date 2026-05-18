import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
} from "react-native";
import { Link, router } from "expo-router";
import { AppContext } from "@/src/context/app-context";
import { Colors, Spacing, FontSize, BorderRadius } from "@/src/constants";
import type { UserRole } from "@/src/types";

export default function RegisterScreen() {
  const { register } = React.use(AppContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("consumer");
  const [location, setLocation] = useState("");

  const handleRegister = () => {
    if (!name.trim() || !email.trim() || !phone.trim() || !password.trim()) {
      Alert.alert("Error", "Please fill in all required fields");
      return;
    }
    register({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      role,
      location: location.trim() || "Lusaka",
      province: "Lusaka",
    });
    router.replace("/(tabs)/(home)");
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: Colors.background }}
      contentContainerStyle={{ flexGrow: 1, paddingVertical: 60 }}
      keyboardShouldPersistTaps="handled"
    >
      <View style={{ paddingHorizontal: Spacing.xxl }}>
        {/* Header */}
        <View style={{ alignItems: "center", marginBottom: 32 }}>
          <Text
            style={{
              fontSize: FontSize.xxl,
              fontWeight: "800",
              color: Colors.text,
            }}
          >
            Create Account
          </Text>
          <Text
            style={{
              fontSize: FontSize.md,
              color: Colors.textSecondary,
              marginTop: Spacing.xs,
            }}
          >
            Join AgriMart today
          </Text>
        </View>

        {/* Role Selection */}
        <View style={{ marginBottom: Spacing.xxl }}>
          <Text
            style={{
              fontSize: FontSize.sm,
              fontWeight: "600",
              color: Colors.text,
              marginBottom: Spacing.sm,
            }}
          >
            I am a...
          </Text>
          <View style={{ flexDirection: "row", gap: Spacing.md }}>
            {(["consumer", "farmer"] as UserRole[]).map((r) => (
              <Pressable
                key={r}
                onPress={() => setRole(r)}
                style={{
                  flex: 1,
                  alignItems: "center",
                  paddingVertical: Spacing.lg,
                  borderRadius: BorderRadius.md,
                  borderCurve: "continuous",
                  borderWidth: 2,
                  borderColor: role === r ? Colors.primary : Colors.border,
                  backgroundColor:
                    role === r ? Colors.primaryFaint : Colors.surface,
                }}
              >
                <Text style={{ fontSize: 32, marginBottom: Spacing.sm }}>
                  {r === "farmer" ? "🧑‍🌾" : "🛒"}
                </Text>
                <Text
                  style={{
                    fontSize: FontSize.md,
                    fontWeight: "600",
                    color: role === r ? Colors.primary : Colors.text,
                  }}
                >
                  {r === "farmer" ? "Farmer / Supplier" : "Buyer / Consumer"}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Form fields */}
        <View style={{ gap: Spacing.lg }}>
          {[
            {
              label: "Full Name",
              value: name,
              set: setName,
              placeholder: "Enter your full name",
              type: "default" as const,
            },
            {
              label: "Email",
              value: email,
              set: setEmail,
              placeholder: "Enter your email",
              type: "email-address" as const,
            },
            {
              label: "Phone Number",
              value: phone,
              set: setPhone,
              placeholder: "+260...",
              type: "phone-pad" as const,
            },
            {
              label: "Location",
              value: location,
              set: setLocation,
              placeholder: "e.g. Lusaka, Chongwe, Kafue",
              type: "default" as const,
            },
            {
              label: "Password",
              value: password,
              set: setPassword,
              placeholder: "Create a password",
              type: "default" as const,
              secure: true,
            },
          ].map((field) => (
            <View key={field.label}>
              <Text
                style={{
                  fontSize: FontSize.sm,
                  fontWeight: "600",
                  color: Colors.text,
                  marginBottom: Spacing.sm,
                }}
              >
                {field.label}
              </Text>
              <TextInput
                value={field.value}
                onChangeText={field.set}
                placeholder={field.placeholder}
                placeholderTextColor={Colors.textTertiary}
                keyboardType={field.type}
                secureTextEntry={field.secure}
                autoCapitalize={
                  field.type === "email-address" ? "none" : "words"
                }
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
          ))}

          <Pressable
            onPress={handleRegister}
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
              Create Account
            </Text>
          </Pressable>

          <Link href="/(auth)/login" asChild>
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
                Already have an account?{" "}
                <Text style={{ color: Colors.primary, fontWeight: "600" }}>
                  Log In
                </Text>
              </Text>
            </Pressable>
          </Link>
        </View>
      </View>
    </ScrollView>
  );
}
