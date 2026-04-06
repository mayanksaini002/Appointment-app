import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { KEYS, readJson, writeJson } from "../utils/storage";

const AppointmentsContext = createContext(null);

export function AppointmentsProvider({ children, userId }) {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAppointments() {
      const storedAppointments = await readJson(KEYS.appointments, []);
      const userAppointments = storedAppointments.filter((item) => item.userId === userId);
      setAppointments(userAppointments);
      setLoading(false);
    }

    loadAppointments();
  }, [userId]);

  const value = useMemo(
    () => ({
      appointments,
      loading,
      async bookAppointment(appointment) {
        const storedAppointments = await readJson(KEYS.appointments, []);
        const duplicate = storedAppointments.find(
          (item) =>
            item.providerId === appointment.providerId &&
            item.date === appointment.date &&
            item.time === appointment.time
        );

        if (duplicate) {
          throw new Error("That time slot has already been booked.");
        }

        const newAppointment = {
          ...appointment,
          id: `apt-${Date.now()}`
        };
        const updatedAppointments = [...storedAppointments, newAppointment];
        await writeJson(KEYS.appointments, updatedAppointments);
        setAppointments(updatedAppointments.filter((item) => item.userId === userId));
      },
      async cancelAppointment(appointmentId) {
        const storedAppointments = await readJson(KEYS.appointments, []);
        const updatedAppointments = storedAppointments.filter((item) => item.id !== appointmentId);
        await writeJson(KEYS.appointments, updatedAppointments);
        setAppointments(updatedAppointments.filter((item) => item.userId === userId));
      }
    }),
    [appointments, loading, userId]
  );

  return (
    <AppointmentsContext.Provider value={value}>{children}</AppointmentsContext.Provider>
  );
}

export function useAppointments() {
  const context = useContext(AppointmentsContext);

  if (!context) {
    throw new Error("useAppointments must be used inside AppointmentsProvider");
  }

  return context;
}
