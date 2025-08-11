import { useContext } from 'react';
import { ReservoirContext } from './ReservoirContext';
import Paho from 'paho-mqtt';
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Dimensions, ScrollView } from 'react-native';
import { VictoryChart, VictoryLine, VictoryTheme, VictoryAxis } from 'victory';
import Svg from 'react-native-svg';


const client = new Paho.Client(
  'broker.emqx.io',
  8083,
  'react_client_' + Math.random().toString(16).substr(2, 8)
);

const series = [{ name: 'Nível da Água', data: [] }];

export default function ReservoirDetailScreen() {
  const [nivel, setNivel] = useState(0);
  const [alturaCm, setAlturaCm] = useState(0);
  const [cont, setCont] = useState(0);
  const [altura, setAltura] = useState('');
  const [largura, setLargura] = useState('');
  const [profundidade, setProfundidade] = useState('');

  useEffect(() => {
    client.onConnectionLost = (response) => {
      console.error('Conexão perdida:', response.errorMessage);
    };

    client.onMessageArrived = (message) => {
      const topic = message.destinationName;
      const payload = parseFloat(message.payloadString);

      if (topic === 'caixa_dagua/nivel') {
        setNivel(payload); // mantém seu estado local
        setNivelPercentual(payload / 100); // <-- atualiza o contexto para outras telas
      } else if (topic === 'caixa_dagua/altura_cm') {
        setAlturaCm(payload);

        if (cont < 60) {
          series[0].data[cont] = payload;
        } else {
          series[0].data.shift();
          series[0].data.push(payload);
        }
        setCont((prev) => prev + 1);
      }
    };

    client.connect({
      onSuccess: () => {
        console.log('Conectado ao MQTT!');
        client.subscribe('caixa_dagua/nivel');
        client.subscribe('caixa_dagua/altura_cm');
      },
      onFailure: (err) => {
        console.error('Falha na conexão:', err);
      },
      useSSL: false,
    });

    return () => client.disconnect();
  }, [cont]);

  const enviarDimensoes = () => {
    const mensagem = `${altura} ${largura} ${profundidade}`;
    const mqttMessage = new Paho.Message(mensagem);
    mqttMessage.destinationName = 'caixa_dagua/dimensoes';
    client.send(mqttMessage);
    console.log('Dimensões enviadas:', mensagem);
  };

  const alturaMaxima = parseFloat(altura);
  const alturaValida = !isNaN(alturaMaxima) && alturaMaxima > 0;

  const arrayRange = (start, stop, step) =>
    Array.from({ length: Math.floor((stop - start) / step + 1) }, (_, i) => start + i * step);

  // --- ALTERAÇÃO INICIO ---
  // Captura largura e altura da tela
  const screenWidth = Dimensions.get('window').width;
  const screenHeight = Dimensions.get('window').height;

  // Margem horizontal
  const chartPadding = 40;
  const chartWidth = screenWidth - chartPadding;

  // Altura responsiva (30% da altura da tela)
  const chartHeight = screenHeight * 0.3;
  // --- ALTERAÇÃO FIM ---

  const { setNivelPercentual } = useContext(ReservoirContext);

  return (
    <ScrollView style={styles.container} testID="reservoir-detail-screen">
      <Text style={styles.header}>Detalhes do Reservatório</Text>

      <View style={styles.cardContainer}>
        <View style={styles.card} testID="nivel-card">
          <Text style={styles.cardLabel}>Nível (%)</Text>
          <Text style={styles.cardValue}>{nivel.toFixed(2)}%</Text>
        </View>

        <View style={styles.card} testID="altura-card">
          <Text style={styles.cardLabel}>Altura (cm)</Text>
          <Text style={styles.cardValue}>{alturaCm.toFixed(2)} cm</Text>
        </View>
      </View>

      <View style={styles.inputGroup}>
        <TextInput
          placeholder="Altura (cm)"
          keyboardType="numeric"
          value={altura}
          onChangeText={setAltura}
          style={styles.input}
          testID="altura-input"
        />
        <TextInput
          placeholder="Largura (cm)"
          keyboardType="numeric"
          value={largura}
          onChangeText={setLargura}
          style={styles.input}
          testID="largura-input"
        />
        <TextInput
          placeholder="Profundidade (cm)"
          keyboardType="numeric"
          value={profundidade}
          onChangeText={setProfundidade}
          style={styles.input}
          testID="profundidade-input"
        />
        <Button title="Enviar Dimensões" onPress={enviarDimensoes} testID="enviar-dimensoes-button" />
      </View>

      <Text style={styles.chartTitle}>Histórico de Altura da Água</Text>

      {/* --- ALTERAÇÃO INICIO --- */}
      {/* Removido <Svg> externo */}
      <View style={{ width: '100%', alignItems: 'center' }}>
        <VictoryChart
          standalone={true} // Victory vai criar o SVG internamente
          width={chartWidth}   // largura responsiva
          height={chartHeight} // Altura responsiva
          theme={VictoryTheme.clean}
          padding={{ left: 50, right: 20, top: 20, bottom: 50 }} // ajustes para ticks e labels
        >
          <VictoryAxis
            dependentAxis
            tickValues={alturaValida ? arrayRange(0, alturaMaxima, 1) : [0, 10, 20, 30, 40, 50]}
            tickFormat={(v) => `${v} cm`}
            style={{ tickLabels: { fontSize: 8 } }}
          />
          <VictoryAxis
            tickValues={arrayRange(0, 60, 10)}
            style={{ tickLabels: { fontSize: 8 } }}
          />
          <VictoryLine
            data={series[0].data.map((y, x) => ({ x, y }))}
            style={{ data: { stroke: '#0066cc' } }}
          />
        </VictoryChart>
      </View>
      {/* --- ALTERAÇÃO FIM --- */}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  cardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#e6f2ff',
    borderRadius: 10,
    padding: 16,
    width: '45%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 4,
  },
  cardLabel: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },
  cardValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  inputGroup: {
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    backgroundColor: '#fff',
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
});
