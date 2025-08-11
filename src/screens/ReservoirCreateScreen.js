import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView
} from "react-native";

export default function ReservoirCreateScreen({ navigation }) {
  const [nome, setNome] = useState("");
  const [localizacao, setLocalizacao] = useState("");
  const [tipo, setTipo] = useState("");
  const [capacidade, setCapacidade] = useState("");
  const [mensagem, setMensagem] = useState("");

  const cadastrarReservatorio = () => {
    const capacidadeFinal = isNaN(parseFloat(capacidade)) ? 0 : parseFloat(capacidade);

    fetch("http://localhost:3000/reservatorios/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome,
        localizacao,
        tipo,
        capacidade: capacidadeFinal,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("Reservatório cadastrado:", data);
        setMensagem("Reservatório cadastrado com sucesso!");

        // Limpa os campos
        setNome("");
        setLocalizacao("");
        setTipo("");
        setCapacidade("");

        // Volta para a tela anterior ou remove mensagem depois de tempo
        setTimeout(() => {
          setMensagem("");
          if (navigation) navigation.goBack();
        }, 2000);
      })
      .catch((error) => {
        console.error("Erro ao cadastrar reservatório:", error);
        setMensagem("Erro ao cadastrar reservatório.");
        setTimeout(() => setMensagem(""), 3000);
      });
  };

  return (
    <ScrollView contentContainerStyle={styles.container} testID="reservoirCreateScreen">
      <View style={styles.card} testID="formCard">
        <Text style={styles.label}>Nome do reservatório</Text>
        <TextInput
          style={styles.input}
          value={nome}
          onChangeText={setNome}
          testID="nomeInput"
          placeholder="Digite o nome"
        />

        <Text style={styles.label}>Localização</Text>
        <TextInput
          style={[styles.input, { height: 80 }]}
          value={localizacao}
          onChangeText={setLocalizacao}
          multiline
          testID="localizacaoInput"
          placeholder="Digite a localização"
        />

        <Text style={styles.label}>Tipo de reservatório</Text>
        <TextInput
          style={styles.input}
          value={tipo}
          onChangeText={setTipo}
          testID="tipoInput"
          placeholder="Digite o tipo"
        />

        <Text style={styles.label}>Capacidade (Litros)</Text>
        <TextInput
          style={styles.input}
          value={capacidade}
          onChangeText={setCapacidade}
          keyboardType="numeric"
          testID="capacidadeInput"
          placeholder="Digite a capacidade"
        />

        <TouchableOpacity
          style={styles.button}
          onPress={cadastrarReservatorio}
          testID="cadastrarButton"
        >
          <Text style={styles.buttonText}>Cadastrar</Text>
        </TouchableOpacity>

        {mensagem ? (
          <Text
            style={{
              color: mensagem.includes("Erro") ? "red" : "green",
              marginTop: 15
            }}
            testID="mensagemText"
          >
            {mensagem}
          </Text>
        ) : null}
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
  },
  button: {
    backgroundColor: "#1AA3B5",
    padding: 15,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
