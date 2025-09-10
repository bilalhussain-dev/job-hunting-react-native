// app/index.tsx
import { useRouter } from "expo-router";
import 'react-native-reanimated';


import React from "react";
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function Landing() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Logo */}
      <View style={styles.logoContainer}>
        <Text style={styles.logoText}>JHP</Text>
      </View>

      {/* Title and Subtitle */}
      <Text style={styles.title}>Job Hunting Portal</Text>
      <Text style={styles.subtitle}>Find your dream job or the right talent.</Text>

      {/* Action Buttons */}
      <View style={styles.buttonWrapper}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push("/register")}
        >
          <Text style={styles.primaryButtonText}>Register</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.push("/pin")}
        >
          <Text style={styles.secondaryButtonText}>Enter PIN</Text>
        </TouchableOpacity>
      </View>

      {/* Tip Section */}
      <View style={styles.tipBox}>
        <Text style={styles.tipText}>
           Open <Text style={{ fontWeight: "700" }} onPress={() => router.push("/admin")}>/admin</Text> to simulate admin approval.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },

  // Logo
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#f1641e",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 5,
  },
  logoText: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "700",
  },

  // Title and subtitle
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#333",
    textAlign: "center",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 30,
  },

  // Buttons
  buttonWrapper: {
    width: "100%",
    maxWidth: 300,
    gap: 14,
  },
  primaryButton: {
    backgroundColor: "#f1641e",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  secondaryButton: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#f1641e",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#f1641e",
    fontSize: 16,
    fontWeight: "600",
  },

  // Tip box
  tipBox: {
    marginTop: 40,
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    width: "90%",
    maxWidth: 320,
    borderWidth: 1,
    borderColor: "#eee",
  },
  tipText: {
    fontSize: 13,
    color: "#555",
    textAlign: "center",
  },
});