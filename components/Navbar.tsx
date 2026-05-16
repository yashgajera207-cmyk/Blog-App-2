"use client";

import Link from "next/link";
import {
  Search,
  Bell,
  Menu,
  X,
  Sparkles,
} from "lucide-react";

import { useState } from "react";

export default function Navbar() {
  const [mobileMenu, setMobileMenu] =
    useState(false);

  const navLinks = [
    {
      name: "Home",
      href: "/",
    },
    {
      name: "Articles",
      href: "/",
    },
    {
      name: "Technology",
      href: "/",
    },
    {
      name: "AI",
      href: "/",
    },
    {
      name: "Startup",
      href: "/",
    },
  ];

  return (
    <header className="sticky top-0 z-50">
      
      {/* BACKDROP */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-2xl border-b border-white/5" />

      {/* NAVBAR */}
      <nav className="relative max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* LEFT */}
        <div className="flex items-center gap-14">
          
          {/* LOGO */}
          <Link
            href="/"
            className="group flex items-center gap-3"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Sparkles
                className="text-white"
                size={22}
              />
            </div>

            <div>
              <h1 className="text-2xl font-black tracking-tight">
                BlogSpace
              </h1>

              <p className="text-xs text-zinc-500 -mt-1">
                Modern Blog Platform
              </p>
            </div>
          </Link>

          {/* DESKTOP NAV */}
          <div className="hidden lg:flex items-center gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="relative px-5 py-3 rounded-2xl text-zinc-300 hover:text-white hover:bg-white/5 transition duration-300 group"
              >
                {item.name}

                <span className="absolute left-5 bottom-2 w-0 h-[2px] bg-blue-500 group-hover:w-[50%] transition-all duration-300" />
              </Link>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="hidden md:flex items-center gap-4">
          
          {/* SEARCH */}
          <button className="w-12 h-12 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-blue-500 hover:bg-blue-600/10 transition flex items-center justify-center">
            <Search size={20} />
          </button>

          {/* NOTIFICATION */}
          <button className="relative w-12 h-12 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-purple-500 hover:bg-purple-600/10 transition flex items-center justify-center">
            <Bell size={20} />

            <span className="absolute top-3 right-3 w-2 h-2 rounded-full bg-red-500" />
          </button>

          {/* SUBSCRIBE BUTTON */}
          <button className="group relative overflow-hidden px-7 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 font-semibold hover:scale-105 transition duration-300 shadow-xl shadow-blue-500/20">
            
            <span className="relative z-10">
              Subscribe
            </span>

            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition" />
          </button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() =>
            setMobileMenu(!mobileMenu)
          }
          className="lg:hidden w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center"
        >
          {mobileMenu ? (
            <X size={24} />
          ) : (
            <Menu size={24} />
          )}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {mobileMenu && (
        <div className="lg:hidden border-t border-zinc-800 bg-black/95 backdrop-blur-2xl">
          
          <div className="px-6 py-8 flex flex-col gap-3">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() =>
                  setMobileMenu(false)
                }
                className="px-5 py-4 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-blue-500 hover:bg-blue-600/10 transition"
              >
                {item.name}
              </Link>
            ))}

            {/* MOBILE ACTIONS */}
            <div className="flex items-center gap-4 mt-4">
              
              <button className="flex-1 py-4 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center gap-3">
                <Search size={18} />
                Search
              </button>

              <button className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 font-semibold">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}