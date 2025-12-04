import express, { Request, Response } from "express"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"

const router = express.Router()

// Mock user database
const users: Record<string, any> = {}

// Register
router.post("/register", async (req: Request, res: Response) => {
  try {
    const { email, password, name } = req.body

    if (users[email]) {
      return res.status(400).json({ message: "User already exists" })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const newUser = {
      id: Date.now().toString(),
      email,
      name,
      password: hashedPassword,
      createdAt: new Date(),
    }

    users[email] = newUser

    const token = jwt.sign({ userId: newUser.id, email }, process.env.JWT_SECRET || "secret", { expiresIn: "7d" })

    res.json({
      token,
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
      },
    })
  } catch (error) {
    res.status(500).json({ message: "Server error" })
  }
})

// Login
router.post("/login", async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body

    const user = users[email]

    if (!user) {
      return res.status(400).json({ message: "User not found" })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid password" })
    }

    const token = jwt.sign({ userId: user.id, email }, process.env.JWT_SECRET || "secret", { expiresIn: "7d" })

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    })
  } catch (error) {
    res.status(500).json({ message: "Server error" })
  }
})

// Get user profile
router.get("/:userId", (req: Request, res: Response) => {
  try {
    const user = Object.values(users).find((u: any) => u.id === req.params.userId)

    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    res.json({
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt,
    })
  } catch (error) {
    res.status(500).json({ message: "Server error" })
  }
})

export default router
