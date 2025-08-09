import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import axios from 'axios';
import { useFocusEffect } from '@react-navigation/native';


const ListaMonitoramento = ({ navigation }) => {
  const [monitoramentos, setMonitoramentos] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalVisible, setModalVisible] = useState(false);
  const [idMonitoramentoRem, setIdMonitoramentoRem] = useState(null);

  const [monitoramentoEditando, setMonitoramentoEditando] = useState(null);
  const [periodoEdit, setPeriodoEdit] = useState('');
  const [unidadeEdit, setUnidadeEdit] = useState('');

  const carregarMonitoramentos = async () => {
    try {
      const response = await axios.post('http://localhost:3000/monitoramento/list');
      setMonitoramentos(response.data.res || []);
    } catch (error) {
      Alert.alert('Erro', 'Erro ao buscar monitoramentos: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      // Do something when the screen is focused
      carregarMonitoramentos();

      return () => {
        // Do something when the screen is unfocused
        // Useful for cleanup functions
      };
    }, [])
  );

  useEffect(() => {
    carregarMonitoramentos();
  }, []);

  const handleEditarMonitoramento = (monitoramento) => {
    if (monitoramentoEditando && monitoramentoEditando.idmonitoramento === monitoramento.idmonitoramento) {
      setMonitoramentoEditando(null);
    } else {
      setMonitoramentoEditando(monitoramento);
      setPeriodoEdit(monitoramento.periodo || '');
      setUnidadeEdit(monitoramento.unidade || '');
    }
  };

  const salvarEdicao = async () => {
    if (!periodoEdit || !unidadeEdit) {
      Alert.alert('Erro', 'Preencha todos os campos para editar.');
      return;
    }
    try {
      const response = await axios.post('http://localhost:3000/monitoramento/update', {
        idmonitoramento: monitoramentoEditando.idmonitoramento,
        periodo: periodoEdit,
        unidade: unidadeEdit,
      });
      if (response.data.num_erro === 0) {
        setMonitoramentos(monitoramentos.map(m =>
          m.idmonitoramento === monitoramentoEditando.idmonitoramento
            ? { ...m, periodo: periodoEdit, unidade: unidadeEdit }
            : m
        ));
        setMonitoramentoEditando(null);
        Alert.alert('Sucesso', response.data.msg);
      } else {
        Alert.alert('Erro', response.data.msg_erro || 'Erro ao atualizar monitoramento.');
      }
    } catch (error) {
      Alert.alert('Erro', 'Erro ao editar monitoramento: ' + error.message);
    }
  };

  const rem = async (idmonitoramento) => {
    try {
      const res = await axios.post('http://localhost:3000/monitoramento/rem', { idmonitoramento });
      if (res.data.num_erro === 0) {
        Alert.alert('Sucesso', res.data.msg);
        carregarMonitoramentos();
      } else {
        Alert.alert('Erro', res.data.msg_erro || 'Erro ao remover monitoramento.');
      }
    } catch (error) {
      Alert.alert('Erro', 'Erro ao remover monitoramento: ' + error.message);
    } finally {
      setModalVisible(false);
      setIdMonitoramentoRem(null);
    }
  };

  const confirmarExclusao = () => {
    if (idMonitoramentoRem !== null) {
      rem(idMonitoramentoRem);
    }
  };

  if (loading) {
    return <ActivityIndicator size="large" testID="loadingIndicator"/>;
  }

  return (
    <View style={styles.container} testID="listaMonitoramentoContainer">
      <TouchableOpacity
        style={styles.cadastroButton}
        onPress={() => navigation.navigate('MonitoramentoCriar')}
        testID="novoMonitoramentoButton"
      >
        <Text style={styles.cadastroButtonText}>Cadastrar Novo Monitoramento</Text>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
        testID="modalExclusao"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent} testID="modalContent">
            <Text style={{ fontSize: 20 }}>Você quer realmente excluir o registro?</Text>
            <TouchableOpacity onPress={confirmarExclusao} testID="confirmarExclusaoButton">
              <Text style={styles.button}>OK</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setModalVisible(false)} testID="cancelarExclusaoButton">
              <Text style={styles.button}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <FlatList
        data={monitoramentos}
        keyExtractor={item => item.idmonitoramento.toString()}
        testID="monitoramentosFlatList"
        renderItem={({ item }) => (
          <View style={styles.item} testID={`monitoramentoItem-${item.idmonitoramento}`}>
            <Text style={styles.name}>Período: {item.periodo}</Text>
            <Text style={styles.email}>Unidade: {item.unidade}</Text>

            <TouchableOpacity
              style={styles.editButton}
              onPress={() => handleEditarMonitoramento(item)}
              testID={`editarButton-${item.idmonitoramento}`}
            >
              <Text style={styles.editButtonText}>Editar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => {
                setModalVisible(true);
                setIdMonitoramentoRem(item.idmonitoramento);
              }}
              testID={`removerButton-${item.idmonitoramento}`}
            >
              <Text style={styles.deleteButtonText}>Remover</Text>
            </TouchableOpacity>

            {monitoramentoEditando?.idmonitoramento === item.idmonitoramento && (
              <View style={styles.editForm} testID="editForm">
                <Text style={{ fontWeight: 'bold', marginBottom: 8 }}>Editar Monitoramento</Text>
                <TextInput
                  style={styles.input}
                  value={periodoEdit}
                  onChangeText={setPeriodoEdit}
                  placeholder="Período"
                  testID="periodoEditInput"
                />
                <TextInput
                  style={styles.input}
                  value={unidadeEdit}
                  onChangeText={setUnidadeEdit}
                  placeholder="Unidade"
                  testID="unidadeEditInput"
                />
                <TouchableOpacity
                  style={styles.saveButton}
                  onPress={salvarEdicao}
                  testID="salvarEdicaoButton"
                >
                  <Text style={styles.saveButtonText}>Salvar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setMonitoramentoEditando(null)}
                  testID="cancelarEdicaoButton"
                >
                  <Text style={{ color: 'red', marginTop: 8 }}>Cancelar</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  modalContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  modalContent: {
    padding: 30,
    backgroundColor: 'white',
    alignItems: 'center',
    borderRadius: 8,
  },
  button: {
    color: '#1a73e8',
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 12,
  },
  item: { marginBottom: 12, padding: 12, backgroundColor: '#f0f0f0', borderRadius: 8 },
  name: { fontWeight: 'bold', fontSize: 16 },
  email: { color: '#555' },
  editButton: {
    marginTop: 8,
    backgroundColor: '#1a73e8',
    padding: 8,
    borderRadius: 5,
    alignSelf: 'flex-start',
  },
  editButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  deleteButton: {
    marginTop: 8,
    backgroundColor: '#e53935',
    padding: 8,
    borderRadius: 5,
    alignSelf: 'flex-start',
  },
  deleteButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  editForm: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginTop: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 8,
    marginBottom: 8,
  },
  saveButton: {
    backgroundColor: 'green',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  cadastroButton: {
    backgroundColor: '#1a73e8',
    padding: 12,
    borderRadius: 6,
    marginBottom: 20,
    alignItems: 'center',
  },
  cadastroButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default ListaMonitoramento;
