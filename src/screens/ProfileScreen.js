import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Screen from "../components/Screen";
import SectionHeader from "../components/SectionHeader";
import PrimaryButton from "../components/PrimaryButton";
import { useAuth } from "../context/AuthContext";
import { colors, spacing } from "../constants/theme";

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  return (
    <Screen>
      <View style={styles.content}>
        <SectionHeader
          title="Profile"
          subtitle="Simple local account storage is used for this assignment build."
        />
        <View style={styles.card}>
          <Text style={styles.label}>Name</Text>
          <Text style={styles.value}>{user.name}</Text>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>{user.email}</Text>
        </View>
        <PrimaryButton label="Log Out" onPress={logout} variant="outline" />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    padding: spacing.lg,
    gap: spacing.lg
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.xs
  },
  label: {
    fontSize: 13,
    color: colors.textMuted
  },
  value: {
    fontSize: 18,
    color: colors.text,
    fontWeight: "700",
    marginBottom: spacing.sm
  }
});
