import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Modal,
} from "react-native";
import axios from "axios";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

export default function ListaUsuarios({ navigation }) {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Estados para edição inline
  const [usuarioEditando, setUsuarioEditando] = useState(null);
  const [nomeEdit, setNomeEdit] = useState("");
  const [emailEdit, setEmailEdit] = useState("");
  const [cpfEdit, setCpfEdit] = useState("");
  const [telefoneEdit, setTelefoneEdit] = useState("");

  const [modalVisible, setModalVisible] = useState(false);
  const [idUsuarioRem, setIdUsuarioRem] = useState(null);

  // Carregar usuários do backend
  const carregarUsuarios = async () => {
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:3000/usuarios/list");
      setUsuarios(response.data.res || []);
    } catch (e) {
      Alert.alert("Erro", "Erro ao carregar usuários: " + e.message);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      carregarUsuarios();
    }, [])
  );

  // Iniciar edição inline: preenche campos e abre form
  const iniciarEdicao = (usuario) => {
    if (usuarioEditando && usuarioEditando.idusuario === usuario.idusuario) {
      setUsuarioEditando(null); // cancela edição se clicar no mesmo de novo
    } else {
      setUsuarioEditando(usuario);
      setNomeEdit(usuario.nome);
      setEmailEdit(usuario.email);
      setCpfEdit(usuario.cpf);
      setTelefoneEdit(usuario.telefone);
    }
  };

  // Salvar edição no backend
  const salvarEdicao = async () => {
    if (!nomeEdit || !emailEdit || !cpfEdit || !telefoneEdit) {
      Alert.alert("Erro", "Preencha todos os campos.");
      return;
    }
    try {
      const res = await axios.post("http://localhost:3000/usuarios/update", {
        idusuario: usuarioEditando.idusuario,
        nome: nomeEdit,
        email: emailEdit,
        cpf: cpfEdit,
        telefone: telefoneEdit,
      });

      if (res.data.num_erro === 0) {
        setUsuarios((old) =>
          old.map((u) =>
            u.idusuario === usuarioEditando.idusuario
              ? { ...u, nome: nomeEdit, email: emailEdit, cpf: cpfEdit, telefone: telefoneEdit }
              : u
          )
        );
        setUsuarioEditando(null);
        Alert.alert("Sucesso", res.data.msg);
      } else {
        Alert.alert("Erro", res.data.msg_erro || "Erro ao atualizar usuário.");
      }
    } catch (e) {
      Alert.alert("Erro", "Erro ao atualizar usuário: " + e.message);
    }
  };

  // Remover usuário
  const rem = async (idusuario) => {
    try {
      const res = await axios.post("http://localhost:3000/usuarios/rem", { idusuario });
      if (res.data.num_erro === 0) {
        Alert.alert("Sucesso", res.data.msg);
        carregarUsuarios();
      } else {
        Alert.alert("Erro", res.data.msg_erro || "Erro ao remover usuário.");
      }
    } catch (e) {
      Alert.alert("Erro", "Erro ao remover usuário: " + e.message);
    } finally {
      setModalVisible(false);
      setIdUsuarioRem(null);
    }
  };

  const confirmarRemocao = () => {
    if (idUsuarioRem !== null) {
      rem(idUsuarioRem);
    }
  };

  if (loading) {
    return <ActivityIndicator size="large" style={{ marginTop: 20 }} />;
  }

  return (
    <View style={styles.container}>
      {/* Barra de busca e botão criar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color="#888" style={styles.searchIcon} />
        <TextInput
          placeholder="Buscar usuário..."
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
        <TouchableOpacity
          style={styles.createButton}
          onPress={() => navigation.navigate("UsuáriosCriar")}
        >
          <Text style={styles.createButtonText}>Criar novo</Text>
        </TouchableOpacity>
      </View>

      {/* Lista de usuários */}
      <FlatList
        data={usuarios.filter((u) => u.nome.toLowerCase().includes(search.toLowerCase()))}
        keyExtractor={(item) => item.idusuario.toString()}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            {/* Se estiver editando esse usuário, mostrar formulário */}
            {usuarioEditando?.idusuario === item.idusuario ? (
              <View style={styles.editForm}>
                <Text style={styles.label}>Nome</Text>
                <TextInput
                  style={styles.input}
                  value={nomeEdit}
                  onChangeText={setNomeEdit}
                  placeholder="Nome"
                />

                <Text style={styles.label}>E-mail</Text>
                <TextInput
                  style={styles.input}
                  value={emailEdit}
                  onChangeText={setEmailEdit}
                  placeholder="Email"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />

                <Text style={styles.label}>CPF</Text>
                <TextInput
                  style={styles.input}
                  value={cpfEdit}
                  onChangeText={setCpfEdit}
                  placeholder="CPF"
                  keyboardType="numeric"
                />

                <Text style={styles.label}>Telefone</Text>
                <TextInput
                  style={styles.input}
                  value={telefoneEdit}
                  onChangeText={setTelefoneEdit}
                  placeholder="Telefone"
                  keyboardType="phone-pad"
                />

                <View style={styles.buttonsRow}>
                  <TouchableOpacity
                    style={[styles.button, { backgroundColor: "green", flex: 1, marginRight: 5 }]}
                    onPress={salvarEdicao}
                    testID="salvarEdicaoButton"
                  >
                    <Text style={styles.buttonText}>Salvar</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.button, { backgroundColor: "gray", flex: 1, marginLeft: 5 }]}
                    onPress={() => setUsuarioEditando(null)}
                    testID="cancelarEdicaoButton"
                  >
                    <Text style={styles.buttonText}>Cancelar</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              // Caso não esteja editando, mostra info e ícones
              <>
                <Text style={styles.itemText}>{item.nome}</Text>
                <View style={styles.iconGroup}>
                  <Ionicons
                    name="eye-outline"
                    size={20}
                    style={styles.icon}
                    onPress={() =>
                      navigation.navigate("UsuárioDetalhes", { id: item.idusuario })
                    }
                  />
                  <Ionicons
                    name="create-outline"
                    size={20}
                    style={styles.icon}
                    onPress={() => iniciarEdicao(item)}
                  />
                  <Ionicons
                    name="trash-outline"
                    size={20}
                    style={styles.icon}
                    onPress={() => {
                      setIdUsuarioRem(item.idusuario);
                      setModalVisible(true);
                    }}
                  />
                </View>
              </>
            )}
          </View>
        )}
      />

      {/* Modal confirmação exclusão */}
      <Modal animationType="fade" transparent visible={modalVisible}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={{ fontSize: 18, textAlign: "center" }}>
              Você quer realmente excluir o registro?
            </Text>
            <View style={{ flexDirection: "row", marginTop: 20 }}>
              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: "#e53935" }]}
                onPress={confirmarRemocao}
              >
                <Text style={styles.modalButtonText}>Excluir</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: "#ccc" }]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#E6F4F9" },
  searchContainer: { flexDirection: "row", marginBottom: 20 },
  searchIcon: { alignSelf: "center", marginRight: 8 },
  searchInput: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 6,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    marginRight: 10,
    padding: 8,
  },
  createButton: {
    backgroundColor: "#1AA3B5",
    paddingHorizontal: 12,
    justifyContent: "center",
    borderRadius: 6,
  },
  createButtonText: { color: "#fff", fontWeight: "bold" },
  listItem: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 6,
    marginBottom: 8,
    alignItems: "center",
    justifyContent: "space-between",
  },
  itemText: { fontSize: 14, fontWeight: "600" },
  iconGroup: { flexDirection: "row" },
  icon: { marginLeft: 15, color: "#000" },

  button: {
    backgroundColor: "#1AA3B5", // Mantive a cor padrão aqui
    padding: 15,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 8,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 8,
    width: "80%",
  },
  modalButton: {
    flex: 1,
    padding: 10,
    borderRadius: 6,
    marginHorizontal: 5,
    alignItems: "center",
  },
  modalButtonText: { color: "#fff", fontWeight: "bold" },

  label: {
    fontWeight: "bold",
    marginBottom: 5,
    color: "#333",
  },

  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    marginBottom: 15,
  },

  editForm: {
    backgroundColor: "#f9f9f9",
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
    width: "100%",
  },

  buttonsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
