import { create } from "zustand"

export interface Post {
  id: string
  author: {
    id: string
    name: string
    avatar?: string
  }
  content: string
  image?: string
  createdAt: string
  likes: number
  comments: number
  liked?: boolean
}

interface PostStore {
  posts: Post[]
  setPosts: (posts: Post[]) => void
  addPost: (post: Post) => void
  removePost: (id: string) => void
  likePost: (id: string) => void
}

export const usePostStore = create<PostStore>((set) => ({
  posts: [],
  setPosts: (posts) => set({ posts }),
  addPost: (post) => set((state) => ({ posts: [post, ...state.posts] })),
  removePost: (id) => set((state) => ({ posts: state.posts.filter((p) => p.id !== id) })),
  likePost: (id) =>
    set((state) => ({
      posts: state.posts.map((p) =>
        p.id === id ? { ...p, likes: p.liked ? p.likes - 1 : p.likes + 1, liked: !p.liked } : p
      ),
    })),
}))
