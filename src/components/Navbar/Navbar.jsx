

import { use } from "react";
import { Link, NavLink } from "react-router";
import Swal from "sweetalert2";
import { Authcontex } from "../../Pages/Contex/Authcontex";
import logo from "../../assets/Library Book Store Logo Design.png";
import { motion } from "motion/react";
import { useTheme } from "../../hooks/Usetheme";
import useUserRole from "../../hooks/useUserRole";

const Navbar = () => {
  const { changeTheme, mode } = useTheme();
  const { user, logOut } = use(Authcontex);
  console.log(user)
  const { role } = useUserRole();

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

  const links = (
    <>
      <li>
        <NavLink to="/" className={({ isActive }) => (isActive ? "underline text-yellow-400" : "")}>
          Home
        </NavLink>
      </li>
      <li>
        <NavLink to="/contact" className={({ isActive }) => (isActive ? "underline text-yellow-400" : "")}>
          Contact Us
        </NavLink>
      </li>
      <li>
        <NavLink to="/about" className={({ isActive }) => (isActive ? "underline text-yellow-400" : "")}>
          About Us
        </NavLink>
      </li>
      <li>
        <NavLink to="/allbooks" className={({ isActive }) => (isActive ? "underline text-yellow-400" : "")}>
          All Books
        </NavLink>
      </li>

      {user && (
        <>
          <li>
            <NavLink to="/addbooks" className={({ isActive }) => (isActive ? "underline text-yellow-400" : "")}>
              Add Books
            </NavLink>
          </li>
          <li>
            <NavLink to="/mybooks" className={({ isActive }) => (isActive ? "underline text-yellow-400" : "")}>
              My Posted Books
            </NavLink>
          </li>
          <li>
            <NavLink to="/borrowbooks" className={({ isActive }) => (isActive ? "underline text-yellow-400" : "")}>
              Borrowed Books
            </NavLink>
          </li>

          {role === "admin" && (
            <li>
              <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "underline text-yellow-400" : "")}>
                Dashboard
              </NavLink>
            </li>
          )}
        </>
      )}
    </>
  );

  return (
    <>
      {/* Fixed Navbar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-slate-700 text-white shadow-md">
        <div className="navbar px-4 md:px-8">
          <div className="navbar-start">
            {/* Dropdown for mobile */}
            <div className="dropdown">
              <div tabIndex={0} className="btn btn-ghost lg:hidden">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                </svg>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-stone-600 rounded-box z-40 mt-3 w-52 p-2 shadow"
              >
                {links}
              </ul>
            </div>

            <div className="hidden lg:flex btn btn-ghost text-xl">
              Library{" "}
              <motion.span
                animate={{
                  color: ["#c1121f", "#ffb703", "#48cae4", "#003566", "#ff8fa3", "#e63946", "#390099"],
                  transition: { duration: 15, repeat: Infinity },
                }}
              >
                management
              </motion.span>{" "}
              System
            </div>

            <img className="w-12 rounded-4xl lg:hidden" src={logo} alt="logo" />
          </div>

          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">{links}</ul>
          </div>

          <div className="navbar-end flex items-center gap-3">
            <button
              onClick={changeTheme}
              className="p-2 rounded-full bg-stone-600 hover:bg-stone-500 transition"
            >
              {mode === "dark" ? (
                <svg className="h-6 w-6 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="5" fill="currentColor" />
                </svg>
              ) : (
                <svg className="h-6 w-6 text-blue-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                  <path d="M21.64 13a1 1 0 0 0-1.05-.14 8 8 0 1 1-9.45-9.45 1 1 0 0 0-.14-1.05A10 10 0 1 0 21.64 13z" />
                </svg>
              )}
            </button>

            {user && (
              <div className="relative w-20 group overflow-hidden rounded-full">
                <img
                  className="w-12 rounded-full mr-5 transition-opacity duration-300 group-hover:opacity-0"
                  src={user.photoURL}
                  alt=""
                />
                <div className="absolute inset-0 bg-black bg-opacity-70 text-white flex flex-col justify-center items-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-2">
                  <p className="text-sm font-semibold">{user.displayName}</p>
                </div>
              </div>
            )}

            {user ? (
              <button className="btn btn-sm bg-[#faa307] hover:bg-[#f48c06] text-white" onClick={handleLogout}>
                Logout
              </button>
            ) : (
              <Link to="/login">
                <button className="btn btn-sm bg-amber-500 hover:bg-amber-600 text-white">Login</button>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Add padding so content is not hidden */}
      <div className="" />
    </>
  );
};

export default Navbar;
