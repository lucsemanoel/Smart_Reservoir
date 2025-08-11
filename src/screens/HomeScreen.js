import { useContext } from "react";
import { ReservoirContext } from "./ReservoirContext";
import React, { useState } from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { ProgressCircle } from "react-native-svg-charts";
import { BarChart, Grid, XAxis } from "react-native-svg-charts";
import logo from "../assets/logo.png";
import { ScrollView } from "react-native-web";

export default function HomeScreen() {
  const [selectedReservoir, setSelectedReservoir] = useState("Reservatório 001");
  const consumoData = [100, 75, 95, 25];
  const meses = ["Abr", "Mai", "Jun", "Jul"];
  // const [nivelPercentual, setNivelPercentual] = useState(0.5); // 0.5 = 50%
  const { nivelPercentual } = useContext(ReservoirContext);


  return (
    <ScrollView style={styles.container} testID="home-screen">
      <Image
        source={logo}
        style={styles.logo}
        resizeMode="contain"
        testID="logo"
      />

      {/* Dropdown */}
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={selectedReservoir}
          style={styles.picker}
          onValueChange={(itemValue) => setSelectedReservoir(itemValue)}
          testID="reservoir-picker"
        >
          <Picker.Item
            label="Reservatório 001"
            value="Reservatório 001"
            testID="picker-item-Reservatório 001"
          />
          <Picker.Item
            label="Reservatório 002"
            value="Reservatório 002"
            testID="picker-item-Reservatório 002"
          />
          <Picker.Item
            label="Reservatório 003"
            value="Reservatório 003"
            testID="picker-item-Reservatório 003"
          />
        </Picker>
      </View>

      {/* Card - Nível de Água */}
      <View style={styles.card}>
        <View style={styles.progressWrapper}>
          <ProgressCircle
            style={styles.progress}
            progress={nivelPercentual} // <-- valor dinâmico
            progressColor="rgb(134, 65, 244)"
            backgroundColor="#ECECEC"
            strokeWidth={15}
            testID="progress-circle"
          />
          <View style={styles.progressText}>
            <Text style={styles.levelLabel}>Nível de água</Text>
            {/* cálculo baseado no nivelPercentual */}
            <Text style={styles.levelValue}>
              {(nivelPercentual * 100).toFixed(0)} %
            </Text>
            <Text style={styles.levelDate}>Jul de 2025</Text>
          </View>
        </View>
      </View>

      {/* Card - Consumo */}
      <View style={styles.card}>
        <Text style={styles.chartTitle}>Consumo de Reservatório</Text>
        <BarChart
          style={{ height: 200 }}
          data={consumoData}
          svg={{ fill: "#0196a6" }}
          contentInset={{ top: 10, bottom: 10 }}
          spacingInner={0.3}
          testID="consumption-chart"
        >
          <Grid testID="chart-grid" />
        </BarChart>
        <XAxis
          style={{ marginTop: 10 }}
          data={consumoData}
          formatLabel={(value, index) => meses[index]}
          contentInset={{ left: 20, right: 20 }}
          svg={{ fontSize: 12, fill: "#0196a6" }}
          testID="chart-x-axis"
        />
        <Text style={styles.yAxisLabel}>Litros consumidos</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F0F8FF",
  },

  logo: {
    width: 250,
    height: 150,
    alignSelf: "center",
    marginBottom: 20,
  },

  pickerContainer: {
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 20,
    paddingHorizontal: 10,
    shadowColor: "#000",
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

  picker: {
    height: 50,
    width: "100%",
    border: "none",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

  progressWrapper: {
    alignItems: "center",
    justifyContent: "center",
  },

  progress: {
    height: 200,
    width: 200,
  },

  progressText: {
    position: "absolute",
    alignItems: "center",
  },

  levelLabel: {
    fontSize: 14,
    color: "#555",
  },

  levelValue: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000",
  },

  levelDate: {
    fontSize: 14,
    color: "#555",
    marginTop: 5,
  },

  chartTitle: {
    fontSize: 16,
    color: "#0196a6",
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },

  yAxisLabel: {
    color: "#0196a6",
    fontSize: 12,
    alignSelf: "center",
    marginTop: 5,
  },
});
