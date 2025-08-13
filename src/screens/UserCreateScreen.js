import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function CadastroUsuario({ navigation, route }) {
  const usuarioParaEditar = route?.params?.usuario || null;

  const [nome, setNome] = useState(usuarioParaEditar ? usuarioParaEditar.nome : "");
  const [email, setEmail] = useState(usuarioParaEditar ? usuarioParaEditar.email : "");
  const [cpf, setCpf] = useState(usuarioParaEditar ? usuarioParaEditar.cpf : "");
  const [telefone, setTelefone] = useState(usuarioParaEditar ? usuarioParaEditar.telefone : "");
  const [senha, setSenha] = useState("");  // Não preenche a senha por segurança
  const [showSenha, setShowSenha] = useState(false);

  const [mensagem, setMensagem] = useState("");
  const [loading, setLoading] = useState(false);

  const cadastrarUsuario = async () => {
    if (!nome || !email || !cpf || !telefone || (!usuarioParaEditar && !senha)) {
      setMensagem("Erro: preencha todos os campos.");
      setTimeout(() => setMensagem(""), 2500);
      return;
    }

    try {
      setLoading(true);

      const url = usuarioParaEditar
        ? "http://localhost:3000/usuarios/update"
        : "http://localhost:3000/usuarios/signup";

      const body = usuarioParaEditar
        ? {
            idusuario: usuarioParaEditar.idusuario,
            nome,
            email,
            cpf,
            telefone,
            password: senha, 
          }
        : {
            nome,
            email,
            cpf,
            telefone,
            password: senha,
          };

      const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await resp.json();

      if (!resp.ok) {
        throw new Error(data?.msg_erro || "Erro ao salvar usuário.");
      }

      setMensagem(
        data?.msg ||
        (usuarioParaEditar ? "Usuário atualizado com sucesso!" : "Usuário cadastrado com sucesso!")
      );

      if (!usuarioParaEditar) {
        setNome("");
        setEmail("");
        setCpf("");
        setTelefone("");
        setSenha("");
      }

      setTimeout(() => {
        setMensagem("");
        navigation?.goBack();
      }, 1800);
    } catch (e) {
      setMensagem(`Erro: ${e.message}`);
      setTimeout(() => setMensagem(""), 3000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} testID="usuarioCreateScreen">
      <View style={styles.card} testID="formCard">
        <Text style={styles.label}>Nome</Text>
        <TextInput
          style={styles.input}
          value={nome}
          onChangeText={setNome}
          placeholder="Joao.Silva"
          testID="nomeInput"
        />

        <Text style={styles.label}>E-mail</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="joao.silva@email.com"
          keyboardType="email-address"
          autoCapitalize="none"
          testID="emailInput"
        />

        <Text style={styles.label}>CPF</Text>
        <TextInput
          style={styles.input}
          value={cpf}
          onChangeText={setCpf}
          placeholder="000.000.000-00"
          keyboardType="numeric"
          testID="cpfInput"
        />

        <Text style={styles.label}>Telefone</Text>
        <TextInput
          style={styles.input}
          value={telefone}
          onChangeText={setTelefone}
          placeholder="(88) 99999-9999"
          keyboardType="phone-pad"
          testID="telefoneInput"
        />

        <Text style={styles.label}>Senha</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={[styles.input, { paddingRight: 42 }]}
            value={senha}
            onChangeText={setSenha}
            placeholder="Digite a senha"
            secureTextEntry={!showSenha}
            testID="senhaInput"
          />
          <TouchableOpacity
            style={styles.eyeIcon}
            onPress={() => setShowSenha((s) => !s)}
            testID="toggleSenha"
          >
            <Ionicons name={showSenha ? "eye" : "eye-off"} size={22} color="#888" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.7 }]}
          onPress={cadastrarUsuario}
          disabled={loading}
          testID="cadastrarButton"
        >
          {loading ? (
            <ActivityIndicator />
          ) : (
            <Text style={styles.buttonText}>
              {usuarioParaEditar ? "Salvar Alterações" : "Cadastrar"}
            </Text>
          )}
        </TouchableOpacity>

        {!!mensagem && (
          <Text
            style={{ color: mensagem.startsWith("Erro") ? "red" : "green", marginTop: 15 }}
            testID="mensagemText"
          >
            {mensagem}
          </Text>
        )}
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
  passwordContainer: { position: "relative" },
  eyeIcon: { position: "absolute", right: 12, top: 12 },
  button: {
    backgroundColor: "#1AA3B5",
    padding: 15,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
