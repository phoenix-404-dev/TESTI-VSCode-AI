"use client"

import Link from "next/link"
import { useAuthStore } from "@/store/authStore"
import { FiLogOut, FiMenu } from "react-icons/fi"
import { useState } from "react"

export default function Header() {
  const { user, logout } = useAuthStore()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-facebook">
          SocialHub
        </Link>

        <nav className="hidden md:flex gap-6">
          {user ? (
            <>
              <Link href="/feed" className="text-gray-700 hover:text-facebook">
                Feed
              </Link>
              <Link href="/friends" className="text-gray-700 hover:text-facebook">
                Friends
              </Link>
              <Link href="/profile" className="text-gray-700 hover:text-facebook">
                Profile
              </Link>
              <button
                onClick={() => {
                  logout()
                  window.location.href = "/login"
                }}
                className="flex items-center gap-2 text-gray-700 hover:text-red-600"
              >
                <FiLogOut /> Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-gray-700 hover:text-facebook">
                Login
              </Link>
              <Link href="/signup" className="bg-facebook text-white px-4 py-2 rounded hover:bg-blue-600">
                Sign Up
              </Link>
            </>
          )}
        </nav>

        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          <FiMenu size={24} />
        </button>

        {menuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white border-t flex flex-col gap-2 p-4 md:hidden">
            {user ? (
              <>
                <Link href="/feed" className="text-gray-700 hover:text-facebook py-2">
                  Feed
                </Link>
                <Link href="/friends" className="text-gray-700 hover:text-facebook py-2">
                  Friends
                </Link>
                <Link href="/profile" className="text-gray-700 hover:text-facebook py-2">
                  Profile
                </Link>
                <button
                  onClick={() => {
                    logout()
                    window.location.href = "/login"
                  }}
                  className="flex items-center gap-2 text-gray-700 hover:text-red-600 py-2"
                >
                  <FiLogOut /> Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-gray-700 hover:text-facebook py-2">
                  Login
                </Link>
                <Link href="/signup" className="bg-facebook text-white px-4 py-2 rounded hover:bg-blue-600">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  )
}
