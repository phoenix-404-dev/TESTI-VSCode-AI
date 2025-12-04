"use client"

import { useAuthStore } from "@/store/authStore"
import Link from "next/link"

export default function Profile() {
  const { user } = useAuthStore()

  if (!user) {
    return (
      <div className="p-8 text-center">
        <p>Please log in to view your profile</p>
        <Link href="/login" className="text-facebook">
          Go to login
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {/* Cover Photo */}
        <div className="h-64 bg-gradient-to-r from-facebook to-blue-400"></div>

        {/* Profile Section */}
        <div className="px-6 pb-6">
          <div className="flex flex-col md:flex-row gap-6 -mt-20 mb-6">
            <img src={user.avatar || "/default-avatar.png"} alt={user.name} className="w-32 h-32 rounded-full border-4 border-white object-cover" />
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
              <p className="text-gray-600">{user.email}</p>
              <p className="text-gray-500 text-sm mt-2">Member since {new Date(user.email).getFullYear()}</p>
              <button className="mt-4 bg-facebook text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition">Edit Profile</button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 py-6 border-t border-gray-200">
            <div className="text-center">
              <p className="text-2xl font-bold text-facebook">0</p>
              <p className="text-gray-600 text-sm">Posts</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-facebook">0</p>
              <p className="text-gray-600 text-sm">Friends</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-facebook">0</p>
              <p className="text-gray-600 text-sm">Followers</p>
            </div>
          </div>

          {/* Bio Section */}
          <div className="py-6 border-t border-gray-200">
            <h2 className="text-xl font-bold mb-4">About</h2>
            <p className="text-gray-700">{user.email}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
