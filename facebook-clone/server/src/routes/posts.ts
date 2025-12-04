import express, { Request, Response } from "express"

const router = express.Router()

// Mock posts database
const posts: Record<string, any> = {}

// Get all posts
router.get("/", (req: Request, res: Response) => {
  try {
    const allPosts = Object.values(posts).sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    res.json(allPosts)
  } catch (error) {
    res.status(500).json({ message: "Server error" })
  }
})

// Create post
router.post("/", (req: Request, res: Response) => {
  try {
    const { content, image, authorId, authorName, authorAvatar } = req.body

    const newPost = {
      id: Date.now().toString(),
      author: {
        id: authorId,
        name: authorName,
        avatar: authorAvatar,
      },
      content,
      image,
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: 0,
    }

    posts[newPost.id] = newPost

    res.status(201).json(newPost)
  } catch (error) {
    res.status(500).json({ message: "Server error" })
  }
})

// Delete post
router.delete("/:postId", (req: Request, res: Response) => {
  try {
    if (!posts[req.params.postId]) {
      return res.status(404).json({ message: "Post not found" })
    }

    delete posts[req.params.postId]
    res.json({ message: "Post deleted" })
  } catch (error) {
    res.status(500).json({ message: "Server error" })
  }
})

// Like post
router.post("/:postId/like", (req: Request, res: Response) => {
  try {
    const post = posts[req.params.postId]

    if (!post) {
      return res.status(404).json({ message: "Post not found" })
    }

    post.likes += 1
    res.json(post)
  } catch (error) {
    res.status(500).json({ message: "Server error" })
  }
})

export default router
