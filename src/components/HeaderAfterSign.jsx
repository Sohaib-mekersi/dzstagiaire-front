// import React, { useState } from "react";
import { Link } from 'react-router-dom';
import { FaChevronDown } from 'react-icons/fa';
import logo from '../assets/logo.png';
import '../index.css';

export default function HeaderAfterSign() {
  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 px-20 py-4 bg-white shadow-sm">
        <div className="container mx-auto flex items-center justify-between px-4 md:px-8">
          <Link to="company/profile" className="flex items-center space-x-3 cursor-pointer">
            <img src={logo} alt="logo" className="h-10" />
          </Link>
        </div>
      </nav>
    </>
  );
}
