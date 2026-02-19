# 🚀 Deployment Guide - Anonymous Confessions

## 📋 Pre-Deployment Checklist

- [ ] MongoDB Atlas account created
- [ ] GitHub account ready
- [ ] Render account created (free)
- [ ] All features tested locally

---

## STEP 1: Setup MongoDB Atlas (Cloud Database)

### 1.1 Create Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up (free tier)
3. Create a new cluster (M0 Free)

### 1.2 Create Database User
1. Go to **Database Access**
2. Click **Add New Database User**
3. Username: `admin`
4. Password: Generate strong password (save it!)
5. Database User Privileges: **Read and write to any database**

### 1.3 Whitelist IP
1. Go to **Network Access**
2. Click **Add IP Address**
3. Click **Allow Access from Anywhere** (0.0.0.0/0)
4. Confirm

### 1.4 Get Connection String
1. Go to **Database** → **Connect**
2. Choose **Connect your application**
3. Copy connection string:
```
mongodb+srv://admin:<password>@cluster0.xxxxx.mongodb.net/noface?retryWrites=true&w=majority
```
4. Replace `<password>` with your actual password

---

## STEP 2: Prepare Backend for Production

### 2.1 Update server.js for Production
Already done! Your server uses `process.env` variables.

### 2.2 Update CORS for Production
Add this to `backend/server.js` after line 10:

```javascript
const allowedOrigins = process.env.NODE_ENV === 'production' 
  ? ['https://your-frontend-url.vercel.app'] 
  : ['http://localhost:3000'];

app.use(cors({ origin: allowedOrigins }));
```

### 2.3 Verify package.json
Check `backend/package.json` has:
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

---

## STEP 3: Push to GitHub

### 3.1 Initialize Git (if not done)
```bash
cd D:\Mern-Projects\NoFace
git init
```

### 3.2 Create .gitignore
Already exists! Verify it includes:
```
node_modules/
.env
build/
```

### 3.3 Commit and Push
```bash
git add .
git commit -m "Initial commit - Anonymous Confessions"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/anonymous-confessions.git
git push -u origin main
```

---

## STEP 4: Deploy Backend on Render

### 4.1 Create Web Service
1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **New +** → **Web Service**
3. Connect your GitHub repository
4. Select `anonymous-confessions` repo

### 4.2 Configure Service
**Settings:**
- Name: `anonymous-confessions-api`
- Region: Choose closest to you
- Branch: `main`
- Root Directory: `backend`
- Runtime: `Node`
- Build Command: `npm install`
- Start Command: `npm start`
- Instance Type: `Free`

### 4.3 Add Environment Variables
Click **Advanced** → **Add Environment Variable**

Add these:
```
PORT=5000
MONGODB_URI=mongodb+srv://admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/noface
JWT_SECRET=your-super-secret-random-string-xyz123
NODE_ENV=production
```

### 4.4 Deploy
1. Click **Create Web Service**
2. Wait 5-10 minutes for deployment
3. You'll get URL like: `https://anonymous-confessions-api.onrender.com`

---

## STEP 5: Deploy Frontend

### Option A: Deploy with Backend (Simpler)

**Update backend/server.js:**
```javascript
// Serve frontend in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/build')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/build/index.html'));
  });
}
```

**Update Render settings:**
- Build Command: `cd frontend && npm install && npm run build && cd ../backend && npm install`
- Start Command: `npm start`

### Option B: Deploy on Vercel (Separate)

1. Update `frontend/src/services/api.js`:
```javascript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
```

2. Update `frontend/src/services/socket.js`:
```javascript
const socket = io(process.env.REACT_APP_API_URL || 'http://localhost:5000');
```

3. Deploy to Vercel:
```bash
cd frontend
npm run build
npx vercel
```

4. Add environment variable in Vercel:
```
REACT_APP_API_URL=https://anonymous-confessions-api.onrender.com
```

---

## STEP 6: Create Admin Account (Production)

**Using Postman:**
1. POST to: `https://anonymous-confessions-api.onrender.com/api/auth/setup`
2. Body:
```json
{
  "username": "admin",
  "password": "your-secure-password-123"
}
```

**Then disable setup endpoint** by commenting it out in `backend/routes/auth.js`

---

## STEP 7: Test Production

### Test Checklist:
- [ ] Visit your live URL
- [ ] Post a confession
- [ ] Like a post
- [ ] Add comment
- [ ] Test real-time (open 2 tabs)
- [ ] Test dark mode
- [ ] Login to admin panel
- [ ] Delete a post from admin
- [ ] Test on mobile

---

## 🔧 Troubleshooting

### Issue: CORS Error
**Fix:** Update CORS origins in `server.js` with your frontend URL

### Issue: Socket.io not connecting
**Fix:** Ensure you're using `http.createServer(app)` not `app.listen()`

### Issue: MongoDB connection failed
**Fix:** 
- Check connection string
- Verify IP whitelist (0.0.0.0/0)
- Check username/password

### Issue: Admin can't login
**Fix:** 
- Create admin account via setup endpoint
- Check JWT_SECRET is set in environment variables

---

## 📊 Monitoring

### Render Dashboard
- View logs
- Monitor CPU/Memory
- Check deployment status

### MongoDB Atlas
- Monitor database size
- Check connection count
- View slow queries

---

## 🔐 Security Checklist

- [x] Rate limiting enabled
- [x] Input sanitization active
- [x] JWT authentication
- [x] Environment variables secured
- [x] CORS configured
- [ ] Setup endpoint disabled after admin creation
- [ ] Strong admin password set
- [ ] MongoDB IP whitelist configured

---

## 💰 Cost Breakdown

**Free Tier:**
- Render: Free (with sleep after 15 min inactivity)
- MongoDB Atlas: 512MB free
- Vercel: Free for personal projects

**Paid (Optional):**
- Render: $7/month (no sleep)
- MongoDB: $9/month (2GB)
- Custom domain: $10-15/year

---

## 🎯 Your Live URLs

After deployment:
- **Frontend:** `https://your-app.onrender.com` or `https://your-app.vercel.app`
- **Backend API:** `https://anonymous-confessions-api.onrender.com`
- **Admin Panel:** `https://your-app.com/control-panel-x7k9`

---

## 🚀 Quick Deploy Commands

```bash
# 1. Commit changes
git add .
git commit -m "Production ready"
git push

# 2. Render auto-deploys from GitHub

# 3. Create admin account (Postman)
POST https://your-api.onrender.com/api/auth/setup

# 4. Test live site
# Open: https://your-app.onrender.com
```

---

## 📱 Share Your App

Once live, share:
```
🎭 Anonymous Confessions
Share your thoughts anonymously!
https://your-app.onrender.com
```

---

**Status:** Ready for deployment! 🚀
**Estimated Time:** 30-45 minutes
**Difficulty:** Beginner-friendly
