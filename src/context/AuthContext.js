import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { KEYS, readJson, writeJson } from "../utils/storage";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function bootstrap() {
      const storedUser = await readJson(KEYS.currentUser, null);
      setUser(storedUser);
      setLoading(false);
    }

    bootstrap();
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      async register({ name, email, password }) {
        const users = await readJson(KEYS.users, []);
        const normalizedEmail = email.trim().toLowerCase();
        const existingUser = users.find((item) => item.email === normalizedEmail);

        if (existingUser) {
          throw new Error("An account with this email already exists.");
        }

        const newUser = {
          id: `user-${Date.now()}`,
          name: name.trim(),
          email: normalizedEmail,
          password
        };

        const updatedUsers = [...users, newUser];
        await writeJson(KEYS.users, updatedUsers);
        await writeJson(KEYS.currentUser, newUser);
        setUser(newUser);
      },
      async login({ email, password }) {
        const users = await readJson(KEYS.users, []);
        const normalizedEmail = email.trim().toLowerCase();
        const existingUser = users.find(
          (item) => item.email === normalizedEmail && item.password === password
        );

        if (!existingUser) {
          throw new Error("Invalid email or password.");
        }

        await writeJson(KEYS.currentUser, existingUser);
        setUser(existingUser);
      },
      async logout() {
        await writeJson(KEYS.currentUser, null);
        setUser(null);
      }
    }),
    [loading, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
