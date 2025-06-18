import { use } from "react";
import { Link, NavLink } from "react-router";
import Swal from "sweetalert2";
import { Authcontex } from "../../Pages/Contex/Authcontex";

import logo from "../../assets/Library Book Store Logo Design.png";

import { motion } from "motion/react";
const Navbar = () => {
  const { user, logOut } = use(Authcontex);
  const handleLogout = () => {
    logOut()
      .then(() => {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "LogOut successfull",
          showConfirmButton: false,
          timer: 1500,
        });
      })
      .catch((error) => console.error(error));
  };
  const links = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "underline text-indigo-500" : ""
          }
        >
          Home
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/allbooks"
          className={({ isActive }) =>
            isActive ? "underline text-indigo-500" : ""
          }
        >
          All Books
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/addbooks"
          className={({ isActive }) =>
            isActive ? "underline text-indigo-500" : ""
          }
        >
          Add Books
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/borrowbooks"
          className={({ isActive }) =>
            isActive ? "underline text-indigo-500" : ""
          }
        >
          Borrowed Books
        </NavLink>
      </li>
    </>
  );
  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <div className="btn hidden lg:flex  btn-ghost text-xl">
            Library{" "}
            <motion.spam
              animate={{
                color: [
                  "#c1121f",
                  "#ffb703",
                  "#48cae4",
                  "#003566",
                  "#ff8fa3",
                  "#e63946",
                  "#390099",
                ],
                trabsition: { duration: 20, repeat: Infinity },
              }}
            >
              {" "}
              management{" "}
            </motion.spam>{" "}
            System
          </div>
          <img className="w-20 rounded-4xl lg:hidden" src={logo} alt="" />
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>
        <div className="navbar-end">
          {user && (
            <div className="relative w-20  group overflow-hidden rounded-full ">
              <img
                className="w-12 rounded-4xl mr-5 transition-opacity duration-300 group-hover:opacity-0 "
                src={user.photoURL}
                alt=""
              />
              <div className="absolute inset-0 bg-black bg-opacity-70 text-white flex flex-col justify-center items-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-2">
                <p className="text-sm font-semibold">{user.displayName}</p>
              </div>
            </div>
          )}

          {user ? (
            <button onClick={handleLogout} className="btn btn-sm">
              Logout
            </button>
          ) : (
            <Link to="/login">
              <button className="btn btn-sm">Login</button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
