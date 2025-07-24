import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Linking,
  TouchableOpacity,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

export default function SupportScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Suporte</Text>
        <Text style={styles.text}>
          Nosso suporte técnico está pronto para ajudá-lo a instalar e
          configurar seu sistema Smart Reservoir. Se tiver dúvidas ou precisar
          de assistência, entre em contato conosco!
        </Text>
      </View>

      <View style={styles.contactCard}>
        <Text style={styles.contactTitle}>Contato com o suporte</Text>

        <TouchableOpacity
          style={styles.row}
          onPress={() => Linking.openURL("https://www.google.com/")}
        >
          <Icon name="logo-whatsapp" size={20}/>
          <Text>
            {" "}
            <Text style={{ fontWeight: "bold" }}>WhatsApp:</Text>
            <Text style={styles.link}> Fale conosco clicando </Text>
            <Text style={{ color: "green" }}> aqui!</Text>
          </Text>
        </TouchableOpacity>

        <View style={styles.row}>
          <Icon name="call-outline" size={20} />
          <Text>
            {" "}
            <Text style={{ fontWeight: "bold" }}>Telefone:</Text> (88)
            99999-9999
          </Text>
        </View>

        <View style={styles.row}>
          <Icon name="time-outline" size={20} />
          <Text>
            {" "}
            <Text style={{ fontWeight: "bold" }}>
              Horário de funcionamento:
            </Text>{" "}
            08h às 18h
          </Text>
        </View>

        <View style={styles.row}>
          <Icon name="mail-outline" size={20} />
          <Text>
            {" "}
            <Text style={{ fontWeight: "bold" }}>Email:</Text>{" "}
            suporte@smartreservoir.com
          </Text>
        </View>
      </View>

      <View style={styles.cardDescription}>
        <Text style={styles.text}>
          Estamos à disposição para garantir que seu sistema funcione
          perfeitamente! Deixe aqui seu{" "}
          <Text
            style={styles.linkFeedback}
            onPress={() => Linking.openURL("https://www.google.com/")}
          >
            Feedback.
          </Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eaf6fd",
    padding: 15,
  },

  card: {
    backgroundColor: "white",
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    color: "#0196a6",
    marginBottom: 10,
  },

  text: {
    fontSize: 14,
    textAlign: "center",
  },

  contactCard: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    marginBottom: 15,
  },

  contactTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
    color: "#0196a6",
    shadowColor: "#000",
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
  },

  linkWhatsapp: {
    color: "green",
  },

  linkFeedback: {
    fontWeight: "bold",
    color: "#0196a6",
  },

  cardDescription: {
    backgroundColor: "white",
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
});
