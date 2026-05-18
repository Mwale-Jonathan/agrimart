import React from "react";
import { Tabs } from "expo-router";
import { Text, View } from "react-native";
import { AppContext } from "@/src/context/app-context";
import { Colors, FontSize } from "@/src/constants";

function TabIcon({ icon, focused }: { icon: string; focused: boolean }) {
  return (
    <View className="items-center justify-center">
      <Text className={focused ? "text-[22px] opacity-100" : "text-[22px] opacity-60"}>
        {icon}
      </Text>
    </View>
  );
}

export default function TabLayout() {
  const { currentUser } = React.use(AppContext);
  const isFarmer = currentUser?.role === "farmer";

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textTertiary,
        tabBarStyle: {
          backgroundColor: Colors.surface,
          borderTopColor: Colors.border,
        },
        tabBarLabelStyle: {
          fontSize: FontSize.xs,
          fontWeight: "600",
        },
      }}
    >
      <Tabs.Screen
        name="(home)"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="🏠" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="(products)"
        options={{
          title: "Products",
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="🛒" focused={focused} />
          ),
          href: isFarmer ? null : "/(tabs)/(products)",
        }}
      />
      <Tabs.Screen
        name="(farmer)"
        options={{
          title: "My Farm",
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="🧑‍🌾" focused={focused} />
          ),
          href: isFarmer ? "/(tabs)/(farmer)" : null,
        }}
      />
      <Tabs.Screen
        name="(map)"
        options={{
          title: "Nearby",
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="📍" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="(settings)"
        options={{
          title: "Settings",
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="⚙️" focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}
