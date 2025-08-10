import { use, useEffect, useState } from "react";
import { Authcontex } from "../Pages/Contex/Authcontex";

const useUserRole = () => {
  const { user, loading: authLoading } = use(Authcontex);
  const [role, setRole] = useState("user"); // default role
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user?.email) {
      setRole("user");
      setLoading(false);
      return;
    }

    setLoading(true);
    const fetchRole = async () => {
      try {
        const encodedEmail = encodeURIComponent(user.email);
        const res = await fetch(
          `https://library-management-system-server-blush.vercel.app/users/${encodedEmail}/role`
        );
        if (!res.ok) {
          throw new Error(`Error fetching role: ${res.statusText}`);
        }
        const data = await res.json();
        setRole(data.role || "user");
      } catch (err) {
        setError(err);
        setRole("user");
      } finally {
        setLoading(false);
      }
    };

    fetchRole();
  }, [user]);

  return { role, loading, error };
};

export default useUserRole;
