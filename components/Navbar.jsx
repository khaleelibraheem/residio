"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Sun, Moon, User } from "lucide-react";

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const links = ["Home", "Properties", "About", "Contact"];

  return (
    <div>
      {/* Mobile Nav */}
      <nav className="sticky md:hidden top-0 z-50 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl max-w-7xl mx-auto px-4 py-3 transition-colors duration-300">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="font-bold text-2xl text-white">Residio</div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-slate-100/20 text-white transition-colors duration-200"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Animated Mobile Menu */}
        <div
          className={`flex flex-col items-center transition-all duration-300 ease-in-out overflow-hidden ${
            mobileOpen
              ? "max-h-96 opacity-100 translate-y-0 py-4"
              : "max-h-0 opacity-0 -translate-y-4 pointer-events-none"
          }`}
        >
          {links.map((link) => (
            <Link
              key={link}
              href="#"
              className={`py-2 px-5 text-[16px] rounded-3xl w-10/12 text-center transition-colors duration-200 ${
                active === link
                  ? "bg-slate-100/20 text-white font-semibold"
                  : "text-white hover:bg-slate-100/20"
              }`}
              onClick={() => {
                setActive(link);
                setMobileOpen(false);
              }}
            >
              {link}
            </Link>
          ))}
          <Link
            href="#"
            className="text-sm bg-white text-black rounded-3xl py-2 px-6 font-medium hover:bg-slate-200 transition-colors duration-200"
          >
            List Property
          </Link>
        </div>
      </nav>

      {/* Desktop Nav */}
      <nav className="sticky hidden top-0 z-50 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl max-w-7xl mx-auto md:flex items-center justify-between px-4 py-3 transition-colors duration-300">
        {/* Logo */}
        <div className="font-bold text-2xl text-white">Residio</div>

        <div className="hidden md:flex gap-2">
          {links.map((link) => (
            <Link
              key={link}
              href="#"
              className={`py-2 px-5 text-sm rounded-3xl transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                active === link
                  ? "bg-slate-100/20 text-white font-semibold"
                  : "text-white hover:bg-slate-100/20 hover:text-white"
              }`}
              onClick={() => setActive(link)}
            >
              {link}
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="hidden md:flex gap-6 items-center">
          <Link
            href="#"
            className="text-sm bg-white text-black rounded-3xl py-2 px-6 font-medium hover:bg-slate-200 transition-colors duration-200"
          >
            List Property
          </Link>
          <button
            className="p-2 rounded-full cursor-pointer hover:bg-slate-100/20 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
          >
            <User className="w-5 h-5 text-white" />
          </button>
        </div>
      </nav>
    </div>
  );
}
