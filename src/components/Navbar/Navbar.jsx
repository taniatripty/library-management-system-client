import { use } from "react";
import { Link, NavLink } from "react-router";
import Swal from "sweetalert2";
import { Authcontex } from "../../Pages/Contex/Authcontex";
import './Navbar.css'

import logo from "../../assets/Library Book Store Logo Design.png";

import { motion } from "motion/react";
import { useTheme } from "../../hooks/Usetheme";
import useUserRole from "../../hooks/useUserRole";
const Navbar = () => {
  const { changeTheme, mode } = useTheme();
  const { user, logOut } = use(Authcontex);
  const{role}=useUserRole();
  console.log(user)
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
          to="/contact"
          className={({ isActive }) =>
            isActive ? "underline text-indigo-500" : ""
          }
        >
         Contact Us
        </NavLink>
      </li>
       <li>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "underline text-indigo-500" : ""
          }
        >
         About Us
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
   {
    user && <>
     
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
          to="/mybooks"
          className={({ isActive }) =>
            isActive ? "underline text-indigo-500" : ""
          }
        >
          My Posted Books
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

      {
        user && role=='admin' && <>
        <li>
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? "underline text-indigo-500" : ""
          }
        >
          DashBoard
        </NavLink>
      </li>
        
        </>
      }
    
    </>
   }

     
    </>
  );
  return (
    <div>
      <div className="navbar bg-gray-600  fixed-navbar ">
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
                trabsition: { duration: 15, repeat: Infinity },
              }}
            >
             
              management
            </motion.spam>
            System
          </div>
          <img className="w-12 rounded-4xl lg:hidden" src={logo} alt="" />
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>
        <div className="navbar-end">
              <button onClick={changeTheme} className="btn btn-ghost">
          {mode === "dark" ? (
            <svg
              className="swap-off h-10 w-10 fill-current"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
            </svg>
          ) : (
            <svg
              className="swap-on h-10 w-10 fill-current"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
            </svg>
          )}
        </button>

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
