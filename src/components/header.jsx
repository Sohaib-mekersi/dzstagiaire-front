// import React, { useState } from "react";
  import { Link, useLocation } from 'react-router-dom';
import { FaChevronDown } from 'react-icons/fa';
import logo from '../assets/logo.png';
import '../index.css';
import { useState } from 'react';

function Header() {
  const location = useLocation();
  const current = location.pathname;
  const [signupOpen, setSignupOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 px-20 py-4 bg-white shadow-sm">
        <div className="container mx-auto flex items-center justify-between px-4 md:px-8">
          <Link to="/" className="flex items-center space-x-3 cursor-pointer">
            <img src={logo} alt="logo" className="h-10" />
          </Link>
          <div className="flex items-center space-x-15">
            <ul className="flex items-center  space-x-15 text-lg">
              <li>
                <Link
                  to="/"
                  className="transition hover:text-[#2563eb] font-semibold underline-animated"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="transition hover:text-[#2563eb] font-semibold underline-animated"
                >
                  About us
                </Link>
              </li>
            </ul>
            <Link to="/login">
              <button
                className={`flex items-center space-x-2 font-semibold px-5 py-2 rounded-xl cursor-pointer 
              ${
                current === '/login'
                  ? 'bg-[#2563eb] text-white hover:bg-[#2451b7] hover:text-white'
                  : 'bg-white text-[#2563eb] border border-[#2563eb] hover:text-[#2451b7] hover:border-[#2451b7]'
              }
              `}
              >
                <span>Log in</span>
                {/* <FaChevronDown className="text-sm " /> */}
              </button>
            </Link>

            {/* SIGNUP BUTTON */}
            <div className="relative">
              <button
                onClick={() => setSignupOpen(!signupOpen)}
                className={`flex items-center space-x-2 font-semibold px-5 py-2 rounded-xl cursor-pointer 
                ${
                  current === '/signupstudent' || current === '/signupcompany'
                    ? 'bg-[#2563eb] text-white hover:bg-[#2451b7] hover:text-white'
                    : 'bg-white text-[#2563eb] border border-[#2563eb] hover:text-[#2451b7] hover:border-[#2451b7]'
                }`}
              >
                <span>Sign Up</span>
                <FaChevronDown className="text-sm" />
              </button>

              {/* Dropdown menu */}
              {signupOpen && (
                <div className="absolute w-[100%] mt-0 w-40 bg-white shadow-lg rounded-xl border border-gray-200 overflow-hidden z-50">
                  <Link
                    to="/signupcompany"
                    className="block px-4 py-2 hover:bg-gray-100 text-[#0a66c2]"
                    onClick={() => setSignupOpen(false)}
                  >
                    Company
                  </Link>
                  <Link
                    to="/signupstudent"
                    className="block px-4 py-2 hover:bg-gray-100 text-[#0a66c2]"
                    onClick={() => setSignupOpen(false)}
                  >
                    Student
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Header;
