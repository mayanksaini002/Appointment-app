import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { colors, spacing } from "../constants/theme";

export default function ProviderCard({ provider, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <Image source={{ uri: provider.image }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.name}>{provider.name}</Text>
        <Text style={styles.category}>{provider.category}</Text>
        <View style={styles.row}>
          <Text style={styles.meta}>Rating {provider.rating}</Text>
          <Text style={styles.meta}>{provider.experience}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: spacing.sm,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border
  },
  image: {
    width: 84,
    height: 84,
    borderRadius: 16
  },
  content: {
    flex: 1,
    justifyContent: "center",
    gap: 6
  },
  name: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.text
  },
  category: {
    fontSize: 14,
    color: colors.primary
  },
  row: {
    flexDirection: "row",
    gap: spacing.md
  },
  meta: {
    fontSize: 13,
    color: colors.textMuted
  },
  pressed: {
    opacity: 0.95
  }
});
