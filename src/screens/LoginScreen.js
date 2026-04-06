import React, { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, View } from "react-native";
import Screen from "../components/Screen";
import SectionHeader from "../components/SectionHeader";
import InputField from "../components/InputField";
import PrimaryButton from "../components/PrimaryButton";
import { colors, spacing } from "../constants/theme";
import { useAuth } from "../context/AuthContext";

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async () => {
    try {
      setSubmitting(true);
      await login({ email, password });
    } catch (error) {
      Alert.alert("Login failed", error.message);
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
            title="Welcome back"
            subtitle="Sign in to browse providers and manage your appointments."
          />
          <View style={styles.form}>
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
              placeholder="Enter your password"
            />
            <PrimaryButton label="Log In" onPress={handleLogin} loading={submitting} />
          </View>
          <Text style={styles.linkText}>
            New here?{" "}
            <Text style={styles.link} onPress={() => navigation.navigate("Register")}>
              Create an account
            </Text>
          </Text>
          <Text style={styles.demoNote}>
            Register a new account locally, then use those same credentials to sign in.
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
  },
  demoNote: {
    fontSize: 13,
    color: colors.textMuted,
    lineHeight: 19
  }
});
