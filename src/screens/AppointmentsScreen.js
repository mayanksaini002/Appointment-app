import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import Screen from "../components/Screen";
import SectionHeader from "../components/SectionHeader";
import AppointmentCard from "../components/AppointmentCard";
import { useAppointments } from "../context/AppointmentsContext";
import { colors, spacing } from "../constants/theme";

export default function AppointmentsScreen() {
  const { appointments, cancelAppointment } = useAppointments();

  return (
    <Screen>
      <FlatList
        contentContainerStyle={styles.content}
        data={appointments}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View style={styles.header}>
            <SectionHeader
              title="Upcoming Appointments"
              subtitle="Track your bookings and cancel any appointment when plans change."
            />
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No appointments yet</Text>
            <Text style={styles.emptyText}>
              Your confirmed bookings will appear here once you schedule a slot.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <AppointmentCard appointment={item} onCancel={cancelAppointment} />
        )}
        ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
    flexGrow: 1
  },
  header: {
    marginBottom: spacing.lg
  },
  emptyCard: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.xs
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text
  },
  emptyText: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textMuted
  }
});
