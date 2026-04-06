import AsyncStorage from "@react-native-async-storage/async-storage";

const KEYS = {
  users: "appointment_users",
  currentUser: "appointment_current_user",
  appointments: "appointment_items"
};

export async function readJson(key, fallback) {
  const value = await AsyncStorage.getItem(key);
  return value ? JSON.parse(value) : fallback;
}

export async function writeJson(key, value) {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export { KEYS };
