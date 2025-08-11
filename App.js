import { ReservoirProvider } from "./src/screens/ReservoirContext";

import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoadingScreen from "./src/screens/LoadingScreen";
import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";

import MainDrawer from "./src/screens/MainDrawer";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <ReservoirProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Loading"
          screenOptions={{
            headerShown: false,
            contentStyle: {
              backgroundColor: "#F0F8FF",
            },
          }}
        >
          <Stack.Screen name="Loading" component={LoadingScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="Drawer" component={MainDrawer} />
        </Stack.Navigator>
      </NavigationContainer>
    </ReservoirProvider>
  );
}
