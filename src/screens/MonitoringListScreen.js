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

export default function ListaMonitoramento({ navigation }) {
  const [monitoramentos, setMonitoramentos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Estados para edição inline
  const [monitoramentoEditando, setMonitoramentoEditando] = useState(null);
  const [periodoEdit, setPeriodoEdit] = useState("");
  const [unidadeEdit, setUnidadeEdit] = useState("");

  const [modalVisible, setModalVisible] = useState(false);
  const [idMonitoramentoRem, setIdMonitoramentoRem] = useState(null);

  // Carregar monitoramentos do backend
  const carregarMonitoramentos = async () => {
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:3000/monitoramento/list");
      setMonitoramentos(response.data.res || []);
    } catch (e) {
      Alert.alert("Erro", "Erro ao buscar monitoramentos: " + e.message);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      carregarMonitoramentos();
    }, [])
  );

  // Iniciar edição inline
  const iniciarEdicao = (monitoramento) => {
    if (
      monitoramentoEditando &&
      monitoramentoEditando.idmonitoramento === monitoramento.idmonitoramento
    ) {
      setMonitoramentoEditando(null); // cancela edição se clicar no mesmo de novo
    } else {
      setMonitoramentoEditando(monitoramento);
      setPeriodoEdit(monitoramento.periodo);
      setUnidadeEdit(monitoramento.unidade);
    }
  };

  // Salvar edição no backend
  const salvarEdicao = async () => {
    if (!periodoEdit || !unidadeEdit) {
      Alert.alert("Erro", "Preencha todos os campos.");
      return;
    }
    try {
      const res = await axios.post("http://localhost:3000/monitoramento/update", {
        idmonitoramento: monitoramentoEditando.idmonitoramento,
        periodo: periodoEdit,
        unidade: unidadeEdit,
      });

      if (res.data.num_erro === 0) {
        setMonitoramentos((old) =>
          old.map((m) =>
            m.idmonitoramento === monitoramentoEditando.idmonitoramento
              ? { ...m, periodo: periodoEdit, unidade: unidadeEdit }
              : m
          )
        );
        setMonitoramentoEditando(null);
        Alert.alert("Sucesso", res.data.msg);
      } else {
        Alert.alert("Erro", res.data.msg_erro || "Erro ao atualizar monitoramento.");
      }
    } catch (e) {
      Alert.alert("Erro", "Erro ao atualizar monitoramento: " + e.message);
    }
  };

  // Remover monitoramento
  const rem = async (idmonitoramento) => {
    try {
      const res = await axios.post("http://localhost:3000/monitoramento/rem", { idmonitoramento });
      if (res.data.num_erro === 0) {
        Alert.alert("Sucesso", res.data.msg);
        carregarMonitoramentos();
      } else {
        Alert.alert("Erro", res.data.msg_erro || "Erro ao remover monitoramento.");
      }
    } catch (e) {
      Alert.alert("Erro", "Erro ao remover monitoramento: " + e.message);
    } finally {
      setModalVisible(false);
      setIdMonitoramentoRem(null);
    }
  };

  const confirmarRemocao = () => {
    if (idMonitoramentoRem !== null) {
      rem(idMonitoramentoRem);
    }
  };

  if (loading) {
    return <ActivityIndicator size="large" style={{ marginTop: 20 }} testID="loadingIndicator" />;
  }

  return (
    <View style={styles.container} testID="listaMonitoramentoContainer">
      {/* Barra de busca e botão criar */}
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Buscar monitoramento..."
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
          testID="searchInput"
        />
        <TouchableOpacity
          style={styles.createButton}
          onPress={() => navigation.navigate("MonitoramentoCriar")}
          testID="novoMonitoramentoButton"
        >
          <Text style={styles.createButtonText}>Criar novo</Text>
        </TouchableOpacity>
      </View>

      {/* Lista de monitoramentos */}
      <FlatList
        testID="monitoramentosFlatList"
        data={monitoramentos.filter((m) =>
          m.periodo.toLowerCase().includes(search.toLowerCase())
        )}
        keyExtractor={(item) => item.idmonitoramento.toString()}
        renderItem={({ item }) => (
          <View style={styles.listItem} testID={`monitoramentoItem-${item.idmonitoramento}`}>
            {/* Se estiver editando esse monitoramento, mostrar formulário */}
            {monitoramentoEditando?.idmonitoramento === item.idmonitoramento ? (
              <View style={styles.editForm} testID="editForm">
                <Text style={styles.label}>Período</Text>
                <TextInput
                  style={styles.input}
                  value={periodoEdit}
                  onChangeText={setPeriodoEdit}
                  placeholder="Período"
                  testID="periodoEditInput"
                />

                <Text style={styles.label}>Unidade</Text>
                <TextInput
                  style={styles.input}
                  value={unidadeEdit}
                  onChangeText={setUnidadeEdit}
                  placeholder="Unidade"
                  testID="unidadeEditInput"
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
                    onPress={() => setMonitoramentoEditando(null)}
                  >
                    <Text style={styles.buttonText}>Cancelar</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <>
                <Text style={styles.itemText}>{item.idmonitoramento}</Text>
                <Text style={styles.itemText}>{item.periodo}</Text>
                <Text style={styles.itemText}>{item.unidade}</Text>
                <View style={styles.iconGroup}>
                  <Ionicons
                    name="eye-outline"
                    size={20}
                    style={styles.icon}
                    onPress={() =>
                      navigation.navigate("MonitoramentoDetalhes", { id: item.idmonitoramento })
                    }
                    testID={`viewIcon-${item.idmonitoramento}`}
                  />
                  <Ionicons
                    name="create-outline"
                    size={20}
                    style={styles.icon}
                    onPress={() => iniciarEdicao(item)}
                    testID={`editarButton-${item.idmonitoramento}`}
                  />
                  <Ionicons
                    name="trash-outline"
                    size={20}
                    style={styles.icon}
                    onPress={() => {
                      setIdMonitoramentoRem(item.idmonitoramento);
                      setModalVisible(true);
                    }}
                    testID={`removerButton-${item.idmonitoramento}`}
                  />
                </View>
              </>
            )}
          </View>
        )}
      />

      {/* Modal confirmação exclusão */}
      <Modal animationType="fade" transparent visible={modalVisible}>
        <View style={styles.modalContainer} testID="modalExclusao">
          <View style={styles.modalContent}>
            <Text style={{ fontSize: 18, textAlign: "center" }}>
              Você quer realmente excluir o registro?
            </Text>
            <View style={{ flexDirection: "row", marginTop: 20 }}>
              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: "#e53935" }]}
                onPress={confirmarRemocao}
                testID="confirmarExclusaoButton"
              >
                <Text style={styles.modalButtonText}>Excluir</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: "#ccc" }]}
                onPress={() => setModalVisible(false)}
                testID="cancelarExclusaoButton"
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
  iconGroup: { flexDirection: "row" },
  icon: { marginLeft: 15, color: "#000" },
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
