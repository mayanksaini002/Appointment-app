import React from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { colors, spacing } from "../constants/theme";
import PrimaryButton from "./PrimaryButton";

export default function AppointmentCard({ appointment, onCancel }) {
  const handleCancel = () => {
    Alert.alert("Cancel appointment", "Do you want to cancel this booking?", [
      { text: "Keep", style: "cancel" },
      { text: "Cancel Booking", style: "destructive", onPress: () => onCancel(appointment.id) }
    ]);
  };

  return (
    <View style={styles.card}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{appointment.category}</Text>
      </View>
      <Text style={styles.provider}>{appointment.providerName}</Text>
      <Text style={styles.meta}>
        {appointment.date} at {appointment.time}
      </Text>
      <Text style={styles.meta}>{appointment.location}</Text>
      <PrimaryButton label="Cancel Booking" onPress={handleCancel} variant="outline" />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: spacing.md,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border
  },
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: colors.primarySoft
  },
  badgeText: {
    color: colors.primary,
    fontWeight: "700",
    fontSize: 12
  },
  provider: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text
  },
  meta: {
    fontSize: 14,
    color: colors.textMuted
  }
});
