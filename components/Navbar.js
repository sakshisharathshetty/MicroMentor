
"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { user, loading, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/mentors", label: "Find Mentors" },
    { href: "/dashboard", label: "My Bookings" },
    { href: "/chat", label: "Chat" },
  ];

  return (
    <nav className="relative border-b border-[#E5E7EB] bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link
          href="/"
          onClick={closeMenu}
          className="text-xl font-bold text-[#2563EB]"
        >
          Micro<span className="text-[#7C3AED]">mentor</span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-6 text-sm sm:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-[#2563EB]"
            >
              {link.label}
            </Link>
          ))}

          {loading ? (
            <span className="text-[#6B7280]">…</span>
          ) : user ? (
            <>
              <span className="text-[#6B7280]">
                Hi, {user.name}
              </span>
              <button
                onClick={logout}
                className="font-medium text-[#DC2626] hover:underline"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-lg bg-[#2563EB] px-4 py-2 font-medium text-white hover:bg-[#1D4ED8]"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="rounded-lg p-2 text-2xl text-[#2563EB] hover:bg-gray-100 sm:hidden"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="border-t border-[#E5E7EB] bg-white px-4 py-4 sm:hidden">
          <div className="flex flex-col gap-4 text-sm">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="hover:text-[#2563EB]"
              >
                {link.label}
              </Link>
            ))}

            {loading ? (
              <span className="text-[#6B7280]">Loading...</span>
            ) : user ? (
              <>
                <span className="text-[#6B7280]">
                  Hi, {user.name}
                </span>
                <button
                  onClick={() => {
                    closeMenu();
                    logout();
                  }}
                  className="text-left font-medium text-[#DC2626]"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/login"
                onClick={closeMenu}
                className="w-fit rounded-lg bg-[#2563EB] px-4 py-2 font-medium text-white"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
