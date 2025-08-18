# 🚀 Tawaf Project Setup Guide

This guide will help you set up both the frontend (Next.js) and backend (Node.js/Express) for the Tawaf hotel booking system.

## 📋 Prerequisites

Before starting, make sure you have:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download here](https://www.mongodb.com/try/download/community)
- **Git** - [Download here](https://git-scm.com/)

## 🛠️ Setup Instructions

### Step 1: Frontend Setup (Already Running)

Your Next.js frontend is already running on `http://localhost:3001`. Now we need to connect it to the backend.

1. **Create environment file:**
   ```bash
   # Copy the example file
   cp env.local.example .env.local
   ```

2. **Edit `.env.local`** and update these values:
   ```env
   NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
   NEXT_PUBLIC_GOOGLE_API_KEY=your_actual_google_maps_api_key
   ```

### Step 2: Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start MongoDB:**
   
   **Windows:**
   ```bash
   # If MongoDB is installed as a service (default)
   net start MongoDB
   
   # Or manually
   mongod --dbpath "C:\data\db"
   ```
   
   **macOS/Linux:**
   ```bash
   # If installed via package manager
   sudo systemctl start mongod
   
   # Or manually
   mongod --dbpath /usr/local/var/mongodb
   ```

4. **Seed the database with sample data:**
   ```bash
   npm run seed
   ```

5. **Start the backend server:**
   ```bash
   npm run dev
   ```

### Step 3: Verify Everything Works

1. **Check backend health:**
   Open `http://localhost:5000/api/health` in your browser
   
2. **Check frontend connection:**
   Refresh your frontend at `http://localhost:3001`
   
3. **Test API endpoints:**
   - Hotels: `http://localhost:5000/api/hotels`
   - Offers: `http://localhost:5000/api/ramadanoffer`
   - Reviews: `http://localhost:5000/api/reviews`

## 🎯 What's Included

### Backend Features:
- ✅ **Hotel Management** - Complete CRUD operations
- ✅ **Booking System** - Full booking workflow
- ✅ **Review System** - Customer reviews with images
- ✅ **Ramadan Offers** - Special promotional offers
- ✅ **Multi-language** - Arabic and English support
- ✅ **File Upload** - Image upload for reviews
- ✅ **Search & Filter** - Advanced hotel search
- ✅ **Promo Codes** - Discount system
- ✅ **Sample Data** - Ready-to-use test data

### Sample Data Includes:
- **5 Hotels** (3 in Makkah, 2 in Madinah)
- **18 Amenities** across different categories
- **2 Ramadan Offers** with special pricing
- **5 Customer Reviews** with ratings
- **Terms & Conditions** in both languages

## 🔧 Troubleshooting

### MongoDB Connection Issues:
```bash
# Check if MongoDB is running
mongosh --eval "db.adminCommand('ismaster')"

# If connection fails, start MongoDB:
# Windows: net start MongoDB
# macOS/Linux: sudo systemctl start mongod
```

### Port Conflicts:
- **Backend (5000)**: Change `PORT` in `backend/config.env`
- **Frontend (3001)**: Next.js automatically uses 3001 if 3000 is busy

### Environment Variables:
Make sure your `.env.local` file exists in the root directory (same level as `package.json`)

### API Connection:
If frontend can't connect to backend:
1. Ensure backend is running on `http://localhost:5000`
2. Check `NEXT_PUBLIC_API_BASE_URL` in `.env.local`
3. Verify CORS settings in backend

## 📊 API Endpoints

### Key Endpoints:
- `GET /api/hotels` - Get all hotels
- `GET /api/hotels?hotel_id=HTL001` - Get specific hotel
- `GET /api/ramadanoffer` - Get Ramadan offers
- `GET /api/hotelinmakkah` - Get Makkah hotels section
- `GET /api/hotelinmadina` - Get Madinah hotels section
- `GET /api/reviews` - Get customer reviews
- `POST /api/booknows` - Create booking
- `POST /api/customerreviews` - Submit review

## 🚀 Quick Start Commands

**Terminal 1 (Backend):**
```bash
cd backend
npm install
npm run seed    # One time only
npm run dev
```

**Terminal 2 (Frontend - already running):**
```bash
# Your Next.js is already running on port 3001
# Just make sure .env.local is configured
```

## 📞 Need Help?

If you encounter any issues:

1. **Check the logs** in both terminal windows
2. **Verify MongoDB** is running
3. **Check port availability** (5000 for backend, 3001 for frontend)
4. **Ensure environment variables** are set correctly

## 🎉 Success!

When everything is working:
- ✅ Frontend: `http://localhost:3001`
- ✅ Backend: `http://localhost:5000`
- ✅ API Health: `http://localhost:5000/api/health`
- ✅ Sample hotels and offers should appear on your website

Your Tawaf hotel booking system is now ready! 🏨✨