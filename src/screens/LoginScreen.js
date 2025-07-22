import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function LoginScreen({ navigation }) {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [showSenha, setShowSenha] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image source={require("../assets/logo.png")} style={styles.logo} />
      </View>

      <Text style={styles.title}>Bem-vindo ao {"\n"} Smart Reservoir</Text>

      <TextInput
        style={styles.input}
        placeholder="Usuário"
        value={usuario}
        onChangeText={setUsuario}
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
            top: 13,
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

      {/* O "navigation.replace" serve para que o usuário não consiga voltar para o login com o botão de voltar. */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.replace("Drawer")}
      >
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <Text style={styles.text}>
        Não tem uma conta?
        <Text
          style={[styles.link, { color: "#29A646" }]}
          onPress={() => navigation.navigate("Register")}
        >
          {" "}
          Registre-se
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
    marginBottom: 100,
    marginTop: -200,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
    color: "#0099cc",
  },

  input: {
    backgroundColor: "#ffffff",
    borderRadius: 6,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ccc",
  },

  button: {
    backgroundColor: "#1AA3B5",
    padding: 15,
    borderRadius: 6,
    alignItems: "center",
    marginVertical: 20,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  logo: {
    width: 300,
    height: 150,
    resizeMode: "contain",
  },

  text: {
    textAlign: "center",
    marginTop: 10,
  },
});
