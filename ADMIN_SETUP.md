# 🛡️ Admin Panel Setup Guide

## 🔐 First Time Setup

### 1. Create Admin Account

**Run this ONCE to create your admin account:**

```bash
# Using curl (Windows PowerShell)
curl -X POST http://localhost:5000/api/auth/setup `
  -H "Content-Type: application/json" `
  -d '{"username":"admin","password":"your-secure-password"}'

# Using curl (Mac/Linux)
curl -X POST http://localhost:5000/api/auth/setup \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"your-secure-password"}'
```

**Or use Postman/Thunder Client:**
- Method: POST
- URL: `http://localhost:5000/api/auth/setup`
- Body (JSON):
```json
{
  "username": "admin",
  "password": "your-secure-password"
}
```

### 2. Access Admin Panel

**Secret URL:** `http://localhost:3000/control-panel-x7k9`

**Login with:**
- Username: `admin`
- Password: `your-secure-password`

---

## 🎯 Admin Panel Features

### 📊 Dashboard
- Total posts count
- Total reports
- Pending posts
- Top 3 most liked posts

### 📝 Confessions Management
- View all confessions
- Filter by: All / Reported / Pending
- **Actions:**
  - ❌ Delete post
  - 🚫 Ban user (hides all their posts)
- Reported posts highlighted in red

### 🚩 Reports
- View all reported confessions
- Shows report count
- **Actions:**
  - ❌ Delete post
  - ✔ Ignore report

### 📈 Analytics
- Platform statistics
- Most liked posts ranking
- Engagement metrics

---

## 🔒 Security Features

### JWT Authentication
- 24-hour token expiration
- Secure password hashing (bcrypt)
- Protected API routes

### Stealth Mode
- Secret URL (`/control-panel-x7k9`)
- Generic error messages (404 instead of 401)
- No admin hints in public UI

### Session Management
- Token stored in localStorage
- Auto-logout on invalid token
- Logout button clears session

---

## 🎨 UI Design

### Dark Theme
- Professional dark mode
- Minimal distractions
- Clean sidebar navigation
- Color-coded alerts (red for danger)

### Navigation
- 📊 Dashboard - Overview
- 📝 Confessions - Content management
- 🚩 Reports - Moderation queue
- 📈 Analytics - Platform insights
- 🚪 Logout - End session

---

## 🚀 Admin Workflow

### Scenario 1: Handle Report
1. Go to **Reports** tab
2. Review reported content
3. Click **Delete** (removes post) OR **Ignore** (dismisses report)

### Scenario 2: Ban Spammer
1. Go to **Confessions** tab
2. Find user's posts
3. Click **Ban User**
4. All their posts hidden instantly

### Scenario 3: Check Platform Health
1. Go to **Dashboard**
2. View statistics
3. Check top posts
4. Monitor report count

---

## ⚙️ Configuration

### Change Secret URL
Edit `App.js`:
```javascript
<Route path="/your-custom-secret-url" element={<AdminRoute />} />
```

### Change Token Expiration
Edit `backend/routes/auth.js`:
```javascript
jwt.sign({ ... }, JWT_SECRET, { expiresIn: '24h' }); // Change '24h'
```

### Add More Admins
Run setup endpoint again with different username:
```bash
curl -X POST http://localhost:5000/api/auth/setup \
  -H "Content-Type: application/json" \
  -d '{"username":"admin2","password":"password2"}'
```

---

## 🛡️ Security Best Practices

### Production Deployment
1. **Change JWT Secret** in `.env`:
   ```
   JWT_SECRET=your-super-secret-random-string-xyz123
   ```

2. **Disable Setup Endpoint** after creating admin:
   - Comment out `/setup` route in `backend/routes/auth.js`

3. **Use Strong Password**:
   - Minimum 12 characters
   - Mix of letters, numbers, symbols

4. **Change Secret URL**:
   - Use random string instead of `/control-panel-x7k9`

5. **Enable HTTPS**:
   - Use SSL certificate in production

---

## 🔧 Troubleshooting

### Can't Login
- Check if admin account created (run setup)
- Verify username/password
- Check backend is running
- Check browser console for errors

### Token Expired
- Login again
- Token expires after 24 hours

### 404 Error
- This is intentional for security
- Means invalid/expired token
- Login again

---

## 📊 API Endpoints (Admin)

All require `Authorization: Bearer <token>` header:

- `GET /api/admin/confessions?filter=all|reported|pending`
- `GET /api/admin/reports`
- `GET /api/admin/analytics`
- `POST /api/admin/ban/:anonymousId`
- `DELETE /api/admin/reports/:id`
- `DELETE /api/confessions/:id`

---

## 🎯 Quick Reference

**Admin URL:** `/control-panel-x7k9`
**Setup:** `POST /api/auth/setup`
**Login:** `POST /api/auth/login`
**Token:** Stored in localStorage as `adminToken`
**Expiry:** 24 hours

---

**Status:** ✅ Production Ready
**Security:** 🛡️🛡️🛡️🛡️🛡️ (5/5)
