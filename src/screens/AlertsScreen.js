import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

const alerts = [
  { id: "1", status: "Não lido", nivel: "Reservatório 001 em 15% !", data: "04/07/2025 - 22:04" },
  { id: "2", status: "Lido", nivel: "Reservatório 001 em 50% !", data: "23/06/2025 - 10:35" },
  { id: "3", status: "Lido", nivel: "Reservatório 001 em 50% !", data: "23/06/2025 - 10:35" },
  { id: "4", status: "Lido", nivel: "Reservatório 001 em 50% !", data: "23/06/2025 - 10:35" },
  { id: "5", status: "Lido", nivel: "Reservatório 001 em 50% !", data: "23/06/2025 - 10:35" },
  { id: "6", status: "Lido", nivel: "Reservatório 001 em 50% !", data: "23/06/2025 - 10:35" },
  { id: "7", status: "Lido", nivel: "Reservatório 001 em 50% !", data: "23/06/2025 - 10:35" },
  { id: "8", status: "Lido", nivel: "Reservatório 001 em 50% !", data: "23/06/2025 - 10:35" },
];

export default function AlertsScreen() {
  const renderItem = ({ item }) => {
    const isRead = item.status === "Lido";

    return (
      <View style={styles.card} testID={`alert-card-${item.id}`}>
        <Text style={styles.title}>Mudança de nível</Text>
        <Text style={styles.description} testID={`alert-message-${item.id}`}>
          {item.nivel}
        </Text>
        <View style={styles.statusRow}>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: isRead ? "#4CAF50" : "#E0E0E0" },
            ]}
            testID={`status-container-${item.id}`}
          >
            <View style={styles.statusContent}>
              <Text
                style={styles.statusText}
                testID={`status-text-${item.id}`}
              >
                {item.status}
              </Text>
              <Icon
                testID={`alert-icon-${item.id}`}
                name={isRead ? "checkmark-circle-outline" : "alert-circle-outline"}
                size={16}
                color={isRead ? "#fff" : "#555"}
              />
            </View>
          </View>
          <Text style={styles.date} testID={`alert-date-${item.id}`}>
            {item.data}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container} testID="alerts-screen">
      <FlatList
        data={alerts}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        testID="alerts-list"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E6F0FA",
    padding: 10,
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    marginBottom: 15,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },

  title: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 5,
  },

  description: {
    fontSize: 14,
    color: "#333",
  },

  statusRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },

  statusBadge: {
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },

  statusContent: {
    flexDirection: "row",
    alignItems: "center",
  },

  statusText: {
    color: "#fff",
    fontWeight: "bold",
    marginRight: 5,
  },

  date: {
    color: "#666",
    fontSize: 12,
  },
});