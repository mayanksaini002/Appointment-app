import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ProvidersScreen from "../screens/ProvidersScreen";
import ProviderDetailsScreen from "../screens/ProviderDetailsScreen";
import AppointmentsScreen from "../screens/AppointmentsScreen";
import ProfileScreen from "../screens/ProfileScreen";
import { AppointmentsProvider } from "../context/AppointmentsContext";
import { useAuth } from "../context/AuthContext";
import { colors } from "../constants/theme";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function ProvidersStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ProvidersHome" component={ProvidersScreen} options={{ title: "Providers" }} />
      <Stack.Screen
        name="ProviderDetails"
        component={ProviderDetailsScreen}
        options={{ title: "Book Appointment" }}
      />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const { user } = useAuth();

  return (
    <AppointmentsProvider userId={user.id}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textMuted
        }}
      >
        <Tab.Screen name="Providers" component={ProvidersStack} />
        <Tab.Screen name="Appointments" component={AppointmentsScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </AppointmentsProvider>
  );
}
