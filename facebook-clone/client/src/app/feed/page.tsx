"use client"

import { useEffect } from "react"
import { useAuthStore } from "@/store/authStore"
import { usePostStore } from "@/store/postStore"
import CreatePost from "@/components/CreatePost"
import PostCard from "@/components/PostCard"
import Link from "next/link"

export default function Feed() {
  const { user } = useAuthStore()
  const { posts } = usePostStore()

  useEffect(() => {
    if (!user) {
      window.location.href = "/login"
    }
  }, [user])

  if (!user) {
    return <div className="p-4">Redirecting...</div>
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-4 px-4">
      {/* Sidebar */}
      <div className="hidden md:block">
        <div className="bg-white rounded-lg shadow-md p-4 sticky top-20">
          <div className="flex flex-col gap-2">
            <Link href="/profile" className="text-gray-700 hover:text-facebook py-2 px-4 rounded hover:bg-gray-100 transition">
              👤 My Profile
            </Link>
            <Link href="/friends" className="text-gray-700 hover:text-facebook py-2 px-4 rounded hover:bg-gray-100 transition">
              👥 Friends
            </Link>
            <button className="text-gray-700 hover:text-facebook py-2 px-4 rounded hover:bg-gray-100 transition text-left">
              🎯 Groups
            </button>
            <button className="text-gray-700 hover:text-facebook py-2 px-4 rounded hover:bg-gray-100 transition text-left">
              🎬 Events
            </button>
          </div>
        </div>
      </div>

      {/* Main Feed */}
      <div>
        <CreatePost />
        {posts.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-500">
            <p>No posts yet. Start by creating one!</p>
          </div>
        ) : (
          posts.map((post) => <PostCard key={post.id} post={post} />)
        )}
      </div>

      {/* Right Sidebar */}
      <div className="hidden md:block">
        <div className="bg-white rounded-lg shadow-md p-4 sticky top-20">
          <h2 className="font-bold text-lg mb-4">Suggested For You</h2>
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">John Doe</span>
              <button className="text-facebook text-sm font-semibold hover:underline">Add Friend</button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Jane Smith</span>
              <button className="text-facebook text-sm font-semibold hover:underline">Add Friend</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
