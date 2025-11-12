import React, { createContext, useState, useContext, ReactNode, useEffect, useCallback } from 'react';
import { Appointment, CreateAppointmentPayload, AppointmentStatus } from '../types';
import { useAuth } from './AuthContext';
import { appointmentService } from '../services/appointmentService';

interface AppointmentContextType {
    appointments: Appointment[];
    isLoading: boolean;
    error: string | null;
    addAppointment: (newAppointment: CreateAppointmentPayload) => Promise<void>;
    updateAppointmentStatus: (id: number, status: AppointmentStatus) => Promise<void>;
    fetchAppointments: () => void;
}

const AppointmentContext = createContext<AppointmentContextType | undefined>(undefined);

export const AppointmentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const { isAuthenticated } = useAuth();

    const fetchAppointments = useCallback(async () => {
        if (!isAuthenticated) {
            setAppointments([]);
            return;
        };
        
        setIsLoading(true);
        setError(null);
        try {
            const fetchedAppointments = await appointmentService.getAppointments();
            setAppointments(fetchedAppointments);
        } catch (err) {
            setError("Failed to load appointments.");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [isAuthenticated]);

    useEffect(() => {
        fetchAppointments();
    }, [fetchAppointments]);

    const addAppointment = async (newAppointmentData: CreateAppointmentPayload) => {
        try {
            await appointmentService.createAppointment(newAppointmentData);
             // After successfully creating, refresh the list
            fetchAppointments();
        } catch (error: any) {
            console.error("Error creating appointment:", error);
            // Propagate error to the component
            throw error;
        }
    };

    const updateAppointmentStatus = async (id: number, status: AppointmentStatus) => {
        try {
            const updatedAppointment = await appointmentService.updateAppointmentStatus(id, status);
            setAppointments(prevAppointments =>
                prevAppointments.map(app =>
                    app.id === id ? updatedAppointment : app
                )
            );
        } catch (error) {
            console.error(`Error updating appointment ${id}:`, error);
            // Optionally set an error state to show in the UI
            setError(`Failed to update appointment. Please try again.`);
        }
    };

    return (
        <AppointmentContext.Provider value={{ appointments, isLoading, error, addAppointment, updateAppointmentStatus, fetchAppointments }}>
            {children}
        </AppointmentContext.Provider>
    );
};

export const useAppointments = (): AppointmentContextType => {
    const context = useContext(AppointmentContext);
    if (!context) {
        throw new Error('useAppointments must be used within an AppointmentProvider');
    }
    return context;
};