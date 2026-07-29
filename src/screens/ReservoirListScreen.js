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

export default function ListaReservatorios({ navigation }) {
  const [reservatorios, setReservatorios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Estados para edição inline
  const [reservatorioEditando, setReservatorioEditando] = useState(null);
  const [nomeEdit, setNomeEdit] = useState("");
  const [localizacaoEdit, setLocalizacaoEdit] = useState("");
  const [tipoEdit, setTipoEdit] = useState("");
  const [alturaEdit, setAlturaEdit] = useState("");
  const [larguraEdit, setLarguraEdit] = useState("");
  const [profundidadeEdit, setProfundidadeEdit] = useState("");

  const [modalVisible, setModalVisible] = useState(false);
  const [idReservatorioRem, setIdReservatorioRem] = useState(null);

  // Carregar reservatórios do backend
  const carregarReservatorios = async () => {
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:3000/reservatorios/list");
      setReservatorios(response.data.res || []);
    } catch (e) {
      Alert.alert("Erro", "Erro ao carregar reservatórios: " + e.message);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      carregarReservatorios();
    }, [])
  );

  // Iniciar edição inline
  const iniciarEdicao = (reservatorio) => {
    if (reservatorioEditando && reservatorioEditando.idreservatorio === reservatorio.idreservatorio) {
      setReservatorioEditando(null); // cancela edição se clicar no mesmo
    } else {
      setReservatorioEditando(reservatorio);
      setNomeEdit(reservatorio.nome);
      setLocalizacaoEdit(reservatorio.localizacao);
      setTipoEdit(reservatorio.tipo);
      setAlturaEdit(String(reservatorio.altura_cm));
      setLarguraEdit(String(reservatorio.largura_cm));
      setProfundidadeEdit(String(reservatorio.profundidade_cm));
    }
  };

  // Salvar edição no backend
  const salvarEdicao = async () => {
    if (!nomeEdit || !localizacaoEdit || !tipoEdit || !alturaEdit || !larguraEdit || !profundidadeEdit) {
      Alert.alert("Erro", "Preencha todos os campos.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:3000/reservatorios/update", {
        idreservatorio: reservatorioEditando.idreservatorio,
        nome: nomeEdit,
        localizacao: localizacaoEdit,
        tipo: tipoEdit,
        altura_cm: Number(alturaEdit),
        largura_cm: Number(larguraEdit),
        profundidade_cm: Number(profundidadeEdit),
      });

      if (res.data.num_erro === 0) {
        setReservatorios((old) =>
          old.map((r) =>
            r.idreservatorio === reservatorioEditando.idreservatorio
              ? {
                  ...r,
                  nome: nomeEdit,
                  localizacao: localizacaoEdit,
                  tipo: tipoEdit,
                  altura_cm: Number(alturaEdit),
                  largura_cm: Number(larguraEdit),
                  profundidade_cm: Number(profundidadeEdit),
                }
              : r
          )
        );
        setReservatorioEditando(null);
        Alert.alert("Sucesso", res.data.msg);
      } else {
        Alert.alert("Erro", res.data.msg_erro || "Erro ao atualizar reservatório.");
      }
    } catch (e) {
      Alert.alert("Erro", "Erro ao atualizar reservatório: " + e.message);
    }
  };

  // Remover reservatório
  const remover = async (idreservatorio) => {
    try {
      const res = await axios.post("http://localhost:3000/reservatorios/rem", { idreservatorio });
      if (res.data.num_erro === 0) {
        Alert.alert("Sucesso", res.data.msg);
        carregarReservatorios();
      } else {
        Alert.alert("Erro", res.data.msg_erro || "Erro ao remover reservatório.");
      }
    } catch (e) {
      Alert.alert("Erro", "Erro ao remover reservatório: " + e.message);
    } finally {
      setModalVisible(false);
      setIdReservatorioRem(null);
    }
  };

  const confirmarRemocao = () => {
    if (idReservatorioRem !== null) {
      remover(idReservatorioRem);
    }
  };

  if (loading) {
    return <ActivityIndicator size="large" style={{ marginTop: 20 }} />;
  }

  return (
    <View style={styles.container} testID="reservoir-list-screen">
      {/* Barra de busca e botão criar */}
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Buscar reservatório..."
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
          testID="search-input"
        />
        <TouchableOpacity
          style={styles.createButton}
          onPress={() => navigation.navigate("ReservatórioCriar")}
          testID="create-button"
        >
          <Text style={styles.createButtonText}>Criar novo</Text>
        </TouchableOpacity>
      </View>

      {/* Lista de reservatórios */}
      <FlatList
        testID="reservoirs-list"
        data={reservatorios.filter((r) =>
          r.nome.toLowerCase().includes(search.toLowerCase())
        )}
        keyExtractor={(item) => item.idreservatorio.toString()}
        renderItem={({ item }) => (
          <View style={styles.listItem} testID={`reservoir-item-${item.idreservatorio}`}>
            {reservatorioEditando?.idreservatorio === item.idreservatorio ? (
              <View style={styles.editForm}>
                <Text style={styles.label}>Nome</Text>
                <TextInput
                  style={styles.input}
                  value={nomeEdit}
                  onChangeText={setNomeEdit}
                  placeholder="Nome"
                />
                <Text style={styles.label}>Localização</Text>
                <TextInput
                  style={styles.input}
                  value={localizacaoEdit}
                  onChangeText={setLocalizacaoEdit}
                  placeholder="Localização"
                />
                <Text style={styles.label}>Tipo</Text>
                <TextInput
                  style={styles.input}
                  value={tipoEdit}
                  onChangeText={setTipoEdit}
                  placeholder="Tipo"
                />
                
                {/* Campos do reservatório */}
                <Text style={styles.label}>Altura (cm)</Text>
                <TextInput
                  style={styles.input}
                  value={alturaEdit}
                  onChangeText={setAlturaEdit}
                  placeholder="Altura"
                  keyboardType="numeric"
                />
                <Text style={styles.label}>Largura (cm)</Text>
                <TextInput
                  style={styles.input}
                  value={larguraEdit}
                  onChangeText={setLarguraEdit}
                  placeholder="Largura"
                  keyboardType="numeric"
                />
                <Text style={styles.label}>Profundidade (cm)</Text>
                <TextInput
                  style={styles.input}
                  value={profundidadeEdit}
                  onChangeText={setProfundidadeEdit}
                  placeholder="Profundidade"
                  keyboardType="numeric"
                />
                <View style={styles.buttonsRow}>
                  <TouchableOpacity
                    style={[styles.button, { backgroundColor: "green", flex: 1, marginRight: 5 }]}
                    onPress={salvarEdicao}
                  >
                    <Text style={styles.buttonText}>Salvar</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, { backgroundColor: "gray", flex: 1, marginLeft: 5 }]}
                    onPress={() => setReservatorioEditando(null)}
                  >
                    <Text style={styles.buttonText}>Cancelar</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <>
                <Text style={styles.itemText} testID={`reservoir-name-${item.idreservatorio}`}>
                  {item.nome}
                </Text>
                <View style={styles.iconGroup}>
                  <Ionicons
                    name="eye-outline"
                    size={20}
                    style={styles.icon}
                    onPress={() => navigation.navigate("ReservatórioDetalhes", { id: item.idreservatorio })}
                    testID={`view-icon-${item.idreservatorio}`}
                  />
                  <Ionicons
                    name="create-outline"
                    size={20}
                    style={styles.icon}
                    onPress={() => iniciarEdicao(item)}
                    testID={`edit-icon-${item.idreservatorio}`}
                  />
                  <Ionicons
                    name="trash-outline"
                    size={20}
                    style={styles.icon}
                    onPress={() => {
                      setIdReservatorioRem(item.idreservatorio);
                      setModalVisible(true);
                    }}
                    testID={`delete-icon-${item.idreservatorio}`}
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
                <Text style={[styles.modalButtonText, { color: "#000" }]}>Cancelar</Text>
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
  iconGroup: {
    flexDirection: "row"
  },
  icon: {
    marginRight: 15,
    color: "#000"
  },
  editForm: {
    backgroundColor: "#f9f9f9",
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
    width: "100%",
  },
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
  buttonsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  button: {
    padding: 15,
    borderRadius: 6,
    alignItems: "center",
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
});
