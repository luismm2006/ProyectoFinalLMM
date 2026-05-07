import { createContext, useContext, useState, useEffect} from "react";
import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import {jwtDecode} from "jwt-decode";
import type { JwtPayload } from "../types/auth";
interface AuthContextType {
  token: string | null;
  setToken: (token: string) => void;
  logout: () => void;
  loading: boolean;
  role: string | null;
  points: string | null;
  setPoints: (points: string) => void;
}


const AuthContext = createContext<AuthContextType | null>(null);


export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return context;
}

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [token, setTokenState] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [points, setPoints] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setTokenState(savedToken);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    const savedRole = localStorage.getItem("role");
    if (savedRole) {
      setRole(savedRole);
    }
  }, []);

  useEffect(() => {
    const savedPoints = localStorage.getItem("points");
    if (savedPoints) {
      setPoints(savedPoints);
    }
  }, []);


  const setToken = (newToken: string) => {
    localStorage.setItem("token", newToken);
    setTokenState(newToken);
    try {
      const decoded = jwtDecode<JwtPayload>(newToken);
      setRole(decoded.role);
      localStorage.setItem("role", decoded.role);
      setPoints(decoded.points.toString());
      localStorage.setItem("points", decoded.points.toString());
      
    } catch (err) {
      console.error("Error decodificando token:", err);
    }
};

const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("cart");
    localStorage.removeItem("points");
    setTokenState(null);
    setRole(null);
    setPoints(null);
    navigate("/home");
  };

  return (
    <AuthContext.Provider value={{ token, setPoints, role, setToken, points, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
