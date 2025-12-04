# 🔧 Troubleshooting Guide

## Common Issues and Solutions

---

## 🚨 Installation Issues

### Issue: npm command not found
**Problem**: Node.js/npm not installed
**Solution**:
1. Download Node.js from https://nodejs.org/ (version 18+)
2. Install it on your system
3. Restart terminal/VS Code
4. Verify with `node --version` and `npm --version`

### Issue: Permission denied error
**Problem**: Insufficient permissions
**Solution**:
- **Windows**: Run terminal as Administrator
- **Mac/Linux**: 
  ```bash
  sudo npm install -g npm
  ```

### Issue: npm install fails with network errors
**Problem**: Network connectivity issue
**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Try install again
npm install

# Or use yarn instead
npm install -g yarn
yarn install
```

### Issue: Module not found after npm install
**Problem**: Installation incomplete
**Solution**:
```bash
# Remove node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

---

## 🚀 Development Issues

### Issue: Port 3000 already in use
**Problem**: Another application using port 3000
**Solution - Windows (PowerShell)**:
```powershell
# Find process using port 3000
Get-NetTCPConnection -LocalPort 3000

# Kill the process (replace PID with actual number)
Stop-Process -Id PID -Force

# Or change frontend port in next.config.js
```

**Solution - Mac/Linux**:
```bash
# Find process using port 3000
lsof -i :3000

# Kill process
kill -9 PID
```

**Solution - All OS**:
```bash
# Start on different port
npm run dev -- -p 3001  # frontend
```

### Issue: Port 3001 already in use
**Problem**: Another application using port 3001
**Solution**:
```bash
# Windows - PowerShell
Get-NetTCPConnection -LocalPort 3001 | Stop-Process -Force

# Mac/Linux
lsof -i :3001 | kill -9 PID

# Or change in server/.env
PORT=3002
```

### Issue: Frontend can't connect to backend
**Problem**: API URL is incorrect
**Solution**:
1. Check `client/.env.local`:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:3001/api
   ```
2. Ensure backend is running on port 3001
3. Restart frontend development server

### Issue: CORS errors in console
**Problem**: CORS not properly configured
**Solution**:
1. Ensure backend has CORS enabled
2. Check `server/src/index.ts` has:
   ```typescript
   app.use(cors())
   ```
3. Verify frontend URL in CORS whitelist

### Issue: npm run dev fails
**Problem**: Dependencies not installed
**Solution**:
```bash
# Go to root
cd /path/to/facebook-clone

# Install all dependencies
npm install
cd client && npm install && cd ..
cd server && npm install && cd ..

# Try again
npm run dev
```

---

## 🔐 Authentication Issues

### Issue: Can't login after signup
**Problem**: Token not saving or backend issue
**Solution**:
1. Open DevTools (F12)
2. Check Console tab for errors
3. Check Network tab for failed API calls
4. Verify backend is running
5. Check network response from login endpoint

### Issue: Session lost after page refresh
**Problem**: Token not persisting
**Solution**:
1. Check that browser allows localStorage
2. Verify token is saved in DevTools → Application → localStorage
3. Check `client/src/lib/api.ts` interceptor

### Issue: "Invalid token" error
**Problem**: JWT token corrupted or expired
**Solution**:
```javascript
// Clear localStorage in browser console
localStorage.clear()
sessionStorage.clear()

// Restart app and login again
```

---

## 📝 API Issues

### Issue: 404 Not Found errors
**Problem**: API endpoint doesn't exist
**Solution**:
1. Check endpoint URL in browser Network tab
2. Verify endpoint exists in `server/src/routes/`
3. Check spelling of route path
4. Ensure server is running

### Issue: 500 Internal Server Error
**Problem**: Backend code error
**Solution**:
1. Check server terminal for error messages
2. Look for stack trace in Network tab response
3. Fix error in corresponding route file
4. Restart server

### Issue: Request timeout
**Problem**: Server not responding
**Solution**:
1. Verify backend is running: http://localhost:3001/health
2. Check if backend crashed
3. Restart backend: `npm run dev:server`
4. Check network/firewall settings

---

## 🎨 Frontend Issues

### Issue: Styles not loading (Tailwind CSS)
**Problem**: CSS not compiled
**Solution**:
1. Ensure `globals.css` is imported in `layout.tsx`
2. Check `tailwind.config.ts` paths are correct
3. Restart frontend development server
4. Clear browser cache (Ctrl+Shift+Delete)

### Issue: Images not loading
**Problem**: Image paths incorrect
**Solution**:
1. Check image path syntax
2. Verify public folder has images
3. Use Next.js Image component:
   ```tsx
   import Image from 'next/image'
   ```

### Issue: Components not rendering
**Problem**: Component code error
**Solution**:
1. Check browser console (F12)
2. Look for syntax errors
3. Check component imports
4. Verify useState and useEffect hooks

### Issue: "Cannot find module" errors
**Problem**: Import path incorrect
**Solution**:
1. Check file extension (.ts, .tsx, .js)
2. Verify path alias in `tsconfig.json`
3. Ensure file exists at imported path
4. Restart development server

---

## 💾 Database/Data Issues

### Issue: Data lost after server restart
**Problem**: Using mock data (not database)
**Solution**:
This is normal! The app uses mock in-memory storage. To persist data:
1. Set up MongoDB or PostgreSQL
2. Update backend to use database
3. See README.md for database integration

---

## 🐛 Debugging Tips

### Enable Debug Logging

**Frontend (React)**:
```typescript
// Add to any component
console.log('Debug:', variable)
console.table(arrayOfObjects)
console.trace('Call stack')
```

**Backend (Node.js)**:
```typescript
// Add to any route
console.log('Request body:', req.body)
console.log('User:', req.user)
console.error('Error:', error)
```

### Use Browser DevTools

1. **F12** - Open DevTools
2. **Console** - Check for errors
3. **Network** - Check API calls
4. **Application** - Check localStorage/cookies
5. **Elements** - Inspect HTML structure

### VS Code Debugging

Create `.vscode/launch.json`:
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Debug Backend",
      "type": "node",
      "request": "launch",
      "program": "${workspaceFolder}/server/src/index.ts",
      "restart": true,
      "console": "integratedTerminal"
    }
  ]
}
```

---

## 🔄 Reset Issues

### Clear Everything and Start Fresh

```bash
# Remove all node_modules
rm -rf node_modules client/node_modules server/node_modules

# Remove lock files
rm -rf package-lock.json client/package-lock.json server/package-lock.json

# Remove build outputs
rm -rf .next server/dist client/.next

# Clear npm cache
npm cache clean --force

# Reinstall everything
npm install
cd client && npm install && cd ..
cd server && npm install && cd ..

# Start fresh
npm run dev
```

### Clear Browser Cache

1. Open DevTools (F12)
2. Right-click refresh icon
3. Click "Empty cache and hard refresh"

Or:
- **Windows/Linux**: Ctrl + Shift + Delete
- **Mac**: Cmd + Shift + Delete

---

## 📊 Performance Issues

### Slow Page Load

**Solution**:
1. Check Network tab in DevTools
2. Look for slow API calls
3. Check JavaScript bundle size
4. Enable compression in server

```typescript
// server/src/index.ts
import compression from 'compression'
app.use(compression())
```

### High Memory Usage

**Solution**:
1. Check for memory leaks in code
2. Close unused browser tabs
3. Restart development server
4. Check for infinite loops

### Slow API Responses

**Solution**:
1. Check server terminal for errors
2. Look at API processing code
3. Optimize database queries (when added)
4. Check backend performance

---

## 🌐 Network Issues

### Connection Refused
**Problem**: Can't connect to localhost
**Solution**:
```bash
# Test if port is open
curl http://localhost:3000
curl http://localhost:3001/health

# Check firewall settings
# Windows: Add exceptions to Windows Firewall
# Mac: System Preferences → Security & Privacy
```

### DNS Resolution Failed
**Solution**:
1. Use IP address: `http://127.0.0.1:3000`
2. Check internet connection
3. Try restarting router

---

## 📱 Mobile Testing Issues

### App doesn't work on phone
**Solution**:
1. Use computer's IP instead of localhost:
   ```bash
   # Get your IP (Mac/Linux)
   ifconfig | grep inet
   
   # Get your IP (Windows)
   ipconfig
   ```
2. On phone, visit: `http://YOUR_IP:3000`
3. Ensure phone is on same network

---

## ✅ Health Check

Run this to verify everything works:

```bash
# Terminal 1 - Start frontend
npm run dev:client

# Terminal 2 - Start backend
npm run dev:server

# Terminal 3 - Run checks
curl http://localhost:3000        # Frontend
curl http://localhost:3001/health # Backend

# Should see:
# {"status":"Server is running"}
```

---

## 📞 When All Else Fails

1. **Read error messages carefully** - They usually tell you what's wrong
2. **Check documentation files** - README.md, SETUP.md
3. **Search Stack Overflow** - Most issues have solutions there
4. **Check GitHub issues** - Library-specific problems
5. **Start from scratch** - Sometimes a full reinstall fixes it

---

## 🎯 Getting Help

### Check These First:
- ✅ Error message in console (F12)
- ✅ Documentation files
- ✅ GitHub issues for libraries
- ✅ Stack Overflow
- ✅ Node.js version (18+)

### Common Causes:
- ❌ Node.js version too old
- ❌ Ports already in use
- ❌ Dependencies not installed
- ❌ Environment variables not set
- ❌ Typos in configuration

---

**Problem solved? Great! Happy coding! 🚀**
