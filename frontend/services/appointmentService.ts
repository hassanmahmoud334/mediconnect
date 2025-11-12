import api from './api';
import { Appointment, CreateAppointmentPayload, AppointmentStatus } from '../types';

export const appointmentService = {
  getAppointments: async (): Promise<Appointment[]> => {
    try {
      const response = await api.get<Appointment[]>('/appointments/');
      return response.data;
    } catch (error) {
      console.error("Failed to fetch appointments:", error);
      throw error;
    }
  },
  
  createAppointment: async (payload: CreateAppointmentPayload): Promise<Appointment> => {
    try {
      const response = await api.post<Appointment>('/appointments/', payload);
      return response.data;
    } catch (error: any) {
      console.error("Failed to create appointment:", error);
      throw new Error(error.response?.data?.detail || 'Booking failed. The time slot may have been taken.');
    }
  },

  updateAppointmentStatus: async (id: number, status: AppointmentStatus): Promise<Appointment> => {
    try {
      // This endpoint structure is assumed based on REST best practices and doctor-side features.
      const response = await api.patch<Appointment>(`/appointments/${id}/status/`, { status });
      return response.data;
    } catch (error: any) {
      console.error(`Failed to update appointment ${id} status:`, error);
      throw new Error(error.response?.data?.detail || 'Failed to update appointment status.');
    }
  },
};