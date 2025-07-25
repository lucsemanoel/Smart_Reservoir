import React from "react";
import { View, Text, StyleSheet, Image, ScrollView } from "react-native";
import logo from "../assets/logo.png";

export default function SobreScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 20 }}>
      <Image source={logo} style={styles.logo} resizeMode="contain" />

      <View style={styles.card}>
        <Text style={styles.title}>Bem-vindo ao Smart Reservoir!</Text>
        <Text style={styles.paragraph}>
          Nosso aplicativo é projetado para que você economize água e gerencie
          seu reservatório com total eficiência!{"\n"}
          Com recursos inovadores e um design amigável, você terá tudo que
          precisa na palma da sua mão.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Recursos Principais</Text>
        <Text style={styles.listItem}>
          📊 Monitoramento em tempo real de nível de água e consumo.
        </Text>
        <Text style={styles.listItem}>
          💧 Alertas automáticos quando o nível estiver baixo.
        </Text>
        <Text style={styles.listItem}>
          📱 Acesso fácil pelo celular em qualquer lugar.
        </Text>
        <Text style={styles.listItem}>
          🔒 Segurança dos nossos usuários em primeiro lugar.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F0F8FF",
  },

  logo: {
    width: 250,
    height: 150,
    alignSelf: "center",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
    marginBottom: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

  title: {
    fontSize: 20,
    color: "#0196a6",
    fontWeight: "bold",
    marginBottom: 10,
  },

  paragraph: {
    fontSize: 14,
    color: "#333",
  },
  
  listItem: {
    fontSize: 14,
    marginBottom: 8,
  },
});
