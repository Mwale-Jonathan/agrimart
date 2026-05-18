import React from "react";
import { View, Text } from "react-native";
import { Colors, Spacing, FontSize, BorderRadius } from "@/src/constants";
import type { AvailabilityStatus } from "@/src/types";
import { getAvailabilityLabel } from "@/src/lib/helpers";

const STATUS_CONFIG: Record<
  string,
  { bg: string; text: string; dot: string }
> = {
  available: {
    bg: Colors.primaryFaint,
    text: Colors.available,
    dot: Colors.available,
  },
  limited: {
    bg: Colors.accentLight,
    text: Colors.limited,
    dot: Colors.limited,
  },
  sold_out: {
    bg: Colors.dangerLight,
    text: Colors.soldOut,
    dot: Colors.soldOut,
  },
  hidden: {
    bg: Colors.borderLight,
    text: Colors.hidden,
    dot: Colors.hidden,
  },
};

interface AvailabilityBadgeProps {
  status: AvailabilityStatus;
  size?: "sm" | "md";
}

export function AvailabilityBadge({
  status,
  size = "md",
}: AvailabilityBadgeProps) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.available;
  const isSmall = size === "sm";

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        backgroundColor: config.bg,
        paddingHorizontal: isSmall ? Spacing.sm : Spacing.md,
        paddingVertical: isSmall ? 2 : 4,
        borderRadius: BorderRadius.full,
        alignSelf: "flex-start",
      }}
    >
      <View
        style={{
          width: isSmall ? 6 : 8,
          height: isSmall ? 6 : 8,
          borderRadius: isSmall ? 3 : 4,
          backgroundColor: config.dot,
        }}
      />
      <Text
        style={{
          fontSize: isSmall ? FontSize.xs : FontSize.sm,
          fontWeight: "600",
          color: config.text,
        }}
      >
        {getAvailabilityLabel(status)}
      </Text>
    </View>
  );
}
