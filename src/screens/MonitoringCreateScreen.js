import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import axios from "axios";

const CadastroMonitoramento = ({ navigation }) => {
  const [reservatorio, setReservatorio] = useState("");
  const [periodo, setPeriodo] = useState("");
  const [unidade, setUnidade] = useState("Minutos");

  const handleCadastro = async () => {
    if (!reservatorio || !periodo || !unidade) {
      Alert.alert("Erro", "Preencha todos os campos!");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:3000/monitoramento/signup",
        {
          idreservatorio: reservatorio,
          periodo: periodo,
          unidade: unidade,
        }
      );

      if (response.data.num_erro === 0) {
        Alert.alert("Sucesso", response.data.msg);
        navigation.goBack();
      } else {
        Alert.alert(
          "Erro",
          response.data.msg_erro || "Erro ao cadastrar monitoramento"
        );
      }
    } catch (error) {
      Alert.alert("Erro", "Erro ao cadastrar monitoramento: " + error.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} testID="container">
      <View style={styles.card} testID="formCard">
        <Text style={styles.label}>Reservatório</Text>
        <TextInput
          style={styles.input}
          placeholder="Reservatório"
          value={reservatorio}
          onChangeText={setReservatorio}
          testID="reservatorioInput"
        />

        <Text style={styles.label}>Período</Text>
        <TextInput
          style={styles.input}
          placeholder="Período"
          value={periodo}
          onChangeText={setPeriodo}
          keyboardType="numeric"
          testID="periodoInput"
        />

        <Text style={styles.label}>Unidade</Text>
        <View style={styles.pickerContainer} testID="pickerContainer">
          <Picker
            selectedValue={unidade}
            onValueChange={(itemValue) => setUnidade(itemValue)}
            testID="unidadePicker"
            style={{ height: 50 }}
          >
            <Picker.Item label="Dias" value="Dias" testID="diasItem" />
            <Picker.Item label="Horas" value="Horas" testID="horasItem" />
            <Picker.Item label="Minutos" value="Minutos" testID="minutosItem" />
            <Picker.Item label="Segundos" value="Segundos" testID="segundosItem" />
          </Picker>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={handleCadastro}
          testID="cadastrarButton"
        >
          <Text style={styles.buttonText}>Cadastrar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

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
  pickerContainer: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    marginBottom: 15,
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

export default CadastroMonitoramento;
