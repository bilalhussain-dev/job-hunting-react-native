// app/register.tsx
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as DocumentPicker from "expo-document-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

type Role = "jobSeeker" | "employer";

interface Registration {
  firstName: string;
  lastName: string;
  mobile: string;
  email: string;
  pin: string; // 4-digit
  address: string;
  city: string;
  role: Role;
  cvUri?: string | null;
  approved: boolean;
}

const STORAGE_KEY = "jhp_registration";

export default function Register() {
  const router = useRouter();
  const [form, setForm] = useState<Registration>({
    firstName: "",
    lastName: "",
    mobile: "",
    email: "",
    pin: "",
    address: "",
    city: "",
    role: "jobSeeker",
    cvUri: null,
    approved: false,
  });

  const pickCV = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        copyToCacheDirectory: true,
        type: "*/*",
      });
      if (result.type === "success") {
        setForm((s) => ({ ...s, cvUri: result.uri }));
      }
    } catch (e) {
      console.warn("pick error", e);
    }
  };

  const validateAndSave = async () => {
    // Basic validations
    if (!form.firstName.trim() || !form.lastName.trim()) {
      return Alert.alert("Validation", "Please enter your full name.");
    }
    if (!form.mobile.trim()) {
      return Alert.alert("Validation", "Please enter your mobile number.");
    }
    if (!form.email.trim() || !form.email.includes("@")) {
      return Alert.alert("Validation", "Please enter a valid email address.");
    }
    if (!/^\d{4}$/.test(form.pin)) {
      return Alert.alert("Validation", "PIN must be 4 digits.");
    }
    if (form.role === "jobSeeker" && !form.cvUri) {
      return Alert.alert("Validation", "Please upload your CV (Job Seekers only).");
    }

    const toStore: Registration = { ...form, approved: false };

    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
      Alert.alert(
        "Registration Successful",
        "Your registration has been submitted. Wait for admin approval."
      );
      router.push("/pin");
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Failed to save registration. Please try again.");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Create an Account</Text>
      <Text style={styles.subHeader}>
        Fill in the details below to register and start your journey.
      </Text>

      <View style={styles.card}>
        {/* Full Name */}
        <TextInput
          placeholder="First Name"
          value={form.firstName}
          onChangeText={(t) => setForm({ ...form, firstName: t })}
          style={styles.input}
        />
        <TextInput
          placeholder="Last Name"
          value={form.lastName}
          onChangeText={(t) => setForm({ ...form, lastName: t })}
          style={styles.input}
        />

        {/* Contact Info */}
        <TextInput
          placeholder="Mobile Number"
          value={form.mobile}
          keyboardType="phone-pad"
          onChangeText={(t) => setForm({ ...form, mobile: t })}
          style={styles.input}
        />
        <TextInput
          placeholder="Email"
          value={form.email}
          keyboardType="email-address"
          onChangeText={(t) => setForm({ ...form, email: t })}
          style={styles.input}
        />

        {/* Security */}
        <TextInput
          placeholder="4-digit PIN"
          value={form.pin}
          keyboardType="numeric"
          maxLength={4}
          secureTextEntry
          onChangeText={(t) => setForm({ ...form, pin: t })}
          style={styles.input}
        />

        {/* Address */}
        <TextInput
          placeholder="Address"
          value={form.address}
          onChangeText={(t) => setForm({ ...form, address: t })}
          style={styles.input}
        />
        <TextInput
          placeholder="City"
          value={form.city}
          onChangeText={(t) => setForm({ ...form, city: t })}
          style={styles.input}
        />

        {/* Role Selection */}
        <Text style={styles.label}>Select Role</Text>
        <View style={styles.radioRow}>
          <TouchableOpacity
            style={form.role === "jobSeeker" ? styles.radioSelected : styles.radio}
            onPress={() => setForm({ ...form, role: "jobSeeker" })}
          >
            <Text
              style={form.role === "jobSeeker" ? styles.radioTextSelected : styles.radioText}
            >
              Job Seeker
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={form.role === "employer" ? styles.radioSelected : styles.radio}
            onPress={() => setForm({ ...form, role: "employer" })}
          >
            <Text
              style={form.role === "employer" ? styles.radioTextSelected : styles.radioText}
            >
              Employer
            </Text>
          </TouchableOpacity>
        </View>

        {/* CV Upload for Job Seekers */}
        {form.role === "jobSeeker" && (
          <View style={{ marginTop: 12 }}>
            <TouchableOpacity style={styles.uploadBtn} onPress={pickCV}>
              <Text style={styles.uploadText}>
                {form.cvUri ? "📄 Replace CV" : "Upload CV"}
              </Text>
            </TouchableOpacity>
            {form.cvUri ? (
              <Text style={styles.cvFile}>CV selected: {form.cvUri.split("/").pop()}</Text>
            ) : null}
          </View>
        )}

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitBtn} onPress={validateAndSave}>
          <Text style={styles.submitText}>Submit Registration</Text>
        </TouchableOpacity>

        {/* Back Button */}
        <TouchableOpacity
          style={[styles.submitBtn, styles.backBtn]}
          onPress={() => router.push("/")}
        >
          <Text style={styles.backText}>Back to Landing</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f9f9f9",
  },
  header: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    color: "#333",
    marginBottom: 4,
  },
  subHeader: {
    textAlign: "center",
    fontSize: 14,
    color: "#777",
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fafafa",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    fontSize: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 6,
  },
  radioRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  radio: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    width: "48%",
    alignItems: "center",
  },
  radioSelected: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#f1641e",
    width: "48%",
    alignItems: "center",
  },
  radioText: {
    color: "#555",
    fontWeight: "500",
  },
  radioTextSelected: {
    color: "#fff",
    fontWeight: "700",
  },
  uploadBtn: {
    backgroundColor: "#f0f4ff",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 4,
  },
  uploadText: {
    color: "#3b5998",
    fontSize: 16,
    fontWeight: "600",
  },
  cvFile: {
    fontSize: 14,
    color: "#555",
    marginTop: 8,
    textAlign: "center",
  },
  submitBtn: {
    backgroundColor: "#f1641e",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
  submitText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  backBtn: {
    backgroundColor: "#ddd",
  },
  backText: {
    color: "#333",
    fontWeight: "600",
    fontSize: 16,
  },
});
