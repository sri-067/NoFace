# NoFace - Anonymous Confession Platform

Real-time anonymous confession platform built with MERN stack + Socket.io

## Features
- ✅ Anonymous posting (no login required)
- ✅ Real-time updates (Socket.io)
- ✅ Like system
- ✅ Comments
- ✅ Report system
- ✅ Admin moderation panel

## Setup

### Prerequisites
- Node.js installed
- MongoDB installed and running

### Backend Setup
```bash
cd backend
npm install
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

### Environment Variables
Backend `.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/noface
```

## API Endpoints

### Confessions
- `GET /api/confessions` - Get all confessions
- `POST /api/confessions` - Create confession
- `POST /api/confessions/:id/like` - Like/unlike
- `GET /api/confessions/:id/comments` - Get comments
- `POST /api/confessions/:id/comments` - Add comment
- `POST /api/confessions/:id/report` - Report confession
- `DELETE /api/confessions/:id` - Delete confession

### Admin
- `GET /api/admin/pending` - Get pending confessions
- `GET /api/admin/reports` - Get reported confessions
- `PATCH /api/admin/confessions/:id/approve` - Approve confession
- `PATCH /api/admin/confessions/:id/reject` - Reject confession
- `GET /api/admin/analytics` - Get analytics

## Socket Events
- `new_confession` - New post broadcast
- `like_updated` - Like count update
- `new_comment` - New comment added
- `delete_post` - Post deleted

## Tech Stack
- MongoDB - Database
- Express - Backend framework
- React - Frontend
- Node.js - Runtime
- Socket.io - Real-time communication
