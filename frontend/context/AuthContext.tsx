import React, {
  createContext,
  useState,
  useContext,
  ReactNode,
  useEffect,
} from "react";
import { useNavigate } from "react-router-dom";
import { User, UserRole, RegisterPayload } from "../types";
import { authService } from "../services/authService";
import api from "../services/api";

interface AuthContextType {
  currentUser: User | null;
  isAuthenticated: boolean;
  login: (identifier: string, password: string) => Promise<void>; // updated
  logout: () => void;
  register: (userData: RegisterPayload) => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  // 🧩 Initialize authentication state from localStorage
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const access = localStorage.getItem("accessToken");
        const userString = localStorage.getItem("currentUser");

        if (access && userString) {
          const user: User = JSON.parse(userString);
          setCurrentUser(user);
          api.defaults.headers.common["Authorization"] = `Bearer ${access}`;

          // Optionally verify token is valid
          try {
            const { data } = await api.get("/users/me/");
            setCurrentUser(data);
          } catch (err) {
            console.warn("Access token invalid — trying refresh...");
            await handleTokenRefresh();
          }
        }
      } catch (err) {
        console.error("Auth init failed:", err);
        clearAuthStorage();
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // 🧩 LOGIN (username OR email)
  const login = async (identifier: string, password: string) => {
    try {
      // Send username/email under "identifier" key
      const { access, refresh, user } = await authService.login(identifier, password);

      localStorage.setItem("accessToken", access);
      localStorage.setItem("refreshToken", refresh);
      localStorage.setItem("currentUser", JSON.stringify(user));

      api.defaults.headers.common["Authorization"] = `Bearer ${access}`;
      setCurrentUser(user);

      // Role-based redirect
      if (user.role === UserRole.DOCTOR) navigate("/doctor/appointments");
      else navigate("/doctors");
    } catch (error: any) {
      throw new Error(
        error.response?.data?.detail ||
          "Invalid username/email or password. Please try again."
      );
    }
  };

  // 🧩 REGISTER
  const register = async (userData: RegisterPayload) => {
    await authService.register(userData);
    navigate("/login", { state: { success: true } });
  };

  // 🧩 LOGOUT
  const logout = () => {
    clearAuthStorage();
    setCurrentUser(null);
    delete api.defaults.headers.common["Authorization"];
    navigate("/login");
  };

  // 🧩 REFRESH TOKEN
  const handleTokenRefresh = async () => {
    const refresh = localStorage.getItem("refreshToken");
    if (!refresh) {
      logout();
      return;
    }

    try {
      const response = await api.post("/auth/token/refresh/", { refresh });
      const { access } = response.data;

      localStorage.setItem("accessToken", access);
      api.defaults.headers.common["Authorization"] = `Bearer ${access}`;
    } catch (err) {
      console.error("Token refresh failed:", err);
      logout();
    }
  };

  // 🧩 Clear storage helper
  const clearAuthStorage = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("currentUser");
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
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
