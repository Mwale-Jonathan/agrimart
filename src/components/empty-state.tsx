import React from "react";
import { View, Text, Pressable } from "react-native";
import { Colors, Spacing, FontSize, BorderRadius } from "@/src/constants";

interface EmptyStateProps {
  icon: string;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon,
  title,
  message,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: Spacing.xxxl,
        paddingVertical: 60,
      }}
    >
      <Text style={{ fontSize: 48, marginBottom: Spacing.lg }}>{icon}</Text>
      <Text
        style={{
          fontSize: FontSize.xl,
          fontWeight: "700",
          color: Colors.text,
          textAlign: "center",
          marginBottom: Spacing.sm,
        }}
      >
        {title}
      </Text>
      <Text
        style={{
          fontSize: FontSize.md,
          color: Colors.textSecondary,
          textAlign: "center",
          lineHeight: 22,
        }}
      >
        {message}
      </Text>
      {actionLabel && onAction && (
        <Pressable
          onPress={onAction}
          style={{
            marginTop: Spacing.xl,
            backgroundColor: Colors.primary,
            paddingHorizontal: Spacing.xxl,
            paddingVertical: Spacing.md,
            borderRadius: BorderRadius.md,
            borderCurve: "continuous",
          }}
        >
          <Text
            style={{
              fontSize: FontSize.md,
              fontWeight: "600",
              color: Colors.textInverse,
            }}
          >
            {actionLabel}
          </Text>
        </Pressable>
      )}
    </View>
  );
}

export function LoadingState({ message = "Loading..." }: { message?: string }) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 60,
      }}
    >
      <Text style={{ fontSize: 32, marginBottom: Spacing.md }}>⏳</Text>
      <Text
        style={{
          fontSize: FontSize.md,
          color: Colors.textSecondary,
        }}
      >
        {message}
      </Text>
    </View>
  );
}

export function ErrorState({
  message = "Something went wrong",
  onRetry,
}: {
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <EmptyState
      icon="⚠️"
      title="Error"
      message={message}
      actionLabel={onRetry ? "Retry" : undefined}
      onAction={onRetry}
    />
  );
}
