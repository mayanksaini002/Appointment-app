import React, { useMemo, useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import Screen from "../components/Screen";
import PrimaryButton from "../components/PrimaryButton";
import { providers } from "../data/providers";
import { colors, spacing } from "../constants/theme";
import { useAuth } from "../context/AuthContext";
import { useAppointments } from "../context/AppointmentsContext";

const bookingDates = createBookingDates();

export default function ProviderDetailsScreen({ route, navigation }) {
  const { providerId } = route.params;
  const provider = useMemo(() => providers.find((item) => item.id === providerId), [providerId]);
  const { user } = useAuth();
  const { appointments, bookAppointment } = useAppointments();
  const [selectedDate, setSelectedDate] = useState(bookingDates[0]);
  const [selectedTime, setSelectedTime] = useState(provider.slots[0]);
  const [submitting, setSubmitting] = useState(false);

  const unavailableTimes = appointments
    .filter((item) => item.providerId === provider.id && item.date === selectedDate)
    .map((item) => item.time);

  const handleBooking = async () => {
    try {
      setSubmitting(true);
      await bookAppointment({
        userId: user.id,
        providerId: provider.id,
        providerName: provider.name,
        category: provider.category,
        date: selectedDate,
        time: selectedTime,
        location: "Studio 12, Downtown Center"
      });
      Alert.alert("Appointment booked", "Your appointment has been added to the list.");
      navigation.getParent()?.navigate("Appointments");
    } catch (error) {
      Alert.alert("Booking failed", error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <Image source={{ uri: provider.image }} style={styles.image} />
        <Text style={styles.name}>{provider.name}</Text>
        <Text style={styles.category}>{provider.category}</Text>
        <Text style={styles.bio}>{provider.bio}</Text>

        <View style={styles.infoRow}>
          <View style={styles.infoCard}>
            <Text style={styles.infoValue}>{provider.rating}</Text>
            <Text style={styles.infoLabel}>Rating</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoValue}>{provider.experience}</Text>
            <Text style={styles.infoLabel}>Experience</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Select Date</Text>
        <View style={styles.optionsRow}>
          {bookingDates.map((date) => (
            <SelectablePill
              key={date}
              label={date}
              selected={selectedDate === date}
              onPress={() => setSelectedDate(date)}
            />
          ))}
        </View>

        <Text style={styles.sectionTitle}>Available Slots</Text>
        <View style={styles.optionsRow}>
          {provider.slots.map((time) => (
            <SelectablePill
              key={time}
              label={time}
              selected={selectedTime === time}
              disabled={unavailableTimes.includes(time)}
              onPress={() => setSelectedTime(time)}
            />
          ))}
        </View>

        <PrimaryButton
          label={`Book ${selectedTime}`}
          onPress={handleBooking}
          loading={submitting}
          disabled={unavailableTimes.includes(selectedTime)}
        />
      </ScrollView>
    </Screen>
  );
}

function SelectablePill({ label, selected, onPress, disabled }) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      disabled={disabled}
      style={[styles.pill, selected && styles.pillSelected, disabled && styles.pillDisabled]}
    >
      <Text
        style={[
          styles.pillLabel,
          selected && styles.pillLabelSelected,
          disabled && styles.pillLabelDisabled
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

function createBookingDates() {
  const formatter = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    day: "2-digit",
    month: "short"
  });

  return Array.from({ length: 4 }, (_, index) => {
    if (index === 0) {
      return "Today";
    }

    if (index === 1) {
      return "Tomorrow";
    }

    const date = new Date();
    date.setDate(date.getDate() + index);
    return formatter.format(date);
  });
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
    gap: spacing.md
  },
  image: {
    width: "100%",
    height: 280,
    borderRadius: 24
  },
  name: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.text
  },
  category: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: "600"
  },
  bio: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.textMuted
  },
  infoRow: {
    flexDirection: "row",
    gap: spacing.md
  },
  infoCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border
  },
  infoValue: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text
  },
  infoLabel: {
    marginTop: 4,
    color: colors.textMuted,
    fontSize: 13
  },
  sectionTitle: {
    marginTop: spacing.sm,
    fontSize: 18,
    fontWeight: "700",
    color: colors.text
  },
  optionsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm
  },
  pill: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: 12
  },
  pillSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary
  },
  pillDisabled: {
    backgroundColor: "#EEF2F7",
    borderColor: "#EEF2F7"
  },
  pillLabel: {
    color: colors.text,
    fontWeight: "600"
  },
  pillLabelSelected: {
    color: colors.surface
  },
  pillLabelDisabled: {
    color: colors.textMuted
  }
});
