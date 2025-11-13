import { Appointment, CreateAppointmentPayload } from "@/types";
import api from "./api";

export const appointmentService = {
  getAppointments: async (): Promise<Appointment[]> => {
    try {
      const response = await api.get<Appointment[]>('/appointments/me/'); // ✅ match backend
      return response.data;
    } catch (error) {
      console.error("Failed to fetch appointments:", error);
      throw error;
    }
  },

  createAppointment: async (payload: CreateAppointmentPayload): Promise<Appointment> => {
    try {
      const response = await api.post<Appointment>('/appointments/create/', payload); // ✅ match backend
      return response.data;
    } catch (error: any) {
      console.error("Failed to create appointment:", error);
      throw new Error(
        error.response?.data?.detail ||
          'Booking failed. The time slot may have been taken.'
      );
    }
  },
};
