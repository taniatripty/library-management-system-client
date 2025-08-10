import { Navigate, useNavigate } from "react-router";
import useUserRole from "../../../hooks/useUserRole";

const AdminRoute = ({ children }) => {
  const { role, loading } = useUserRole(); // your hook to get user role
  const navigate = useNavigate();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (role !== 'admin') {
    // optionally redirect or show unauthorized
    return <Navigate to="/" replace />;
  }

  return children;
};
export default AdminRoute
