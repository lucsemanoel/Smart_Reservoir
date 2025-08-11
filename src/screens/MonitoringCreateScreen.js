import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import axios from 'axios';

const CadastroMonitoramento = ({ navigation }) => {
  const [reservatorio, setReservatorio] = useState('');
  const [periodo, setPeriodo] = useState('');
  const [unidade, setUnidade] = useState('Minutos');

  const handleCadastro = async () => {
    if (!reservatorio || !periodo || !unidade) {
      Alert.alert('Erro', 'Preencha todos os campos!');
      return;
    }

    try {
      const response = await axios.post('http://localhost:3000/monitoramento/signup', {
        idreservatorio: reservatorio,
        periodo: periodo,
        unidade: unidade,
      });

      if (response.data.num_erro === 0) {
        Alert.alert('Sucesso', response.data.msg);
        navigation.goBack();
      } else {
        Alert.alert('Erro', response.data.msg_erro || 'Erro ao cadastrar monitoramento');
      }
    } catch (error) {
      Alert.alert('Erro', 'Erro ao cadastrar monitoramento: ' + error.message);
    }
  };

  return (
    <View style={styles.container} testID="container">
      <Text style={styles.titulo}>SMART RESERVOIR</Text>
      <Text style={styles.subtitulo}>Cadastrar Monitoramento</Text>

      {/* Reservatório */}
      <Text style={styles.label}>Reservatório:</Text>
      <TextInput
        style={styles.input}
        placeholder="Reservatório"
        value={reservatorio}
        onChangeText={setReservatorio}
        testID="reservatorioInput"
      />

      {/* Período */}
      <Text style={styles.label}>Selecione o Período:</Text>
      <TextInput
        style={styles.input}
        placeholder="Período"
        value={periodo}
        onChangeText={setPeriodo}
        keyboardType="numeric"
        testID="periodoInput"
      />

      {/* Unidade */}
      <Text style={styles.label}>Escolha a Unidade:</Text>
      <View style={styles.pickerContainer} testID="pickerContainer">
        <Picker
          selectedValue={unidade}
          onValueChange={(itemValue) => setUnidade(itemValue)}
          testID="unidadePicker"
        >
          <Picker.Item label="Dias" value="Dias" testID="diasItem" />
          <Picker.Item label="Horas" value="Horas" testID="horasItem" />
          <Picker.Item label="Minutos" value="Minutos" testID="minutosItem" />
          <Picker.Item label="Segundos" value="Segundos" testID="segundosItem" />
        </Picker>
      </View>

      <TouchableOpacity 
        style={styles.botao} 
        onPress={handleCadastro}
        testID="cadastrarButton"
      >
        <Text style={styles.textoBotao}>Cadastrar</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20, justifyContent: 'center' },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#1a73e8',
  },
  subtitulo: {
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  label: {
    fontSize: 16,
    color: '#333',
    marginBottom: 5,
    marginTop: 10,
    fontWeight: '500',
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 10,
    fontSize: 16,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 15,
    overflow: 'hidden',
  },
  botao: {
    backgroundColor: '#1a73e8',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 15,
  },
  textoBotao: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CadastroMonitoramento;