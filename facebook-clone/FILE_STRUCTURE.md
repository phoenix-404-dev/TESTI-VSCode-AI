# 📁 Complete Project Structure

## Full Directory Tree

```
facebook-clone/
│
├── 📄 Documentation & Config Files
│   ├── INDEX.md ........................ 📚 Documentation index (START HERE!)
│   ├── README.md ....................... Complete project documentation
│   ├── SETUP.md ........................ Installation & setup guide
│   ├── PROJECT_SUMMARY.md ............. What's been created
│   ├── QUICK_REFERENCE.md ............. Quick lookup guide
│   ├── TESTING.md ..................... Testing & QA guide
│   ├── TROUBLESHOOTING.md ............. Problem solving
│   ├── package.json ................... Root dependencies
│   ├── .gitignore ..................... Git ignore rules
│   └── install.js ..................... Setup automation script
│
│
├── 📁 CLIENT (Frontend - Next.js)
│   │
│   ├── package.json ................... Frontend dependencies
│   ├── package-lock.json .............. Dependency lock file
│   ├── tsconfig.json .................. TypeScript configuration
│   ├── tailwind.config.ts ............. Tailwind CSS config
│   ├── postcss.config.js .............. PostCSS config
│   ├── next.config.js ................. Next.js configuration
│   ├── .env.example ................... Environment template
│   ├── .env.local ..................... Environment variables (created on setup)
│   │
│   └── 📁 src/
│       ├── globals.css ............... Global styles & Tailwind imports
│       │
│       ├── 📁 app/ ................... Next.js Pages (App Router)
│       │   ├── layout.tsx ........... Root layout wrapper
│       │   ├── page.tsx ............ Home/Landing page
│       │   │
│       │   ├── 📁 login/
│       │   │   └── page.tsx ........ Login page
│       │   │       - Email/password input
│       │   │       - Form validation
│       │   │       - API integration
│       │   │       - Token storage
│       │   │
│       │   ├── 📁 signup/
│       │   │   └── page.tsx ........ Sign up page
│       │   │       - Name input
│       │   │       - Email registration
│       │   │       - Password validation
│       │   │       - Confirm password
│       │   │
│       │   ├── 📁 feed/
│       │   │   └── page.tsx ........ Main feed page
│       │   │       - Create post form
│       │   │       - Posts display
│       │   │       - Left sidebar
│       │   │       - Right suggestions
│       │   │
│       │   ├── 📁 profile/
│       │   │   └── page.tsx ........ User profile page
│       │   │       - User info
│       │   │       - Cover photo
│       │   │       - Statistics
│       │   │       - User bio
│       │   │
│       │   └── 📁 friends/
│       │       └── page.tsx ........ Friends list page
│       │           - Friends grid
│       │           - Friend cards
│       │           - Add/remove actions
│       │           - Mutual friends count
│       │
│       ├── 📁 components/ ........... React Components
│       │   ├── Header.tsx ......... Navigation header
│       │   │   - Logo & branding
│       │   │   - Navigation links
│       │   │   - Mobile hamburger menu
│       │   │   - User logout
│       │   │
│       │   ├── PostCard.tsx ........ Post display component
│       │   │   - User avatar & name
│       │   │   - Post content
│       │   │   - Post timestamp
│       │   │   - Like button
│       │   │   - Comment button
│       │   │   - Share button
│       │   │
│       │   └── CreatePost.tsx ....... Post creation form
│       │       - User avatar
│       │       - Text input
│       │       - Post button
│       │       - Photo/video button
│       │
│       ├── 📁 store/ ................ State Management (Zustand)
│       │   ├── authStore.ts ....... Authentication state
│       │   │   - Current user info
│       │   │   - Login status
│       │   │   - Loading state
│       │   │   - Logout action
│       │   │
│       │   └── postStore.ts ....... Posts state
│       │       - All posts array
│       │       - Add/remove posts
│       │       - Like post action
│       │       - Post data management
│       │
│       └── 📁 lib/ ................. Utilities & Helpers
│           ├── api.ts ............. Axios HTTP client
│           │   - Base URL configuration
│           │   - Authorization headers
│           │   - Token injection
│           │   - Interceptors
│           │
│           └── (utilities folder)
│
│
├── 📁 SERVER (Backend - Node.js/Express)
│   │
│   ├── package.json ................... Backend dependencies
│   ├── package-lock.json .............. Dependency lock file
│   ├── tsconfig.json .................. TypeScript configuration
│   ├── .env.example ................... Environment template
│   ├── .env ........................... Environment variables (created on setup)
│   │
│   └── 📁 src/
│       ├── index.ts ................... Server entry point
│       │   - Express app setup
│       │   - CORS configuration
│       │   - Middleware setup
│       │   - Route mounting
│       │   - Server startup
│       │
│       └── 📁 routes/ ................ API Endpoints
│           │
│           ├── users.ts ............. User endpoints
│           │   POST /api/users/register
│           │   └─ Register new user with email/password
│           │      - Hash password with bcrypt
│           │      - Create JWT token
│           │      - Return user data
│           │
│           │   POST /api/users/login
│           │   └─ Authenticate user
│           │      - Verify password
│           │      - Generate JWT token
│           │      - Return authenticated user
│           │
│           │   GET /api/users/:userId
│           │   └─ Get user profile
│           │      - Return user information
│           │      - Profile data
│           │
│           ├── posts.ts ............. Posts endpoints
│           │   GET /api/posts
│           │   └─ Get all posts
│           │      - Return posts array
│           │      - Sort by date
│           │
│           │   POST /api/posts
│           │   └─ Create new post
│           │      - Require authentication
│           │      - Store post data
│           │      - Return created post
│           │
│           │   DELETE /api/posts/:postId
│           │   └─ Delete post
│           │      - Verify ownership
│           │      - Remove from storage
│           │
│           │   POST /api/posts/:postId/like
│           │   └─ Like a post
│           │      - Increment like count
│           │      - Return updated post
│           │
│           └── comments.ts ........... Comments endpoints
│               GET /api/comments/:postId
│               └─ Get post comments
│                  - Filter by postId
│                  - Sort by date
│
│
├── 📁 dist/ (Generated after build)
│   ├── client/.next .................. Next.js build output
│   └── server/dist/ .................. Compiled TypeScript
│
│
└── 📁 node_modules/ (Generated after npm install)
    ├── (root dependencies)
    ├── client/node_modules ........... Frontend packages
    └── server/node_modules ........... Backend packages
```

---

## 🎯 File Size Overview

```
Total Files: 30+
├── Documentation: 8 files (~50KB)
├── Frontend Code: ~12 files (~20KB)
├── Backend Code: ~5 files (~10KB)
├── Config Files: ~5 files (~5KB)
└── Generated Files: Created on install
```

---

## 📊 Component Hierarchy

```
Root Layout (layout.tsx)
├── Header Component
└── Main Content
    ├── Home Page (/)
    ├── Auth Pages
    │   ├── Login Page (/login)
    │   └── Sign Up Page (/signup)
    ├── Feed Page (/feed)
    │   ├── CreatePost Component
    │   └── PostCard Component (repeated)
    ├── Profile Page (/profile)
    └── Friends Page (/friends)
```

---

## 🔌 API Route Structure

```
BASE_URL: http://localhost:3001/api

/users
├── POST /register ..................... User registration
├── POST /login ....................... User login
└── GET /:userId ..................... Get user profile

/posts
├── GET / ............................ Get all posts
├── POST / ........................... Create post
├── DELETE /:postId .................. Delete post
└── POST /:postId/like ............... Like post

/comments
├── GET /:postId ..................... Get post comments
└── POST /:postId .................... Add comment
```

---

## 🗄️ State Management Structure

```
Zustand Stores
│
├── authStore.ts
│   ├── user: User | null
│   ├── isLoading: boolean
│   ├── setUser(user)
│   ├── setLoading(loading)
│   └── logout()
│
└── postStore.ts
    ├── posts: Post[]
    ├── setPosts(posts)
    ├── addPost(post)
    ├── removePost(id)
    └── likePost(id)
```

---

## 📦 Dependencies Summary

### Frontend (client/package.json)
- next@14.0.0 - React framework
- react@18.2.0 - UI library
- typescript@5 - Type safety
- tailwindcss@3.3.5 - Styling
- zustand@4.4.0 - State management
- axios@1.6.0 - HTTP client
- react-icons@4.12.0 - Icon library
- date-fns@2.30.0 - Date formatting

### Backend (server/package.json)
- express@4.18.2 - Web framework
- typescript@5 - Type safety
- jsonwebtoken@9.1.2 - JWT auth
- bcrypt@5.1.1 - Password hashing
- cors@2.8.5 - CORS middleware
- dotenv@16.3.1 - Environment variables
- mongoose@8.0.0 - Database (optional)

---

## 🚀 Build Outputs

After `npm run build`:

```
.next/
├── server/ .......................... Next.js server bundle
├── static/ .......................... Static files
└── (compiled pages & components)

dist/
├── index.js ......................... Compiled server
├── routes/
│   ├── users.js
│   ├── posts.js
│   └── comments.js
└── (compiled TypeScript)
```

---

## 📱 Responsive Breakpoints

Tailwind breakpoints used throughout:
- `sm:` - Small (640px)
- `md:` - Medium (768px)
- `lg:` - Large (1024px)
- `xl:` - Extra large (1280px)

---

## 🔐 Authentication Flow

```
Sign Up Flow:
User Input → Register Endpoint → Hash Password → Store User
→ Generate JWT → Return Token → Save to localStorage

Login Flow:
User Input → Login Endpoint → Verify Password → Generate JWT
→ Return Token → Save to localStorage → Redirect to Feed

Access Protected Routes:
Check localStorage Token → Add to Headers → Make API Request
→ Backend Verifies JWT → Allow/Deny Access
```

---

## 📂 How Files Connect

```
User visits /feed
    ↓
layout.tsx renders (Header + Page Content)
    ↓
feed/page.tsx loads
    ↓
Uses authStore to check user
    ↓
Fetches posts via api.ts
    ↓
Creates PostCard component for each post
    ↓
CreatePost component for new posts
    ↓
All styled with Tailwind CSS
    ↓
Real-time updates via Zustand
```

---

## 💾 Local Storage

```
Browser LocalStorage:
├── token: "jwt_token_here" ......... Authentication token
└── (other app data)

Server Memory (Mock Database):
├── users: {} ...................... User accounts
├── posts: {} ...................... All posts
└── comments: {} ................... Post comments
```

---

## 🎨 Asset Locations

```
Public Assets (if added):
/public
├── default-avatar.png ............ Default user avatar
├── logo.png ..................... App logo
└── (other images)

Styles:
/src/globals.css ................. Global CSS with Tailwind
```

---

## 🧪 Testing Structure (Ready to Add)

```
__tests__/
├── components/
│   ├── Header.test.tsx
│   ├── PostCard.test.tsx
│   └── CreatePost.test.tsx
├── pages/
│   ├── login.test.tsx
│   ├── signup.test.tsx
│   └── feed.test.tsx
└── utils/
    └── api.test.ts
```

---

## 📝 Environment Files

```
.env (Server - Never commit)
├── PORT=3001
├── JWT_SECRET=secret_key
└── NODE_ENV=development

.env.local (Frontend - Never commit)
├── NEXT_PUBLIC_API_URL=http://localhost:3001/api
└── (other frontend vars)

.env.example (Template - Safe to commit)
```

---

## 🔄 Git Structure (After Init)

```
facebook-clone/ (git repo)
├── .git/ .......................... Git history
├── .gitignore ..................... Ignored files
│   ├── node_modules
│   ├── .env & .env.local
│   ├── .next & dist
│   └── (others)
└── (all source files)
```

---

## 📈 Scalability Structure

```
Current (In-Memory):
├── Mock data in RAM
└── Lost on server restart

Ready for Database:
├── MongoDB connection
├── Database schemas
└── Persistent storage

Ready for Deployment:
├── Build optimization
├── Environment management
└── Production config
```

---

**This structure is production-ready and easily scalable!** ✨
