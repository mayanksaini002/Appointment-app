import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import Screen from "../components/Screen";
import SectionHeader from "../components/SectionHeader";
import ProviderCard from "../components/ProviderCard";
import { providers } from "../data/providers";
import { spacing } from "../constants/theme";
import { useAuth } from "../context/AuthContext";

export default function ProvidersScreen({ navigation }) {
  const { user } = useAuth();

  return (
    <Screen>
      <FlatList
        contentContainerStyle={styles.content}
        data={providers}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View style={styles.header}>
            <SectionHeader
              title={`Hi, ${user.name.split(" ")[0]}`}
              subtitle="Choose a provider and book a time slot that fits your day."
            />
          </View>
        }
        renderItem={({ item }) => (
          <ProviderCard
            provider={item}
            onPress={() => navigation.navigate("ProviderDetails", { providerId: item.id })}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg
  },
  header: {
    marginBottom: spacing.lg
  }
});
