"use client"

import { Post, usePostStore } from "@/store/postStore"
import { FiHeart, FiMessageCircle, FiShare } from "react-icons/fi"
import { FaHeart } from "react-icons/fa"
import { formatDistanceToNow } from "date-fns"

interface PostCardProps {
  post: Post
}

export default function PostCard({ post }: PostCardProps) {
  const { likePost } = usePostStore()

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4">
      <div className="flex items-center gap-3 mb-4">
        <img
          src={post.author.avatar || "/default-avatar.png"}
          alt={post.author.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h3 className="font-semibold text-gray-900">{post.author.name}</h3>
          <p className="text-sm text-gray-500">{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</p>
        </div>
      </div>

      <p className="text-gray-900 mb-4">{post.content}</p>

      {post.image && <img src={post.image} alt="Post content" className="w-full rounded-lg mb-4 max-h-96 object-cover" />}

      <div className="flex justify-between border-t pt-3 text-gray-600">
        <button
          onClick={() => likePost(post.id)}
          className="flex items-center gap-2 hover:text-facebook flex-1 justify-center py-2 hover:bg-gray-100 rounded transition"
        >
          {post.liked ? <FaHeart className="text-red-500" /> : <FiHeart />}
          <span>{post.likes}</span>
        </button>
        <button className="flex items-center gap-2 hover:text-facebook flex-1 justify-center py-2 hover:bg-gray-100 rounded transition">
          <FiMessageCircle />
          <span>{post.comments}</span>
        </button>
        <button className="flex items-center gap-2 hover:text-facebook flex-1 justify-center py-2 hover:bg-gray-100 rounded transition">
          <FiShare />
          <span>Share</span>
        </button>
      </div>
    </div>
  )
}
