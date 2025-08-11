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
    <View style={styles.container} testID="support-screen">
      <View style={styles.card} testID="info-card">
        <Text style={styles.title} testID="support-title">Suporte</Text>
        <Text style={styles.text} testID="support-description">
          Nosso suporte técnico está pronto para ajudá-lo a instalar e
          configurar seu sistema Smart Reservoir. Se tiver dúvidas ou precisar
          de assistência, entre em contato conosco!
        </Text>
      </View>

      <View style={styles.contactCard} testID="contact-card">
        <Text style={styles.contactTitle} testID="contact-title">Contato com o suporte</Text>

        <TouchableOpacity
          style={styles.row}
          onPress={() => Linking.openURL("https://www.google.com/")}
          testID="whatsapp-button"
        >
          <Icon name="logo-whatsapp" size={20} testID="whatsapp-icon" />
          <Text testID="whatsapp-text">
            {" "}
            <Text style={{ fontWeight: "bold" }}>WhatsApp:</Text>
            <Text style={styles.link}> Fale conosco clicando </Text>
            <Text style={{ color: "green" }}> aqui!</Text>
          </Text>
        </TouchableOpacity>

        <View style={styles.row} testID="phone-row">
          <Icon name="call-outline" size={20} testID="phone-icon" />
          <Text testID="phone-text">
            {" "}
            <Text style={{ fontWeight: "bold" }}>Telefone:</Text> (88)
            99999-9999
          </Text>
        </View>

        <View style={styles.row} testID="hours-row">
          <Icon name="time-outline" size={20} testID="hours-icon" />
          <Text testID="hours-text">
            {" "}
            <Text style={{ fontWeight: "bold" }}>
              Horário de funcionamento:
            </Text>{" "}
            08h às 18h
          </Text>
        </View>

        <View style={styles.row} testID="email-row">
          <Icon name="mail-outline" size={20} testID="email-icon" />
          <Text testID="email-text">
            {" "}
            <Text style={{ fontWeight: "bold" }}>Email:</Text>{" "}
            suporte@smartreservoir.com
          </Text>
        </View>
      </View>

      <View style={styles.cardDescription} testID="feedback-card">
        <Text style={styles.text} testID="feedback-text">
          Estamos à disposição para garantir que seu sistema funcione
          perfeitamente! Deixe aqui seu{" "}
          <Text
            style={styles.linkFeedback}
            onPress={() => Linking.openURL("https://www.google.com/")}
            testID="feedback-link"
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
