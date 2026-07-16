"use client";
import navLinks from "../navbar/Navdata";
import { ModeToggle } from "./ModeToggle";

import { Bell, Menu, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";
import MobileNav from "./MobileNav";
import { ProfileIcon } from "./Profile";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const isLoggedIn: boolean = false;
  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b backdrop-blur-lg bg-white/20 dark:bg-black/60">
        <div className="mx-auto flex h-15 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="text-lg sm:text-xl lg:text-2xl font-bold tracking-tight"
          >
            <Logo />
          </Link>

          <nav className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative font-medium text-xl hover:text-amber-400 transition group"
              >
                {link.name}
                <span className="absolute left-1/2 -bottom-1.5 h-1 w-0 bg-amber-500 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            {isLoggedIn ? (
              <ProfileIcon />
            ) : (
              <button
                onClick={() => router.push("/login")}
                className="bg-blue-500 text-white px-2 py-1.5 md:px-3 md:py-1 text-sm  md:text-base rounded-md hover:bg-blue-600 cursor-pointer transition"
              >
                Login
              </button>
            )}
            <ModeToggle />
            <div className="border relative border-gray-200 dark:border-gray-800  p-1.5  rounded-full">
              <Bell className="h-5 w-5  active:fill-blue-500" />
              <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                2
              </span>
            </div>

            <button
              onClick={() => setOpen(!open)}
              className="md:hidden flex items-center justify-center cursor-pointer rounded-md border shadow-2xl border-black/15 dark:border-gray-800 p-1.5 py-1.5"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {open && <MobileNav onClose={() => setOpen(false)} />}
    </>
  );
}
