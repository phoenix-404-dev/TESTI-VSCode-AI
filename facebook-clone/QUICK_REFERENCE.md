# SocialHub - Quick Reference

## 📱 Features Available

### Authentication
- [x] Sign up with email and password
- [x] Login with credentials
- [x] Logout functionality
- [x] JWT token-based auth

### Posts & Content
- [x] Create new posts
- [x] View all posts in feed
- [x] Like/Unlike posts
- [x] Real-time like counter
- [x] Post timestamp display

### User Profiles
- [x] View own profile
- [x] Display user information
- [x] Profile statistics (posts, friends, followers)
- [x] User avatar support

### Social Features
- [x] View friends list
- [x] Suggested friends
- [x] Friend request preview

### UI/UX
- [x] Responsive mobile design
- [x] Professional Facebook-like design
- [x] Dark text on light backgrounds
- [x] Tailwind CSS styling
- [x] Smooth animations and transitions

---

## 🔧 Tech Stack Used

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14, React 18, TypeScript |
| Styling | Tailwind CSS |
| State Management | Zustand |
| Backend | Node.js, Express, TypeScript |
| Authentication | JWT |
| HTTP Client | Axios |
| Icons | React Icons |
| Date Formatting | date-fns |

---

## 📂 File Organization

### Frontend Structure
```
client/src/
├── app/
│   ├── page.tsx           # Home/Landing
│   ├── login/page.tsx     # Login
│   ├── signup/page.tsx    # Sign up
│   ├── feed/page.tsx      # Main feed
│   ├── profile/page.tsx   # User profile
│   ├── friends/page.tsx   # Friends list
│   └── layout.tsx         # Root layout
├── components/
│   ├── Header.tsx         # Navigation header
│   ├── PostCard.tsx       # Individual post
│   └── CreatePost.tsx     # Post creation form
├── store/
│   ├── authStore.ts       # Auth state
│   └── postStore.ts       # Posts state
└── lib/
    ├── api.ts             # Axios instance
    └── globals.css        # Global styles
```

### Backend Structure
```
server/src/
├── index.ts              # Server entry
└── routes/
    ├── users.ts          # Auth & profile endpoints
    ├── posts.ts          # Posts CRUD endpoints
    └── comments.ts       # Comments endpoints
```

---

## 🚀 Common Commands

```bash
# Install all dependencies
npm install && cd client && npm install && cd ../server && npm install && cd ..

# Start development mode
npm run dev

# Start frontend only
npm run dev:client

# Start backend only
npm run dev:server

# Build for production
npm run build

# Start production server
npm start

# Type checking
npm run type-check:client
```

---

## 🔌 API Endpoints

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users/register` | Create new account |
| POST | `/api/users/login` | Login user |
| GET | `/api/users/:userId` | Get user profile |

### Posts
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/posts` | Get all posts |
| POST | `/api/posts` | Create new post |
| DELETE | `/api/posts/:postId` | Delete post |
| POST | `/api/posts/:postId/like` | Like post |

### Comments
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/comments/:postId` | Get post comments |
| POST | `/api/comments/:postId` | Add comment |

---

## 🎨 Color Scheme

- **Primary Blue**: `#1877F2` (Facebook Blue)
- **Light Blue**: `#E7F3FF` (Background)
- **Background**: `#f0f2f5` (Light Gray)
- **Text**: `#000000` (Black)
- **Secondary**: `#65676b` (Gray)

---

## 📝 Environment Variables

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

### Backend (.env)
```
PORT=3001
JWT_SECRET=your_secret_key
NODE_ENV=development
```

---

## 🐛 Debugging Tips

1. **Check console errors**: Open DevTools (F12) → Console tab
2. **Check network requests**: DevTools → Network tab
3. **Check backend logs**: Look at terminal running server
4. **Clear cache**: Delete `.next` folder and `node_modules`
5. **Check ports**: Ensure 3000 and 3001 are free

---

## 🎯 Future Enhancements

- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Real-time notifications (Socket.io)
- [ ] Image upload
- [ ] Advanced search
- [ ] Direct messaging
- [ ] Follow system
- [ ] News feed algorithm
- [ ] Dark mode
- [ ] Analytics
- [ ] User verification

---

## 💡 Tips for Customization

1. **Change colors**: Modify `tailwind.config.ts`
2. **Add new page**: Create folder in `client/src/app/`
3. **Add new component**: Create file in `client/src/components/`
4. **Add new API**: Create route in `server/src/routes/`
5. **Add new state**: Create store in `client/src/store/`

---

## 📞 Support

For issues:
1. Check SETUP.md for installation issues
2. Check README.md for full documentation
3. Review error messages in browser console
4. Check server terminal for backend errors

---

**Built with ❤️ - Your social networking platform awaits!** 🎉
