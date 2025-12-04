# SocialHub - Facebook Clone

A modern social media application built with **Next.js**, **React**, **TypeScript**, and **Node.js**.

## Features

✨ **Core Features:**
- User authentication (Sign up, Login, Logout)
- Create, read, and delete posts
- Like posts in real-time
- Comment on posts
- Friend suggestions
- User profiles
- Responsive design (Mobile-first)

🎯 **Tech Stack:**
- **Frontend:** Next.js 14, React 18, TypeScript, Tailwind CSS, Zustand
- **Backend:** Node.js, Express, TypeScript
- **State Management:** Zustand
- **Styling:** Tailwind CSS
- **HTTP Client:** Axios
- **Authentication:** JWT

## Project Structure

```
facebook-clone/
├── client/                 # Next.js Frontend
│   ├── src/
│   │   ├── app/           # Next.js App Router pages
│   │   │   ├── page.tsx   # Home/Landing page
│   │   │   ├── login/     # Login page
│   │   │   ├── signup/    # Signup page
│   │   │   └── feed/      # Main feed
│   │   ├── components/    # React components
│   │   │   ├── Header.tsx
│   │   │   ├── PostCard.tsx
│   │   │   └── CreatePost.tsx
│   │   ├── store/         # Zustand stores
│   │   │   ├── authStore.ts
│   │   │   └── postStore.ts
│   │   └── lib/           # Utility functions
│   │       └── api.ts     # Axios client
│   └── package.json
│
├── server/                # Node.js Express Backend
│   ├── src/
│   │   ├── index.ts       # Server entry point
│   │   └── routes/        # API routes
│   │       ├── users.ts   # User auth & profile
│   │       ├── posts.ts   # Post CRUD operations
│   │       └── comments.ts # Comment management
│   └── package.json
│
├── package.json           # Root package.json
└── README.md             # This file
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   cd facebook-clone
   ```

2. **Install dependencies**
   
   ```bash
   # Root dependencies
   npm install

   # Frontend dependencies
   cd client
   npm install
   cd ..

   # Backend dependencies
   cd server
   npm install
   cd ..
   ```

3. **Setup Environment Variables**

   Create `.env.local` in the `client` folder:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:3001/api
   ```

   Create `.env` in the `server` folder:
   ```
   PORT=3001
   JWT_SECRET=your_jwt_secret_key_here
   NODE_ENV=development
   ```

### Running the Application

**Development Mode (both client and server):**
```bash
npm run dev
```

This will start:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:3001`

**Frontend Only:**
```bash
npm run dev:client
```

**Backend Only:**
```bash
npm run dev:server
```

## API Endpoints

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/:userId` - Get user profile

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create new post
- `DELETE /api/posts/:postId` - Delete post
- `POST /api/posts/:postId/like` - Like a post

### Comments
- `GET /api/comments/:postId` - Get post comments
- `POST /api/comments/:postId` - Add comment to post

## Usage

### Creating a Post
1. Navigate to `/feed` (requires login)
2. Type your message in the "What's on your mind?" box
3. Click "Post" button

### Liking a Post
- Click the heart icon on any post to like it

### Viewing Profile
- Click on any user avatar or navigate to `/profile`

## Building for Production

### Build Frontend:
```bash
npm run build:client
```

### Build Backend:
```bash
npm run build:server
```

### Build Both:
```bash
npm run build
```

### Start Production Server:
```bash
npm start
```

## Features to Add (Future Enhancement)

- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Real-time notifications with WebSockets
- [ ] Image upload functionality
- [ ] Advanced search
- [ ] Direct messaging
- [ ] Follow/Unfollow system
- [ ] News feed algorithm
- [ ] User verification
- [ ] Block/Report user functionality
- [ ] Dark mode
- [ ] Analytics dashboard

## Contributing

Feel free to fork this project and submit pull requests for any improvements.

## License

MIT License - Feel free to use this project for personal or commercial purposes.

## Support

For issues or questions, please open an issue in the repository.

---

**Happy Coding! 🚀**

Built with ❤️ by Ahmed
