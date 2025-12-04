"use client"

import { useState } from "react"
import { useAuthStore } from "@/store/authStore"
import { usePostStore } from "@/store/postStore"
import { FiImage } from "react-icons/fi"

export default function CreatePost() {
  const { user } = useAuthStore()
  const { addPost } = usePostStore()
  const [content, setContent] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim() || !user) return

    setIsSubmitting(true)
    try {
      const newPost = {
        id: Date.now().toString(),
        author: {
          id: user.id,
          name: user.name,
          avatar: user.avatar,
        },
        content,
        createdAt: new Date().toISOString(),
        likes: 0,
        comments: 0,
        liked: false,
      }
      addPost(newPost)
      setContent("")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!user) {
    return null
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4">
      <div className="flex items-center gap-3 mb-4">
        <img src={user.avatar || "/default-avatar.png"} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
        <form onSubmit={handleSubmit} className="flex-1 flex gap-2">
          <input
            type="text"
            placeholder="What's on your mind?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="flex-1 bg-gray-100 rounded-full px-4 py-2 outline-none focus:ring-2 focus:ring-facebook"
          />
          <button
            type="submit"
            disabled={!content.trim() || isSubmitting}
            className="bg-facebook text-white px-6 py-2 rounded-full hover:bg-blue-600 disabled:opacity-50 transition"
          >
            Post
          </button>
        </form>
      </div>
      <div className="flex items-center gap-4 text-gray-600 border-t pt-3">
        <button className="flex items-center gap-2 hover:text-facebook transition">
          <FiImage /> Photo/Video
        </button>
      </div>
    </div>
  )
}
