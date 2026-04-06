import React from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";
import { colors } from "../constants/theme";

export default function PrimaryButton({ label, onPress, disabled, loading, variant = "filled" }) {
  const outline = variant === "outline";

  return (
    <Pressable
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        outline ? styles.outlineButton : styles.filledButton,
        pressed && !disabled && !loading && styles.pressed,
        (disabled || loading) && styles.disabled
      ]}
    >
      {loading ? (
        <ActivityIndicator color={outline ? colors.primary : colors.surface} />
      ) : (
        <Text style={[styles.label, outline ? styles.outlineLabel : styles.filledLabel]}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 52,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center"
  },
  filledButton: {
    backgroundColor: colors.primary
  },
  outlineButton: {
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: colors.surface
  },
  label: {
    fontSize: 16,
    fontWeight: "700"
  },
  filledLabel: {
    color: colors.surface
  },
  outlineLabel: {
    color: colors.primary
  },
  pressed: {
    transform: [{ scale: 0.99 }]
  },
  disabled: {
    opacity: 0.6
  }
});
