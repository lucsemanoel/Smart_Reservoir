import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";

export default function CadastroReservatorio({ navigation }) {
  const [nome, setNome] = useState("");
  const [localizacao, setLocalizacao] = useState("");
  const [tipo, setTipo] = useState("");
  const [altura, setAltura] = useState("");
  const [profundidade, setProfundidade] = useState("");
  const [largura, setLargura] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCadastro = async () => {
    if (!nome.trim() || !localizacao.trim()) {
      Alert.alert("Erro", "Nome e localização são obrigatórios.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:3000/reservatorios/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome,
          localizacao,
          tipo,
          altura_cm: parseFloat(altura) || 0,
          profundidade_cm: parseFloat(profundidade) || 0,
          largura_cm: parseFloat(largura) || 0,
        }),
      });
      const data = await response.json();

      if (data.num_erro === 0 || data.success || !data.num_erro) {
        Alert.alert("Sucesso", "Reservatório cadastrado com sucesso!");
        navigation.goBack();
      } else {
        Alert.alert("Erro", data.msg_erro || "Erro ao cadastrar reservatório.");
      }
    } catch (error) {
      Alert.alert("Erro", "Erro ao cadastrar reservatório: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} testID="container">
      <View style={styles.card} testID="formCard">
        <Text style={styles.label}>Nome do reservatório</Text>
        <TextInput
          style={styles.input}
          value={nome}
          onChangeText={setNome}
          placeholder="Nome"
          testID="nomeInput"
        />

        <Text style={styles.label}>Localização</Text>
        <TextInput
          style={[styles.input, { height: 80 }]}
          value={localizacao}
          onChangeText={setLocalizacao}
          placeholder="Localização"
          multiline
          testID="localizacaoInput"
        />

        <Text style={styles.label}>Tipo de reservatório</Text>
        <TextInput
          style={styles.input}
          value={tipo}
          onChangeText={setTipo}
          placeholder="Tipo"
          testID="tipoInput"
        />

        <Text
          style={[
            styles.label,
            { marginTop: 10, fontSize: 16, color: "#1AA3B5", fontWeight: "bold" },
          ]}
        >
          Definir dimensões do tanque de água (cm)
        </Text>

        <Text style={styles.label}>Altura</Text>
        <TextInput
          style={styles.input}
          value={altura}
          onChangeText={setAltura}
          placeholder="Altura (cm)"
          keyboardType="numeric"
          testID="capacidadeInput"
        />

        <Text style={styles.label}>Profundidade</Text>
        <TextInput
          style={styles.input}
          value={profundidade}
          onChangeText={setProfundidade}
          placeholder="Profundidade (cm)"
          keyboardType="numeric"
        />

        <Text style={styles.label}>Largura</Text>
        <TextInput
          style={styles.input}
          value={largura}
          onChangeText={setLargura}
          placeholder="Largura (cm)"
          keyboardType="numeric"
        />

        <TouchableOpacity
          style={[styles.button, loading && { backgroundColor: "#999" }]}
          onPress={handleCadastro}
          disabled={loading}
          testID="cadastrarButton"
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Cadastrar</Text>
          )}
        </TouchableOpacity>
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
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#1AA3B5",
    padding: 15,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
