
import { useContext } from "react";
import {
  FaBook,
  FaChartBar,
  FaClipboardList,
  FaHome,
  FaSignOutAlt,
  FaUserCircle,
  FaUsers,
} from "react-icons/fa";
import { Link, NavLink, Outlet } from "react-router";
import Swal from "sweetalert2";

import Logo from "../../components/Logo/Logo";
import useUserRole from "../../hooks/useUserRole";
import { Authcontex } from "../Contex/Authcontex";

const Dashboard = () => {
  const { role } = useUserRole();
  const { logOut } = useContext(Authcontex);

  const handleLogout = () => {
    logOut()
      .then(() => {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Logout successful",
          showConfirmButton: false,
          timer: 1500,
        });
      })
      .catch((error) => console.error(error));
  };

  return (
    <div className="drawer lg:drawer-open">
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

      {/* Main content */}
      <div className="drawer-content flex flex-col bg-gray-50 min-h-screen">
        {/* Mobile Navbar */}
        <div className="navbar bg-white shadow-md w-full lg:hidden">
          <div className="flex-none">
            <label htmlFor="my-drawer-2" className="btn btn-square btn-ghost">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="inline-block h-6 w-6 stroke-current"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </label>
          </div>
          <div className="flex-1 text-center font-semibold text-lg">
            Dashboard
          </div>
        </div>

        <Outlet />
      </div>

      {/* Sidebar */}
      <div className="drawer-side">
        <label htmlFor="my-drawer-2" className="drawer-overlay"></label>

        <div className="flex flex-col justify-between h-full w-80 bg-white shadow-lg">
          {/* Logo */}
          <Link to="/" className="p-4 flex justify-center">
            <Logo />
          </Link>

          {/* Navigation */}
          <ul className="menu p-4 flex-1 space-y-2">
            <li>
              <NavLink
                to="/dashboard"
                end
                className="flex items-center px-3 py-2 rounded hover:bg-lime-100 text-gray-700 hover:text-lime-600 transition"
              >
                <FaHome className="mr-3" /> Dashboard Home
              </NavLink>
            </li>

            {role === "admin" && (
              <li>
                <NavLink
                  to="/dashboard/alluser"
                  className="flex items-center px-3 py-2 rounded hover:bg-lime-100 text-gray-700 hover:text-lime-600 transition"
                >
                  <FaUsers className="mr-3" /> All Users
                </NavLink>
              </li>
            )}

            <li>
              <NavLink
                to="/dashboard/allbooks"
                className="flex items-center px-3 py-2 rounded hover:bg-lime-100 text-gray-700 hover:text-lime-600 transition"
              >
                <FaBook className="mr-3" /> All Books
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/dashboard/borrow"
                className="flex items-center px-3 py-2 rounded hover:bg-lime-100 text-gray-700 hover:text-lime-600 transition"
              >
                <FaClipboardList className="mr-3" /> Borrowed Books
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/dashboard/statistics"
                className="flex items-center px-3 py-2 rounded hover:bg-lime-100 text-gray-700 hover:text-lime-600 transition"
              >
                <FaChartBar className="mr-3" /> Statistics
              </NavLink>
            </li>
          </ul>

          {/* Profile & Logout */}
          <div className="p-4 border-t border-gray-200 space-y-2">
            <NavLink
              to="/dashboard/profile"
              className="flex items-center px-3 py-2 rounded hover:bg-lime-100 text-gray-700 hover:text-lime-600 transition"
            >
              <FaUserCircle className="mr-3" /> My Profile
            </NavLink>

            <button
              onClick={handleLogout}
              className="flex items-center justify-center w-full px-3 py-2 rounded bg-red-500 text-white hover:bg-red-600 transition"
            >
              <FaSignOutAlt className="mr-2" /> Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
