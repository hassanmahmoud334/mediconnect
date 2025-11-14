export interface Specialty {
  id: number;
  name: string;
}

export interface Availability {
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  start_time: string; // e.g., '09:00:00'
  end_time: string;   // e.g., '17:00:00'
}

export interface Review {
  id: number;
  patientName: string;
  rating: number;
  comment: string;
  date: string; // e.g., '2023-10-27'
}

export interface Doctor {
  id: number;
  name: string;
  specialty: Specialty;
  bio: string;
  contact: string;
  profileImageUrl: string;
  availability?: Availability[];
  rating: number; // Mock data
  reviewCount: number; // Mock data
  reviews?: Review[]; // Mock data
}

export enum AppointmentStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export enum UserRole {
  PATIENT = 'patient',
  DOCTOR = 'doctor',
  ADMIN = 'admin',
}

export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  role: UserRole;
  // Fix: Add optional doctorProfile to align with backend response structure for doctors.
  doctorProfile?: DoctorProfile;
}

// Type matching the backend Appointment model response
export interface Appointment {
  id: number;
  patient: User;
  doctor: User;
  dateTime: string; // ISO 8601 string from backend
  status: AppointmentStatus;
  notes?: string;
}

// Type for creating a new appointment
export interface CreateAppointmentPayload {
  doctorId: number;
  dateTime: string; // ISO 8601 string
}

// Type for Doctor Profile from backend
export interface DoctorProfile {
  bio: string;
  profileImageUrl: string;
  specialty: Specialty | null;
  availability: Availability[];
}

export interface UpdateDoctorProfilePayload {
    bio?: string;
    specialty?: number; // Send specialty ID
    profileImageUrl?: string;
}

// Type for the registration payload
export interface RegisterPayload {
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  role: UserRole;
}