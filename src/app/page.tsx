"use client";
import { useState } from "react";
import { Menu, X, Instagram, Twitter, Music } from "lucide-react";

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-purple-50 text-black flex flex-col">
      {/* Top Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-purple-800">
        <div className="flex items-center gap-4">
          <button
            onClick={() => window.open("https://www.instagram.com", "_blank")}
            className="flex items-center gap-2 hover:text-pink-400 transition"
          >
            <Instagram className="w-5 h-5" />
            <span>Instagram</span>
          </button>

          <button
            onClick={() => window.open("https://www.tiktok.com", "_blank")}
            className="flex items-center gap-2 hover:text-purple-400 transition"
          >
            <Music className="w-5 h-5" />
            <span>TikTok</span>
          </button>

          <button
            onClick={() => window.open("https://www.twitter.com", "_blank")}
            className="flex items-center gap-2 hover:text-blue-400 transition"
          >
            <Twitter className="w-5 h-5" />
            <span>Twitter</span>
          </button>
        </div>

        {/* Menu Button */}
        <button onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Sidebar Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-purple-900 p-6 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <h2 className="text-xl font-bold mb-4 border-b border-purple-700 pb-2">
          Menu
        </h2>
        <ul className="space-y-3">
          <li>
            <a
              href="https://www.instagram.com"
              target="_blank"
              className="block hover:text-pink-400"
            >
              Instagram
            </a>
          </li>
          <li>
            <a
              href="https://www.tiktok.com"
              target="_blank"
              className="block hover:text-purple-400"
            >
              TikTok
            </a>
          </li>
          <li>
            <a
              href="https://www.twitter.com"
              target="_blank"
              className="block hover:text-blue-400"
            >
              Twitter
            </a>
          </li>
        </ul>
      </div>

      {/* Page Content */}
      <main className="flex-1 flex items-center justify-center">
        <h1 className="text-3xl font-semibold text-purple-300">
          Welcome to My App 🎧
        </h1>
      </main>
    </div>
  );
}
