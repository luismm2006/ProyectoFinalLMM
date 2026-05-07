import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface PrivateRouteProps {
  children: JSX.Element;
}

export default function AdminRoute({ children }: PrivateRouteProps) {
  const { token, loading, role } = useAuth();

  if (!loading) {
    if (!token) {
        if(role !== "admin"){
            return <Navigate to="/login" replace />;
        }
    }
  }
  return children;
}
