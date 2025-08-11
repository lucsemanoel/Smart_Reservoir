import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

export default function PerfilScreen({ onEditAvatar = () => {} }) {
  const usuario = {
    nome: "João Silva",
    email: "joao.silva@email.com",
    cpf: "000.000.000-00",
    celular: "(84) 99999-9999",
  };

  return (
    <View style={styles.container} testID="perfilScreen">
      {/* Foto do perfil com botão de editar */}
      <View style={styles.profileContainer} testID="profileContainer">
        <View style={styles.avatarWrapper}>
          <Image
            source={require("../assets/avatar.png")}
            style={styles.avatar}
            testID="avatarImage"
          />
          <TouchableOpacity 
            style={styles.editIcon}
            testID="editAvatarButton"
            onPress={onEditAvatar}
          >
            <Ionicons name="pencil" size={16} color="#fff" testID="pencilIcon" />
          </TouchableOpacity>
        </View>
        <Text style={styles.hello} testID="greetingText">
          Olá, {usuario.nome.split(" ")[0]}
        </Text>
      </View>

      {/* Cartão com dados */}
      <View style={styles.card} testID="dataCard">
        <View style={styles.cardHeader}>
          <MaterialIcons 
            name="edit" 
            size={20} 
            color="#000" 
            testID="editDataIcon" 
          />
          <Text style={styles.cardTitle} testID="editDataText">Editar dados</Text>
        </View>
        <View style={styles.line} testID="nameLine">
          <Text testID="nameText">
            <Text style={styles.label} testID="nameLabel">Nome:</Text> {usuario.nome}
          </Text>
        </View>
        <View style={styles.line} testID="emailLine">
          <Text testID="emailText">
            <Text style={styles.label} testID="emailLabel">Email:</Text> {usuario.email}
          </Text>
        </View>
        <View style={styles.line} testID="cpfLine">
          <Text testID="cpfText">
            <Text style={styles.label} testID="cpfLabel">CPF:</Text> {usuario.cpf}
          </Text>
        </View>
        <View style={styles.line} testID="phoneLine">
          <Text testID="phoneText">
            <Text style={styles.label} testID="phoneLabel">Celular:</Text> {usuario.celular}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eaf6fd",
    paddingHorizontal: 20,
    paddingTop: 30,
  },

  profileContainer: {
    alignItems: "center",
    marginBottom: 20,
  },

  avatarWrapper: {
    position: "relative",
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#cde3ef",
  },

  editIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#0196a6",
    borderRadius: 10,
    padding: 4,
  },

  hello: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 10,
    color: "#222",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  cardTitle: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: "bold",
  },

  line: {
    marginBottom: 10,
  },

  label: {
    fontWeight: "bold",
    color: "#444",
  },
});
