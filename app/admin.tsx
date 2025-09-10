// app/admin.tsx
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const STORAGE_KEY = "jhp_registration";

export default function Admin() {
  const [registration, setRegistration] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (raw) setRegistration(JSON.parse(raw));
    setLoading(false);
  };

  const approve = async () => {
    if (!registration) {
      return Alert.alert("No Registration", "No user has registered yet.");
    }
    const newReg = { ...registration, approved: true };
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newReg));
    setRegistration(newReg);
    Alert.alert("Approved", "Registration approved successfully!");
  };

  const reset = async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setRegistration(null);
    Alert.alert("Reset", "Registration has been cleared.");
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#f1641e" />
        <Text style={{ marginTop: 12, color: "#555" }}>Loading data...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Admin Panel</Text>
      <Text style={styles.subHeader}>Manage user registrations</Text>

      <View style={{ marginTop: 24 }}>
        {registration ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              {registration.firstName} {registration.lastName}
            </Text>
            <Text style={styles.cardText}>📧 {registration.email}</Text>
            <Text style={styles.cardText}>📱 {registration.phone}</Text>
            <Text style={styles.cardText}>🔒 PIN: {registration.pin}</Text>

            <View style={styles.statusContainer}>
              <Text
                style={[
                  styles.status,
                  registration.approved ? styles.statusApproved : styles.statusPending,
                ]}
              >
                {registration.approved ? "Approved ✅" : "Pending ⏳"}
              </Text>
            </View>

            <View style={styles.actions}>
              {!registration.approved && (
                <TouchableOpacity style={styles.approveBtn} onPress={approve}>
                  <Text style={styles.btnText}>Approve</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity style={styles.resetBtn} onPress={reset}>
                <Text style={styles.btnText}>Reset</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>No registration found</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f9f9f9",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  header: {
    fontSize: 26,
    fontWeight: "700",
    color: "#333",
    textAlign: "center",
  },
  subHeader: {
    fontSize: 14,
    textAlign: "center",
    color: "#777",
    marginTop: 6,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 8,
    color: "#333",
  },
  cardText: {
    fontSize: 16,
    color: "#555",
    marginBottom: 4,
  },
  statusContainer: {
    marginTop: 12,
    alignItems: "flex-start",
  },
  status: {
    fontSize: 14,
    fontWeight: "700",
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  statusApproved: {
    backgroundColor: "#d4f8d4",
    color: "#2e7d32",
  },
  statusPending: {
    backgroundColor: "#fff3cd",
    color: "#856404",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  approveBtn: {
    flex: 1,
    backgroundColor: "#28a745",
    paddingVertical: 12,
    borderRadius: 10,
    marginRight: 10,
    alignItems: "center",
  },
  resetBtn: {
    flex: 1,
    backgroundColor: "#cc3333",
    paddingVertical: 12,
    borderRadius: 10,
    marginLeft: 10,
    alignItems: "center",
  },
  btnText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  emptyCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  emptyText: {
    fontSize: 16,
    color: "#888",
  },
});
