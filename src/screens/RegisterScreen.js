import React, { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, View } from "react-native";
import Screen from "../components/Screen";
import SectionHeader from "../components/SectionHeader";
import InputField from "../components/InputField";
import PrimaryButton from "../components/PrimaryButton";
import { colors, spacing } from "../constants/theme";
import { useAuth } from "../context/AuthContext";

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      Alert.alert("Missing details", "Please fill in all fields.");
      return;
    }

    try {
      setSubmitting(true);
      await register({ name, email, password });
    } catch (error) {
      Alert.alert("Registration failed", error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Screen>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.container}
      >
        <View style={styles.card}>
          <SectionHeader
            title="Create account"
            subtitle="Set up a local profile to start booking appointments."
          />
          <View style={styles.form}>
            <InputField
              label="Full Name"
              value={name}
              onChangeText={setName}
              placeholder="Enter your full name"
            />
            <InputField
              label="Email"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              placeholder="Enter your email"
            />
            <InputField
              label="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholder="Create a password"
            />
            <PrimaryButton label="Register" onPress={handleRegister} loading={submitting} />
          </View>
          <Text style={styles.linkText}>
            Already have an account?{" "}
            <Text style={styles.link} onPress={() => navigation.goBack()}>
              Log in
            </Text>
          </Text>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: spacing.lg
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: spacing.lg,
    gap: spacing.lg
  },
  form: {
    gap: spacing.md
  },
  linkText: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: "center"
  },
  link: {
    color: colors.primary,
    fontWeight: "700"
  }
});
