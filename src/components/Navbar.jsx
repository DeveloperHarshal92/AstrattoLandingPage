import React, { useState } from "react";
import { Link } from "react-router-dom";
import arrow from "../assets/arrowOutward.svg";

const Navbar = () => {

  const [open, setOpen] = useState(false)
  return (
     <div className="w-full border-b-black border-b-2 text-black">

      <div className="h-[8vh] w-full flex items-center justify-between p-2 sm:p-1 gap-2 sm:gap-3 sm:ml-5">

        <div className="hidden sm:block text-center">
          <div className="flex gap-3 items-center text-sm font-bold">
            <Link className="mx-5 cursor-pointer" to="/service">Services</Link>
            <Link className="mx-5 cursor-pointer" to="/work">Work</Link>
            <Link className="mx-5 cursor-pointer" to="/about">About</Link>
          </div>
        </div>
        <div className="flex justify-center items-center gap-2 sm:w-200 sm:ml-40">
          <svg width="40" height="40" viewBox="0 0 60 60" fill="none">
            <circle cx="30" cy="30" r="26" stroke="#6A00FF" strokeWidth="3" />
            <circle cx="30" cy="30" r="12" fill="#6A00FF" />
            <path d="M18 38C22 42 38 42 42 38" stroke="#000" strokeWidth="3" strokeLinecap="round" />
            <circle cx="44" cy="16" r="3" fill="#6A00FF" />
          </svg>
          <h1 className="text-xl font-bold">Astratto</h1>
        </div>

        <div className="hidden sm:flex w-120 text-center gap-7 ml-40">
          <Link className="font-bold lg:pt-1.5 text-lg" to="/careers">Careers</Link>
          <div className="border-none lg:border-2 lg:border-black rounded-3xl p-2 hover:scale-105 transition">
            <button className="flex gap-1 font-bold">
              <Link to="/contactUs">Contact Us</Link>
              <img src={arrow} alt="" />
            </button>
          </div>
        </div>

        <div
          className="sm:hidden text-2xl font-bold cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </div>
      </div>

      <div
        className={`sm:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          open ? "max-h-75 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white border-t border-black flex flex-col items-center gap-4 py-5 text-lg font-semibold">
          <Link to="/service" onClick={() => setOpen(false)}>Services</Link>
          <Link to="/work" onClick={() => setOpen(false)}>Work</Link>
          <Link to="/about" onClick={() => setOpen(false)}>About</Link>
          <Link to="/careers" onClick={() => setOpen(false)}>Careers</Link>
          <button className="border-2 border-black rounded-3xl px-4 py-1">
            Contact Us
          </button>
        </div>
      </div>

    </div>
  );
};

export default Navbar;
