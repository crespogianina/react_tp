import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface PrivateRouteProps {
  children: React.ReactNode;
  rol?: "admin" | "consulta" | "user";
}

export default function PrivateRoute({ children, rol }: PrivateRouteProps) {
  const { user, loading } = useAuth();

  console.log(user);
  if (loading) {
    return (
      <div className=" min-h-screen flex items-center justify-center">
        <div className="bg-white p-10 rounded-3xl shadow-2xl flex flex-col items-center gap-6">
          <div className=" w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (rol && user.rol !== rol) {
    return <Navigate to="/" />;
  }

  return children;
}
