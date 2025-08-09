import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "./HomeScreen";
import PerfilScreen from "./PerfilScreen";
import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native";

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName = route.name === "Início" ? "home" : "person";
          return (
            <View testID={`tab-icon-${route.name.toLowerCase()}`}>
              <Ionicons name={iconName} size={size} color={color} />
            </View>
          );
        },
        tabBarActiveTintColor: "#0196a6",
        tabBarInactiveTintColor: "gray",
        headerShown: false,
        tabBarTestID: `tab-${route.name.toLowerCase()}`,
      })}
    >
      <Tab.Screen
        name="Início"
        component={HomeScreen}
        options={{ tabBarTestID: 'tab-início' }}
      />
      <Tab.Screen
        name="Perfil"
        component={PerfilScreen}
        options={{ tabBarTestID: 'tab-perfil' }}
      />
    </Tab.Navigator>
  );
}
