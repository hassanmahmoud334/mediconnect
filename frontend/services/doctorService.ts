// services/doctorService.ts
import api from './api';
import { Doctor, Availability, UpdateDoctorProfilePayload } from '../types';

export const doctorService = {
  // ✅ Get all doctors (for patients)
  getDoctors: async (): Promise<Doctor[]> => {
    const response = await api.get('/profiles/doctors/');
    return response.data.map((doc: any) => ({
      id: doc.id,
      name: doc.user.first_name && doc.user.last_name ? `${doc.user.first_name} ${doc.user.last_name}` : doc.user.username,
      bio: doc.bio || 'Experienced medical professional',
      specialty: doc.specialty || { id: 0, name: 'General Practice' },
      profileImageUrl: 'https://via.placeholder.com/200?text=Doctor',
      rating: 4.5,
      reviewCount: 0,
      contact: doc.contact || '',
    }));
  },

  getDoctorDetail: async (id: number): Promise<Doctor> => {
    const response = await api.get(`/profiles/doctors/${id}/`);
    const doc = response.data;
    return {
      id: doc.id,
      name: doc.user.first_name && doc.user.last_name ? `${doc.user.first_name} ${doc.user.last_name}` : doc.user.username,
      bio: doc.bio || 'Experienced medical professional',
      specialty: doc.specialty || { id: 0, name: 'General Practice' },
      profileImageUrl: 'https://via.placeholder.com/200?text=Doctor',
      rating: 4.5,
      reviewCount: 0,
      contact: doc.contact || '',
    };
  },

  getSpecialties: async (): Promise<{ id: number; name: string }[]> => {
    const response = await api.get('/profiles/specialties/');
    return response.data;
  },

  // ✅ Fix endpoint here
  getMyProfile: async (): Promise<Doctor & { availability: Availability[] }> => {
    const response = await api.get('/profiles/doctor/profile/');
    const doc = response.data;
    return {
      id: doc.id,
      name: doc.user.first_name && doc.user.last_name ? `${doc.user.first_name} ${doc.user.last_name}` : doc.user.username,
      bio: doc.bio || 'Experienced medical professional',
      specialty: doc.specialty || { id: 0, name: 'General Practice' },
      profileImageUrl: 'https://via.placeholder.com/200?text=Doctor',
      rating: 4.5,
      reviewCount: 0,
      contact: doc.contact || '',
      availability: doc.availability || [],
    };
  },

  updateMyProfile: async (payload: UpdateDoctorProfilePayload): Promise<Doctor> => {
    const response = await api.put('/profiles/doctor/profile/', payload);
    const doc = response.data;
    return {
      id: doc.id,
      name: doc.user.first_name && doc.user.last_name ? `${doc.user.first_name} ${doc.user.last_name}` : doc.user.username,
      bio: doc.bio || 'Experienced medical professional',
      specialty: doc.specialty || { id: 0, name: 'General Practice' },
      profileImageUrl: 'https://via.placeholder.com/200?text=Doctor',
      rating: 4.5,
      reviewCount: 0,
      contact: doc.contact || '',
      availability: doc.availability || [],
    };
  },
  // ✅ Get availability for a doctor (for patients)
  getAvailability: async (doctorId: number): Promise<Availability[]> => {
    try {
      const response = await api.get(`/profiles/availability/?doctor=${doctorId}`);
      return response.data;
    } catch (error: any) {
      console.error('Failed to fetch availability:', error);
      throw new Error(error.response?.data?.detail || 'Failed to fetch availability');
    }
  },
  // ✅ Update logged-in doctor availability
  updateMyAvailability: async (payload: Availability[]): Promise<Availability[]> => {
    try {
      const response = await api.put('/profiles/me/availability/', payload);
      return response.data;
    } catch (error: any) {
      console.error('Failed to update availability:', error);
      throw new Error(error.response?.data?.detail || 'Failed to update availability');
    }
  },
};
