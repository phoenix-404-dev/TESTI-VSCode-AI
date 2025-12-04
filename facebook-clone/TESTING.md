# Testing Guide - SocialHub

## Manual Testing Checklist

### 🔐 Authentication Tests

#### Sign Up
- [ ] Navigate to `/signup`
- [ ] Fill in name, email, password, confirm password
- [ ] Click "Sign Up"
- [ ] Verify redirect to `/feed`
- [ ] Verify user data is stored

#### Log In
- [ ] Navigate to `/login`
- [ ] Enter registered email and password
- [ ] Click "Log In"
- [ ] Verify redirect to `/feed`
- [ ] Verify JWT token is saved

#### Log Out
- [ ] Click logout button in header
- [ ] Verify redirect to login page
- [ ] Verify token is cleared

### 📝 Post Creation Tests

#### Create Post
- [ ] Click on "What's on your mind?" box
- [ ] Type some text
- [ ] Click "Post" button
- [ ] Verify post appears at top of feed
- [ ] Verify post shows correct user info
- [ ] Verify timestamp displays correctly

#### Empty Post Validation
- [ ] Try clicking "Post" without text
- [ ] Verify button is disabled when empty

### 👍 Like Functionality Tests

#### Like Post
- [ ] Click heart icon on any post
- [ ] Verify heart changes color (to red)
- [ ] Verify like count increases
- [ ] Click again to unlike
- [ ] Verify color reverts and count decreases

### 👤 Profile Tests

#### View Profile
- [ ] Click on profile link in header
- [ ] Verify user name displays
- [ ] Verify user email shows
- [ ] Verify profile stats display (0 posts, 0 friends, 0 followers)
- [ ] Verify avatar placeholder shows

### 👥 Friends Tests

#### View Friends
- [ ] Navigate to `/friends`
- [ ] Verify friend cards display
- [ ] Verify friend names show
- [ ] Verify mutual friend count displays
- [ ] Verify Message and Unfriend buttons present

### 📱 Responsive Design Tests

#### Mobile View
- [ ] Open app on phone/tablet or use DevTools mobile mode
- [ ] Verify navigation collapses to hamburger menu
- [ ] Verify content is readable
- [ ] Verify buttons are touchable
- [ ] Verify no horizontal scrolling

#### Tablet View
- [ ] Test at 768px width
- [ ] Verify layout adapts properly
- [ ] Verify sidebar appears on desktop view

#### Desktop View
- [ ] Test at 1920px width
- [ ] Verify three-column layout
- [ ] Verify all elements visible

## Automated Testing Examples

### Unit Test (Jest + React Testing Library)

```typescript
// Example test for Header component
import { render, screen } from '@testing-library/react'
import Header from '@/components/Header'

describe('Header', () => {
  it('displays navigation links', () => {
    render(<Header />)
    expect(screen.getByText('Feed')).toBeInTheDocument()
  })
})
```

### E2E Test (Cypress)

```typescript
// Example test for Sign Up flow
describe('Sign Up Flow', () => {
  it('should register a new user', () => {
    cy.visit('/signup')
    cy.get('input[name="name"]').type('Test User')
    cy.get('input[name="email"]').type('test@example.com')
    cy.get('input[name="password"]').type('password123')
    cy.get('input[name="confirmPassword"]').type('password123')
    cy.get('button[type="submit"]').click()
    cy.url().should('include', '/feed')
  })
})
```

## Browser Testing

### Chrome/Edge
- [x] Test with latest version
- [x] Test in Incognito mode (no cache)
- [x] Use DevTools to test mobile views

### Firefox
- [x] Test responsive design
- [x] Verify CSS compatibility

### Safari
- [x] Test on Mac if available
- [x] Check mobile Safari on iPad

## Performance Testing

### Lighthouse Audit
1. Open DevTools (F12)
2. Go to Lighthouse tab
3. Click "Analyze page load"
4. Check Performance, Accessibility, Best Practices

**Target scores:**
- Performance: > 90
- Accessibility: > 90
- Best Practices: > 90
- SEO: > 90

### Network Throttling
1. DevTools → Network tab
2. Change throttling to "Slow 3G"
3. Test app responsiveness
4. Verify images load reasonably
5. Check API response times

## API Testing

### Postman Collection Example

```json
{
  "info": {
    "name": "SocialHub API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Register User",
      "request": {
        "method": "POST",
        "url": "http://localhost:3001/api/users/register",
        "body": {
          "raw": "{\"name\": \"Test\", \"email\": \"test@example.com\", \"password\": \"123456\"}"
        }
      }
    }
  ]
}
```

### Using cURL

```bash
# Test registration
curl -X POST http://localhost:3001/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","password":"123456"}'

# Test login
curl -X POST http://localhost:3001/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"123456"}'

# Get all posts
curl -X GET http://localhost:3001/api/posts
```

## Error Scenarios to Test

### Authentication Errors
- [ ] Wrong email/password combination
- [ ] Email already registered
- [ ] Empty required fields
- [ ] Invalid email format
- [ ] Password mismatch on signup

### Network Errors
- [ ] Stop backend server, try API call
- [ ] Poor network (throttle to slow 3G)
- [ ] Server timeouts
- [ ] CORS errors

### Input Validation
- [ ] Very long post content
- [ ] Special characters in names
- [ ] XSS injection attempts
- [ ] SQL injection attempts

## Load Testing

### Using Apache Bench

```bash
# Test 100 requests with 10 concurrent
ab -n 100 -c 10 http://localhost:3000/
```

### Using wrk

```bash
# Test with 4 threads and 100 connections for 30 seconds
wrk -t4 -c100 -d30s http://localhost:3001/api/posts
```

## Debugging Guide

### Chrome DevTools

1. **Elements Tab**: Inspect HTML structure
2. **Console Tab**: Check for JavaScript errors
3. **Network Tab**: Monitor API calls and response times
4. **Performance Tab**: Analyze page load performance
5. **Application Tab**: Check localStorage for tokens

### VS Code Debugging

Create `.vscode/launch.json`:
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Next.js Frontend",
      "type": "node",
      "request": "launch",
      "program": "${workspaceFolder}/client/node_modules/.bin/next",
      "args": ["dev"],
      "cwd": "${workspaceFolder}/client"
    }
  ]
}
```

## Test Data

### Sample User Account
- **Email**: test@example.com
- **Password**: password123
- **Name**: Test User

### Sample Post Content
- "Just launched my new project! 🚀"
- "Beautiful day today! ☀️"
- "Coffee and coding 💻☕"

## Accessibility Testing

- [ ] Tab navigation works
- [ ] Links are keyboard accessible
- [ ] Images have alt text
- [ ] Color contrast is sufficient
- [ ] Headings have proper hierarchy
- [ ] Forms have labels

Use tools:
- WAVE Browser Extension
- Axe DevTools
- Lighthouse Accessibility Audit

## Security Testing

- [ ] Check for XSS vulnerabilities
- [ ] Test CSRF protection
- [ ] Verify JWT tokens expire
- [ ] Check password strength requirements
- [ ] Verify sensitive data is not logged
- [ ] Test input sanitization

---

## Test Results Template

```markdown
## Test Run - [Date]

### Environment
- Browser: Chrome 120.x
- Device: Desktop (1920x1080)
- Network: Normal speed

### Results
- Total Tests: 50
- Passed: 49
- Failed: 1
- Skipped: 0

### Issues Found
1. [Description]
2. [Description]

### Recommendations
- [Recommendation]
```

---

**Keep testing to maintain quality! ✅**
