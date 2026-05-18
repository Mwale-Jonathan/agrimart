import React from "react";
import { View, Text, Pressable, Linking, Alert } from "react-native";
import { Colors, Spacing, FontSize, BorderRadius } from "@/src/constants";
import { getCallUrl, getWhatsAppUrl } from "@/src/lib/helpers";

interface ContactButtonsProps {
  phone: string;
  productName?: string;
  compact?: boolean;
}

export function ContactButtons({
  phone,
  productName,
  compact = false,
}: ContactButtonsProps) {
  const handleCall = () => {
    Linking.openURL(getCallUrl(phone)).catch(() =>
      Alert.alert("Error", "Could not open phone dialer")
    );
  };

  const handleWhatsApp = () => {
    const message = productName
      ? `Hi, I'm interested in your ${productName} listed on AgriMart.`
      : "Hi, I found your listing on AgriMart.";
    Linking.openURL(getWhatsAppUrl(phone, message)).catch(() =>
      Alert.alert("Error", "Could not open WhatsApp")
    );
  };

  if (compact) {
    return (
      <View style={{ flexDirection: "row", gap: Spacing.sm }}>
        <Pressable
          onPress={handleCall}
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            backgroundColor: Colors.primaryFaint,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={{ fontSize: 20 }}>📞</Text>
        </Pressable>
        <Pressable
          onPress={handleWhatsApp}
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            backgroundColor: "#DCFCE7",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={{ fontSize: 20 }}>💬</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={{ flexDirection: "row", gap: Spacing.md }}>
      <Pressable
        onPress={handleCall}
        style={({ pressed }) => ({
          flex: 1,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: Spacing.sm,
          paddingVertical: Spacing.md,
          borderRadius: BorderRadius.md,
          borderCurve: "continuous",
          backgroundColor: pressed ? Colors.primaryDark : Colors.primary,
        })}
      >
        <Text style={{ fontSize: 18 }}>📞</Text>
        <Text
          style={{
            fontSize: FontSize.md,
            fontWeight: "600",
            color: Colors.textInverse,
          }}
        >
          Call
        </Text>
      </Pressable>
      <Pressable
        onPress={handleWhatsApp}
        style={({ pressed }) => ({
          flex: 1,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: Spacing.sm,
          paddingVertical: Spacing.md,
          borderRadius: BorderRadius.md,
          borderCurve: "continuous",
          backgroundColor: pressed ? "#1B9D41" : "#25D366",
        })}
      >
        <Text style={{ fontSize: 18 }}>💬</Text>
        <Text
          style={{
            fontSize: FontSize.md,
            fontWeight: "600",
            color: Colors.textInverse,
          }}
        >
          WhatsApp
        </Text>
      </Pressable>
    </View>
  );
}
