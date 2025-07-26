import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View, Text, StyleSheet } from "react-native";

import MainTabs from "./MainTabs";
import SupportScreen from "./SupportScreen";
import AlertsScreen from "./AlertsScreen";
import AboutScreen from "./AboutScreen";

import ReservoirListScreen from "./ReservoirListScreen";
import ReservoirDetailScreen from "./ReservoirDetailScreen";
import ReservoirCreateScreen from "./ReservoirCreateScreen";

function Placeholder({ route }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{route.name}</Text>
    </View>
  );
}

// Stack para gerenciar as telas de Reservatórios
const ReservoirStack = createNativeStackNavigator();

function ReservoirNavigator() {
  return (
    <ReservoirStack.Navigator screenOptions={{ headerShown: true }}>
      <ReservoirStack.Screen
        name="Reservatórios"
        component={ReservoirListScreen}
      />
      <ReservoirStack.Screen
        name="ReservatórioDetalhes"
        component={ReservoirDetailScreen}
      />
      <ReservoirStack.Screen
        name="ReservatórioCriar"
        component={ReservoirCreateScreen}
      />
    </ReservoirStack.Navigator>
  );
}

const Drawer = createDrawerNavigator();

export default function MainDrawer() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: true,
        drawerActiveTintColor: "#0196a6",
        drawerInactiveTintColor: "gray",
      }}
    >
      <Drawer.Screen name="Início" component={MainTabs} />
      <Drawer.Screen name="Usuários" component={Placeholder} />
      <Drawer.Screen name="Reservatórios" component={ReservoirNavigator} />
      <Drawer.Screen name="Monitoramento" component={Placeholder} />
      <Drawer.Screen name="Suporte" component={SupportScreen} />
      <Drawer.Screen name="Sobre" component={AboutScreen} />
      <Drawer.Screen name="Notificações de alertas" component={AlertsScreen} />
      <Drawer.Screen
        name="Sair"
        component={Placeholder}
        options={{ drawerLabelStyle: { color: "red" } }}
      />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F0F8FF",
  },
  text: {
    fontSize: 20,
    color: "#0196a6",
  },
});
