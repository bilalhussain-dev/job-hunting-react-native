// app/home.tsx
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const STORAGE_KEY = "jhp_registration";

export default function Home() {
  const [registration, setRegistration] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        try {
          const reg = JSON.parse(raw);
          setRegistration(reg);
        } catch (e) {
          console.warn(e);
        }
      }
      setLoading(false);
    })();
  }, []);

  const logout = async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    router.push("/");
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#f1641e" />
        <Text style={{ marginTop: 12, color: "#555" }}>Loading your data...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Job Hunting Portal</Text>
      <Text style={styles.subHeader}>Welcome to your dashboard</Text>

      {registration ? (
        <View style={styles.card}>
          <Text style={styles.name}>
            👋 Hello, {registration.firstName} {registration.lastName}
          </Text>

          <View style={styles.infoContainer}>
            <Text style={styles.info}>📧 Email: {registration.email}</Text>
            <Text style={styles.info}>📱 Phone: {registration.phone}</Text>
            <Text style={styles.info}>🏙 City: {registration.city}</Text>
            <Text style={styles.info}>
              💼 Role:{" "}
              {registration.userType === "jobseeker" ? "Job Seeker" : "Employer"}
            </Text>
          </View>

          {registration.userType === "jobseeker" && registration.cv ? (
            <View style={styles.cvContainer}>
              <Text style={styles.cvText}>📄 CV Uploaded</Text>
              <Text style={styles.cvFileName}>
                {registration.cv.name || "Document.pdf"}
              </Text>
            </View>
          ) : null}

          <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
            <Text style={styles.btnText}>Logout</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyText}>No data available.</Text>
        </View>
      )}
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
    marginTop: 20,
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
    marginTop: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  name: {
    fontSize: 20,
    fontWeight: "700",
    color: "#333",
    marginBottom: 12,
  },
  infoContainer: {
    marginBottom: 16,
  },
  info: {
    fontSize: 16,
    color: "#555",
    marginBottom: 6,
  },
  cvContainer: {
    backgroundColor: "#f0f4ff",
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  cvText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#3b5998",
  },
  cvFileName: {
    fontSize: 14,
    color: "#555",
    marginTop: 4,
  },
  logoutBtn: {
    backgroundColor: "#f1641e",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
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
    marginTop: 30,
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
