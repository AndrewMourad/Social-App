import React, { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext";

export default function Navbar() {
  let { userToken, setuserToken, userData } = useContext(AuthContext);
  const [isOpen, setisOpen] = useState(false);
  let navigate = useNavigate();

  function logOut() {
    localStorage.removeItem("token");
    setuserToken(null);
    navigate("/");
  }

  function toggleNav() {
    setisOpen(!isOpen);
  }
  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 font-space text-sm font-medium transition-colors ${
      isActive
        ? "bg-yellow text-main border-2 border-black shadow-hard-sm"
        : "text-white hover:bg-yellow hover:text-main border-2 border-transparent"
    }`;

  return (
    <nav className="bg-main w-full border-b-4 border-white sticky top-0 z-50">
      <div className="max-w-7xl flex flex-wrap md:flex-nowrap md:gap-10 items-center justify-between mx-auto p-4">
        {/* Logo */}
        <a href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
          <span className="self-center text-xl font-extrabold whitespace-nowrap text-white font-syne">
            SOCIAL APP
          </span>
        </a>

        {/* Mobile toggle */}
        <button
          onClick={toggleNav}
          data-collapse-toggle="navbar-default"
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-white md:hidden border-2 border-black focus:outline-none focus:ring-2 focus:ring-blue"
          aria-controls="navbar-default"
          aria-expanded={isOpen}
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="w-6 h-6"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width={24}
            height={24}
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth={2}
              d="M5 7h14M5 12h14M5 17h14"
            />
          </svg>
        </button>

        {/* Links */}
        <div
          className={`${!isOpen && "hidden"} w-full md:flex md:justify-between md:items-center font-space`}
          id="navbar-default"
        >
          <ul className="flex flex-col p-4 md:p-0 mt-4 md:flex-row md:gap-1 md:mt-0">
            {userToken !== null && (
              <>
                <li>
                  <NavLink to="/home" className={navLinkClass}>
                    Home
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/profile" className={navLinkClass}>
                    Profile
                  </NavLink>
                </li>
              </>
            )}
          </ul>
          <ul className="flex flex-col gap-3 p-4 md:p-0 mt-4 md:flex-row md:items-center md:mt-0">
            {userToken == null ? (
              <>
                <li>
                  <NavLink
                    to="/"
                    className="interactive-on-dark inline-block px-5 py-2 bg-yellow text-black font-space font-bold text-sm"
                  >
                    Login
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/register"
                    className="interactive-on-dark inline-block px-5 py-2 bg-pink text-black font-space font-bold text-sm"
                  >
                    Sign Up
                  </NavLink>
                </li>
              </>
            ) : (
              <li>
                <button
                  onClick={logOut}
                  className="interactive inline-block px-5 py-2 bg-white text-black font-space font-bold text-sm"
                >
                  Log Out
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
