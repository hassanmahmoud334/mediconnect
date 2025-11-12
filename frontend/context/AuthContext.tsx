import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, UserRole, RegisterPayload } from '../types';
import { authService } from '../services/authService';
import api from '../services/api';

interface AuthContextType {
    currentUser: User | null;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
    register: (userData: RegisterPayload) => Promise<void>;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const navigate = useNavigate();

    useEffect(() => {
        const initializeAuth = () => {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const userString = localStorage.getItem('currentUser');

                if (accessToken && userString) {
                    const user: User = JSON.parse(userString);
                    setCurrentUser(user);
                    // The interceptor in api.ts will handle the token
                }
            } catch (error) {
                console.error("Failed to initialize auth from localStorage", error);
                // Clear potentially corrupted storage
                localStorage.removeItem('accessToken');
                localStorage.removeItem('refreshToken');
                localStorage.removeItem('currentUser');
            } finally {
                setIsLoading(false);
            }
        };
        initializeAuth();
    }, []);

    const login = async (email: string, password: string) => {
        const { access, refresh, user } = await authService.login(email, password);
        localStorage.setItem('accessToken', access);
        localStorage.setItem('refreshToken', refresh);
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        setCurrentUser(user);
        
        // Role-based redirect
        if (user.role === UserRole.DOCTOR) {
            navigate('/doctor/appointments');
        } else {
            navigate('/doctors');
        }
    };

    const register = async (userData: RegisterPayload) => {
        await authService.register(userData);
        // On successful registration, redirect to login page with a success message
        navigate('/login', { state: { success: true } });
    };
    
    const logout = () => {
        setCurrentUser(null);
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('currentUser');
        delete api.defaults.headers.common['Authorization'];
        navigate('/');
    };

    const value = {
        currentUser,
        isAuthenticated: !!currentUser,
        login,
        logout,
        register,
        isLoading,
    };
    
    return (
        <AuthContext.Provider value={value}>
            {!isLoading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};