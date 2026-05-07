import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface PrivateRouteProps {
  children: JSX.Element;
}

export default function PrivateRoute({ children }: PrivateRouteProps) {
  const { token, loading } = useAuth();

  if (!loading) {
    if (!token) {
        return <Navigate to="/login" replace />;
    }
  }
  return children;
}
