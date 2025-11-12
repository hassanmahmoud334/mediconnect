import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';

// Providers
import { AuthProvider } from './context/AuthContext';
import { AppointmentProvider } from './context/AppointmentContext';

// Layouts and Route Protection
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import RoleProtectedRoute from './components/RoleProtectedRoute';
import { UserRole } from './types';
import DoctorLayout from './pages/doctor/DoctorLayout';

// Public Pages
import LandingPage from './pages/LandingPage';
import DoctorsPage from './pages/DoctorsPage';
import DoctorProfilePage from './pages/DoctorProfilePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

// Patient Protected Pages
import BookingPage from './pages/BookingPage';
import MyAppointmentsPage from './pages/MyAppointmentsPage';

// Doctor Protected Pages
import DoctorAppointmentsPage from './pages/doctor/DoctorAppointmentsPage';
import DoctorSchedulePage from './pages/doctor/DoctorSchedulePage';
import DoctorProfileEditPage from './pages/doctor/DoctorProfileEditPage';


const App: React.FC = () => {
  return (
    <HashRouter>
      <AuthProvider>
        <AppointmentProvider>
          <Routes>
            {/* Public-facing patient layout */}
            <Route path="/" element={<Layout />}>
              <Route index element={<LandingPage />} />
              <Route path="doctors" element={<DoctorsPage />} />
              <Route path="doctors/:id" element={<DoctorProfilePage />} />
              
              {/* Auth routes now within the main layout */}
              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<RegisterPage />} />
              
              {/* Patient Protected Routes */}
              <Route element={<ProtectedRoute />}>
                <Route path="doctors/:id/book" element={<BookingPage />} />
                <Route path="my-appointments" element={<MyAppointmentsPage />} />
              </Route>
            </Route>

            {/* Doctor Portal Routes */}
            <Route path="/doctor" element={<RoleProtectedRoute role={UserRole.DOCTOR} />}>
                <Route element={<DoctorLayout />}>
                    <Route path="appointments" element={<DoctorAppointmentsPage />} />
                    <Route path="schedule" element={<DoctorSchedulePage />} />
                    <Route path="profile" element={<DoctorProfileEditPage />} />
                </Route>
            </Route>

          </Routes>
        </AppointmentProvider>
      </AuthProvider>
    </HashRouter>
  );
};

export default App;