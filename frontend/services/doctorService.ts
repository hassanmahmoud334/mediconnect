import api from './api';
import { Doctor } from '../types';

export const doctorService = {
  getDoctors: async () => {
    try {
      const response = await api.get('/profiles/doctors/');
      // Transform backend data to match frontend Doctor type
      return response.data.map((doc: any) => ({
        id: doc.id,
        name: doc.user.first_name && doc.user.last_name 
          ? `${doc.user.first_name} ${doc.user.last_name}` 
          : doc.user.username,
        bio: doc.bio || 'Experienced medical professional',
        specialty: doc.specialty || { id: 0, name: 'General Practice' },
        profileImageUrl: 'https://via.placeholder.com/200?text=Doctor',
        rating: 4.5,
        reviewCount: 0,
        contact: doc.contact || '',
      }));
    } catch (error: any) {
      console.error('Failed to fetch doctors:', error);
      throw new Error(error.response?.data?.detail || 'Failed to fetch doctors');
    }
  },

  getDoctorDetail: async (id: number) => {
    try {
      const response = await api.get(`/profiles/doctors/${id}/`);
      return {
        id: response.data.id,
        name: response.data.user.first_name && response.data.user.last_name 
          ? `${response.data.user.first_name} ${response.data.user.last_name}` 
          : response.data.user.username,
        bio: response.data.bio || 'Experienced medical professional',
        specialty: response.data.specialty || { id: 0, name: 'General Practice' },
        profileImageUrl: 'https://via.placeholder.com/200?text=Doctor',
        rating: 4.5,
        reviewCount: 0,
        contact: response.data.contact || '',
      };
    } catch (error: any) {
      console.error('Failed to fetch doctor details:', error);
      throw new Error(error.response?.data?.detail || 'Failed to fetch doctor details');
    }
  },

  getSpecialties: async () => {
    try {
      const response = await api.get('/specialties/');
      return response.data;
    } catch (error: any) {
      console.error('Failed to fetch specialties:', error);
      throw new Error(error.response?.data?.detail || 'Failed to fetch specialties');
    }
  },

  getAvailability: async (doctorId: number) => {
    try {
      const response = await api.get(`/profiles/availability/?doctor=${doctorId}`);
      return response.data;
    } catch (error: any) {
      console.error('Failed to fetch availability:', error);
      throw new Error(error.response?.data?.detail || 'Failed to fetch availability');
    }
  },
};