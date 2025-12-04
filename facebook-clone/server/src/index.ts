import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import usersRouter from "./routes/users"
import postsRouter from "./routes/posts"
import commentsRouter from "./routes/comments"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use("/api/users", usersRouter)
app.use("/api/posts", postsRouter)
app.use("/api/comments", commentsRouter)

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "Server is running" })
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
