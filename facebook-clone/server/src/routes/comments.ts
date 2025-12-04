import express, { Request, Response } from "express"

const router = express.Router()

// Mock comments database
const comments: Record<string, any> = {}

// Get comments for a post
router.get("/:postId", (req: Request, res: Response) => {
  try {
    const postComments = Object.values(comments)
      .filter((c: any) => c.postId === req.params.postId)
      .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    res.json(postComments)
  } catch (error) {
    res.status(500).json({ message: "Server error" })
  }
})

// Add comment
router.post("/:postId", (req: Request, res: Response) => {
  try {
    const { content, authorId, authorName } = req.body

    const newComment = {
      id: Date.now().toString(),
      postId: req.params.postId,
      author: {
        id: authorId,
        name: authorName,
      },
      content,
      createdAt: new Date().toISOString(),
      likes: 0,
    }

    comments[newComment.id] = newComment

    res.status(201).json(newComment)
  } catch (error) {
    res.status(500).json({ message: "Server error" })
  }
})

export default router
