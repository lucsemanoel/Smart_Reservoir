import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function RegisterScreen({ navigation }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");
  const [senha, setSenha] = useState("");
  const [showSenha, setShowSenha] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image source={require("../assets/logo.png")} style={styles.logo} />
      </View>
      <Text style={styles.title}>Cadastre-se</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome completo"
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        style={styles.input}
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="CPF"
        value={cpf}
        onChangeText={setCpf}
      />
      <TextInput
        style={styles.input}
        placeholder="Telefone"
        value={telefone}
        onChangeText={setTelefone}
      />
      <View style={{ position: "relative" }}>
        <TextInput
          style={styles.input}
          placeholder="******"
          secureTextEntry={!showSenha}
          value={senha}
          onChangeText={setSenha}
        />
        <TouchableOpacity
          style={{
            position: "absolute",
            right: 15,
            top: 7,
            zIndex: 2,
          }}
          onPress={() => setShowSenha((prev) => !prev)}
        >
          <Ionicons
            name={showSenha ? "eye" : "eye-off"}
            size={24}
            color="#888"
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Cadastrar</Text>
      </TouchableOpacity>

      <Text style={styles.text}>
        Já tem uma conta?
        <Text style={styles.link} onPress={() => navigation.navigate("Login")}>
          {" "}
          Entre aqui
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#F0F8FF",
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 83,
    marginTop: -180,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
    color: "#0099cc",
  },

  input: {
    backgroundColor: "#fff",
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#ccc",
  },

  button: {
    backgroundColor: "#00aabb",
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  text: {
    textAlign: "center",
    marginTop: 16,
  },

  link: {
    color: "#29A646",
  },

  logo: {
    width: 300,
    height: 150,
    resizeMode: "contain",
    alignSelf: "center",
    marginBottom: 16,
  },
});
