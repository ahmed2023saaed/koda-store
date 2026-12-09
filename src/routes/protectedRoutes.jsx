// import { Navigate, useLocation } from "react-router-dom";
// import { useAuthStore } from "../store";

// export default function ProtectedRoute({ children }) {
//   const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
//   const location = useLocation();

//   if (!isAuthenticated) {
//     return <Navigate to="/login" replace state={{ from: location }} />;
//   }
//   return children;
// }
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "../store";

export default function ProtectedRoute() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}