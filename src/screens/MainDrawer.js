import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { View, Text, StyleSheet } from "react-native";
import MainTabs from "./MainTabs";
import SupportScreen from "./SupportScreen";
import AlertsScreen from "./AlertsScreen";
import AboutScreen from "./AboutScreen";

function Placeholder({ route }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{route.name}</Text>
    </View>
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
      {/* O menu lateral leva à tela que tem o Tabs */}
      <Drawer.Screen name="Início" component={MainTabs} />
      <Drawer.Screen name="Usuários" component={Placeholder} />
      <Drawer.Screen name="Reservatórios" component={Placeholder} />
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
