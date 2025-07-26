import React from "react";
import { View, Text, TextInput, StyleSheet, ScrollView } from "react-native";

export default function ReservoirDetailScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>ID</Text>
        <TextInput style={styles.input} value="001" editable={false} />

        <Text style={styles.label}>Nome do reservatório</Text>
        <TextInput
          style={styles.input}
          value="Reservatório 001"
          editable={false}
        />

        <Text style={styles.label}>Localização</Text>
        <TextInput
          style={[styles.input, { height: 80 }]}
          value="160 BR-101, S/N - Areia Branca, Canguaretama - RN, 59190-000"
          multiline
          editable={false}
        />

        <Text style={styles.label}>Tipo de reservatório</Text>
        <TextInput style={styles.input} value="Caixa d'agua" editable={false} />

        <Text style={styles.label}>Capacidade (Litros)</Text>
        <TextInput style={styles.input} value="2.000" editable={false} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: "#E6F4F9" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 20,
    elevation: 3,
  },
  label: { fontWeight: "bold", marginBottom: 5, color: "#333" },
  input: {
    backgroundColor: "#f5f5f5",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    marginBottom: 15,
  },
});
