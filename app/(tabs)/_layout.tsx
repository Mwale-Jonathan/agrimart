import { AppContext } from "@/src/context/app-context";
import { cn } from "@/src/lib/utils";
import { Tabs } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

function TabIcon({ icon, focused }: { icon: string; focused: boolean }) {
  return (
    <View className="items-center justify-center">
      <Text
        className={
          focused ? "text-[22px] opacity-100" : "text-[22px] opacity-60"
        }
      >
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

        // 1. Style the Label using NativeWind classes instead of tabBarLabelStyle
        tabBarLabel: ({ focused, children }) => (
          <Text
            className={cn(
              "text-xs font-semibold pb-1",
              focused ? "text-primary" : "text-muted-foreground", // Replaces active/inactive tint colors
            )}
          >
            {children}
          </Text>
        ),

        // 2. Style the TabBar background & borders using NativeWind instead of tabBarStyle
        tabBarBackground: () => (
          <View className="absolute inset-0 bg-card border-t border-border" />
        ),

        // 3. Optional layout adjustment: hides default background/borders so your custom background renders perfectly
        tabBarStyle: {
          borderTopWidth: 0,
          elevation: 0,
        },
      }}
    >
      <Tabs.Screen
        name="(home)"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => <TabIcon icon="🏠" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="(products)"
        options={{
          title: "Products",
          tabBarIcon: ({ focused }) => <TabIcon icon="🛒" focused={focused} />,
          href: isFarmer ? null : "/(tabs)/(products)",
        }}
      />
      <Tabs.Screen
        name="(farmer)"
        options={{
          title: "My Farm",
          tabBarIcon: ({ focused }) => <TabIcon icon="🧑‍🌾" focused={focused} />,
          href: isFarmer ? "/(tabs)/(farmer)" : null,
        }}
      />
      <Tabs.Screen
        name="(map)"
        options={{
          title: "Nearby",
          tabBarIcon: ({ focused }) => <TabIcon icon="📍" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="(settings)"
        options={{
          title: "Settings",
          tabBarIcon: ({ focused }) => <TabIcon icon="⚙️" focused={focused} />,
        }}
      />
    </Tabs>
  );
}
