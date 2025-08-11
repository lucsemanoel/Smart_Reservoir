import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ReservoirListScreen({ navigation }) {
  const [search, setSearch] = useState("");
  const reservoirs = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    name: `Reservatório 00${i + 1}`,
  }));

  return (
    <View style={styles.container} testID="reservoir-list-screen">
      <View style={styles.searchContainer}>
        <Ionicons
          name="search-outline"
          size={20}
          color="#888"
          style={styles.searchIcon}
          testID="search-icon"
        />
        <TextInput
          placeholder="Buscar..."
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

      <FlatList
        data={reservoirs.filter((r) =>
          r.name.toLowerCase().includes(search.toLowerCase())
        )}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.listItem} testID={`reservoir-item-${item.id}`}>
            <Text style={styles.itemText} testID={`reservoir-name-${item.id}`}>{item.name}</Text>
            <View style={styles.iconGroup}>
              <Ionicons
                name="eye-outline"
                size={20}
                style={styles.icon}
                onPress={() =>
                  navigation.navigate("ReservatórioDetalhes", { id: item.id })
                }
                testID={`view-icon-${item.id}`}
              />
              <Ionicons name="create-outline" size={20} style={styles.icon} testID={`edit-icon-${item.id}`} />
              <Ionicons name="trash-outline" size={20} style={styles.icon} testID={`delete-icon-${item.id}`} />
            </View>
          </View>
        )}
        testID="reservoirs-list"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#E6F4F9",
  },

  searchContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },

  searchIcon: {
    alignSelf: "center",
    marginRight: 8,
  },

  searchInput: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 6,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    marginRight: 10,
    padding: 8,
    shadowColor: "#000",
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

  createButton: {
    backgroundColor: "#1AA3B5",
    paddingHorizontal: 12,
    justifyContent: "center",
    borderRadius: 6,
    shadowColor: "#000",
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

  createButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  listItem: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 6,
    marginBottom: 8,
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

  itemText: {
    fontSize: 14,
    fontWeight: "600",
  },

  iconGroup: {
    flexDirection: "row",
  },

  icon: {
    marginLeft: 15,
    color: "#000",
  },
});
