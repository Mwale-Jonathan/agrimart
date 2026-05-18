import React from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { Colors, Spacing, FontSize, BorderRadius } from "@/src/constants";
import type { Category } from "@/src/types";

interface CategoryChipsProps {
  categories: Category[];
  selected: string | null;
  onSelect: (id: string | null) => void;
}

export function CategoryChips({
  categories,
  selected,
  onSelect,
}: CategoryChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{
        paddingHorizontal: Spacing.lg,
        gap: Spacing.sm,
      }}
    >
      <Pressable
        onPress={() => onSelect(null)}
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: Spacing.lg,
          paddingVertical: Spacing.sm,
          borderRadius: BorderRadius.full,
          backgroundColor: !selected ? Colors.primary : Colors.surface,
          borderWidth: 1,
          borderColor: !selected ? Colors.primary : Colors.border,
        }}
      >
        <Text
          style={{
            fontSize: FontSize.sm,
            fontWeight: "600",
            color: !selected ? Colors.textInverse : Colors.text,
          }}
        >
          All
        </Text>
      </Pressable>
      {categories.map((cat) => {
        const isActive = selected === cat.id;
        return (
          <Pressable
            key={cat.id}
            onPress={() => onSelect(isActive ? null : cat.id)}
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingHorizontal: Spacing.lg,
              paddingVertical: Spacing.sm,
              borderRadius: BorderRadius.full,
              backgroundColor: isActive ? Colors.primary : Colors.surface,
              borderWidth: 1,
              borderColor: isActive ? Colors.primary : Colors.border,
              gap: 6,
            }}
          >
            <Text style={{ fontSize: 16 }}>{cat.icon}</Text>
            <Text
              style={{
                fontSize: FontSize.sm,
                fontWeight: "600",
                color: isActive ? Colors.textInverse : Colors.text,
              }}
            >
              {cat.name}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
