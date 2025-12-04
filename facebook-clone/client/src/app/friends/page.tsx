"use client"

import { useAuthStore } from "@/store/authStore"
import Link from "next/link"

const mockFriends = [
  { id: "1", name: "John Doe", avatar: "/default-avatar.png", mutualFriends: 5 },
  { id: "2", name: "Jane Smith", avatar: "/default-avatar.png", mutualFriends: 3 },
  { id: "3", name: "Mike Johnson", avatar: "/default-avatar.png", mutualFriends: 7 },
  { id: "4", name: "Sarah Williams", avatar: "/default-avatar.png", mutualFriends: 2 },
]

export default function Friends() {
  const { user } = useAuthStore()

  if (!user) {
    return (
      <div className="p-8 text-center">
        <p>Please log in to view friends</p>
        <Link href="/login" className="text-facebook">
          Go to login
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8">Friends</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockFriends.map((friend) => (
          <div key={friend.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
            <img src={friend.avatar} alt={friend.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg text-gray-900">{friend.name}</h3>
              <p className="text-gray-600 text-sm mb-4">{friend.mutualFriends} mutual friends</p>
              <div className="flex gap-2">
                <button className="flex-1 bg-facebook text-white py-2 rounded hover:bg-blue-600 transition text-sm">
                  Message
                </button>
                <button className="flex-1 border border-gray-300 text-gray-700 py-2 rounded hover:bg-gray-100 transition text-sm">
                  Unfriend
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {mockFriends.length === 0 && <p className="text-center text-gray-500 py-8">No friends yet. Add some friends to get started!</p>}
    </div>
  )
}
