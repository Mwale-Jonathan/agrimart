import { Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      <View className="w-full max-w-sm rounded-xl border border-border bg-card p-6">
        <Text className="text-3xl font-semibold text-foreground">Agrimart</Text>
        <Text className="mt-3 text-base leading-6 text-muted-foreground">
          Market prices, suppliers, and produce listings in one place.
        </Text>
        <View className="mt-6 rounded-lg bg-primary px-4 py-3">
          <Text className="text-center text-base font-semibold text-primary-foreground">
            Browse Produce
          </Text>
        </View>
      </View>
    </View>
  );
}
