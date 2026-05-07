import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface PublicRouteProps {
  children: JSX.Element;
}

export default function PublicRoute({ children }: PublicRouteProps) {
  const { token } = useAuth();

  if (token) {
    return <Navigate to="/home" replace />;
  }

  return children;
}
