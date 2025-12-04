# Quick Start Guide - SocialHub

## Prerequisites
- **Node.js** version 18 or higher (download from https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**

## Step 1: Initial Setup

### Navigate to the project folder
```bash
cd "facebook-clone"
```

### Install root dependencies
```bash
npm install
```

## Step 2: Setup Frontend (Client)

### Navigate to client folder
```bash
cd client
```

### Install frontend dependencies
```bash
npm install
```

### Create `.env.local` file
Create a new file named `.env.local` in the `client` folder and add:
```
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

### Return to root
```bash
cd ..
```

## Step 3: Setup Backend (Server)

### Navigate to server folder
```bash
cd server
```

### Install backend dependencies
```bash
npm install
```

### Create `.env` file
Create a new file named `.env` in the `server` folder and add:
```
PORT=3001
JWT_SECRET=your_secret_key_12345
NODE_ENV=development
```

### Return to root
```bash
cd ..
```

## Step 4: Run the Application

### From the root directory, start both frontend and backend:
```bash
npm run dev
```

This will start:
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:3001

### Or run them separately:

**Terminal 1 - Frontend:**
```bash
npm run dev:client
```

**Terminal 2 - Backend:**
```bash
npm run dev:server
```

## Step 5: Test the Application

1. Open your browser and go to: `http://localhost:3000`
2. Click "Sign Up" to create a new account
3. Fill in your name, email, and password
4. Click "Sign Up" button
5. You'll be redirected to the feed
6. Type a message and click "Post" to create your first post!

## Troubleshooting

### Port 3000 or 3001 already in use?
Kill the process using that port or change the port in server settings.

**Windows (PowerShell):**
```powershell
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process
```

**Mac/Linux:**
```bash
lsof -ti:3000 | xargs kill -9
```

### Modules not found errors?
Make sure you've installed all dependencies:
```bash
npm install
cd client && npm install && cd ..
cd server && npm install && cd ..
```

### API connection issues?
Check that:
1. Backend is running on http://localhost:3001
2. Frontend's `.env.local` has the correct `NEXT_PUBLIC_API_URL`
3. Both services are started

## Project Structure Overview

```
facebook-clone/
├── client/               # React + Next.js Frontend
│   ├── src/
│   │   ├── app/         # Pages (Login, Signup, Feed, Profile, Friends)
│   │   ├── components/  # Reusable React components
│   │   ├── store/       # Zustand state management
│   │   └── lib/         # API client and utilities
│   └── package.json
│
├── server/              # Express.js Backend API
│   ├── src/
│   │   ├── routes/      # API endpoints
│   │   └── index.ts     # Server entry point
│   └── package.json
│
└── README.md            # Full documentation
```

## Key Features Included

✅ User authentication (Sign up, Login, Logout)
✅ Create and view posts
✅ Like posts
✅ View user profiles
✅ View friends suggestions
✅ Responsive mobile design
✅ Real-time state management with Zustand

## Building for Production

```bash
# Build both frontend and backend
npm run build

# Start production server
npm start
```

## Need Help?

- Check the main README.md for full documentation
- Review the code comments in files
- Check browser console (F12) for error messages
- Ensure both frontend and backend services are running

---

**Happy coding! 🚀**
