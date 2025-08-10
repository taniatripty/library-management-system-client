import axios from "axios";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

const AllUser = () => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(
        "https://library-management-system-server-blush.vercel.app/users"
      );
      setUsers(res.data);
    } catch (error) {
      console.error("Failed to fetch users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleMakeAdmin = async (userId) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to make this user an admin?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, make admin!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        const res = await axios.patch(
          `https://library-management-system-server-blush.vercel.app/users/${userId}/role`,
          {
            role: "admin",
          }
        );

        if (res.status === 200) {
          Swal.fire("Success", "User is now an admin", "success");
          fetchUsers();
        }
      } catch (error) {
        console.error("Failed to update user role", error);
        Swal.fire("Error", "Could not update user role", "error");
      }
    }
  };

  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold mb-5">All Users</h2>
      <table className="table w-full border">
        <thead>
          <tr>
            <th className="border px-3 py-1">Name</th>
            <th className="border px-3 py-1">Email</th>
            <th className="border px-3 py-1">Role</th>
            <th className="border px-3 py-1">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center py-5">
                No users found.
              </td>
            </tr>
          )}
          {users.map((user) => (
            <tr key={user._id}>
              <td className="border px-3 py-1">{user.name}</td>
              <td className="border px-3 py-1">{user.email}</td>
              <td className="border px-3 py-1 capitalize">
                {user.role || "user"}
              </td>
              <td className="border px-3 py-1">
                {user.role !== "admin" && (
                  <button
                    onClick={() => handleMakeAdmin(user._id)}
                    className="btn btn-sm btn-primary"
                  >
                    Make Admin
                  </button>
                )}
                {user.role === "admin" && (
                  <span className="text-green-600 font-semibold">Admin</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AllUser;
