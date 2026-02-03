# Complete Setup and Deployment Guide

## Table of Contents
1. [Quick Start](#quick-start)
2. [Backend Setup](#backend-setup)
3. [Frontend Setup](#frontend-setup)
4. [MongoDB Atlas Setup](#mongodb-atlas-setup)
5. [Testing](#testing)
6. [Deployment](#deployment)
7. [Troubleshooting](#troubleshooting)

---

## Quick Start

### Prerequisites Checklist
- [ ] Node.js 14+ installed
- [ ] npm or yarn installed
- [ ] Git installed
- [ ] MongoDB Atlas account (free tier works)
- [ ] Expo CLI installed globally
- [ ] Code editor (VS Code recommended)

### 5-Minute Setup

```bash
# 1. Clone or download the project
cd fare-tracker-app

# 2. Setup Backend
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI
npm run dev

# 3. Setup Frontend (in new terminal)
cd ../frontend
npm install
npm start
```

---

## Backend Setup

### Step 1: Install Dependencies

```bash
cd backend
npm install
```

### Step 2: Configure Environment Variables

```bash
# Copy example env file
cp .env.example .env
```

Edit `.env` file with your actual values:

```env
# Database
MONGODB_URI=mongodb+srv://youruser:yourpassword@cluster.mongodb.net/fare-tracker

# Server
PORT=5000
NODE_ENV=development

# JWT Secrets (generate random strings)
JWT_ACCESS_SECRET=your_very_long_random_secret_key_at_least_32_characters
JWT_REFRESH_SECRET=another_different_very_long_random_secret_key_here

# Token Expiration
JWT_ACCESS_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d

# CORS
CLIENT_URL=http://localhost:19006
```

**Generating Secure JWT Secrets:**

```bash
# On Mac/Linux
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Or use online generator
# https://randomkeygen.com/
```

### Step 3: Start Backend Server

```bash
# Development mode (auto-restart on changes)
npm run dev

# Production mode
npm start
```

**Expected Output:**
```
🔄 Connecting to MongoDB...
✅ MongoDB Connected: cluster0-shard-00-00.mongodb.net
📊 Database Name: fare-tracker

🚀 ================================
✅ Server running in development mode
🌐 Server URL: http://localhost:5000
📱 Client URL: http://localhost:19006
🚀 ================================
```

### Step 4: Test Backend

Open your browser or Postman and test:

```bash
# Health check
GET http://localhost:5000/health

# Should return:
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

## Frontend Setup

### Step 1: Create Expo Project

```bash
# Create new Expo app
npx create-expo-app fare-tracker-mobile
cd fare-tracker-mobile
```

### Step 2: Install Dependencies

```bash
# Navigation
npm install @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs
expo install react-native-screens react-native-safe-area-context

# UI & Styling
npm install nativewind
npm install --save-dev tailwindcss@3.3.2

# Icons
expo install @expo/vector-icons

# API & Storage
npm install axios @react-native-async-storage/async-storage

# Charts
npm install react-native-chart-kit react-native-svg

# Date utilities
npm install date-fns

# Picker
expo install @react-native-picker/picker
```

### Step 3: Configure Tailwind CSS

Create `tailwind.config.js`:
```javascript
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Update `babel.config.js`:
```javascript
module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: ["nativewind/babel"],
  };
};
```

### Step 4: Copy Frontend Code

Copy all the screen files from the guides into your project:
- `src/screens/*`
- `src/components/*`
- `src/navigation/*`
- `src/services/*`
- `src/context/*`

### Step 5: Update API URL

Edit `src/services/api.js`:

```javascript
// For local development
const API_URL = 'http://localhost:5000/api';

// For iOS simulator
// const API_URL = 'http://localhost:5000/api';

// For Android emulator
// const API_URL = 'http://10.0.2.2:5000/api';

// For physical device on same network
// const API_URL = 'http://YOUR_COMPUTER_IP:5000/api';
```

**Finding Your Computer's IP:**

```bash
# Mac/Linux
ifconfig | grep "inet " | grep -v 127.0.0.1

# Windows
ipconfig | findstr IPv4
```

### Step 6: Start Frontend

```bash
npm start

# Or specific platform
npm run ios      # iOS simulator
npm run android  # Android emulator
npm run web      # Web browser
```

---

## MongoDB Atlas Setup

### Step 1: Create Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for free account
3. Create new project: "Fare Tracker"

### Step 2: Create Cluster

1. Click "Build a Database"
2. Choose FREE tier (M0)
3. Select region closest to you
4. Name cluster: "Cluster0"
5. Click "Create"

### Step 3: Configure Database Access

1. Go to "Database Access"
2. Add new database user
   - Username: `faretracker`
   - Password: Generate secure password
   - User Privileges: Read and write to any database
3. Save credentials securely

### Step 4: Configure Network Access

1. Go to "Network Access"
2. Add IP Address
   - For development: Click "Allow Access from Anywhere" (0.0.0.0/0)
   - For production: Add specific IPs

⚠️ **Security Note:** For production, restrict to specific IPs only!

### Step 5: Get Connection String

1. Go to "Database" → "Connect"
2. Choose "Connect your application"
3. Copy connection string:
```
mongodb+srv://faretracker:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

4. Replace `<password>` with your actual password
5. Add database name: `fare-tracker`

Final string:
```
mongodb+srv://faretracker:yourpassword@cluster0.xxxxx.mongodb.net/fare-tracker?retryWrites=true&w=majority
```

### Step 6: Test Connection

Paste connection string in backend `.env` file and start server. You should see:
```
✅ MongoDB Connected: cluster0-shard-00-00.mongodb.net
```

---

## Testing

### Backend Testing

#### Manual Testing with Postman/Thunder Client

**1. Register User**
```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123"
}
```

**2. Login**
```http
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

Copy the `accessToken` from response.

**3. Create Fare Entry**
```http
POST http://localhost:5000/api/fares
Authorization: Bearer YOUR_ACCESS_TOKEN
Content-Type: application/json

{
  "price": 500,
  "transportType": "bus",
  "startPoint": "Ikeja",
  "endPoint": "Victoria Island",
  "trafficLevel": "high"
}
```

**4. Get Fare Entries**
```http
GET http://localhost:5000/api/fares
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### Frontend Testing

1. Open app on simulator/emulator
2. Test registration flow
3. Test login flow
4. Add fare entries
5. View history
6. Edit/delete entries
7. Test export functionality

---

## Deployment

### Backend Deployment (Render.com)

#### Step 1: Prepare for Deployment

Add to `package.json`:
```json
{
  "engines": {
    "node": "18.x"
  },
  "scripts": {
    "start": "node server.js"
  }
}
```

#### Step 2: Create Render Account

1. Go to [Render.com](https://render.com)
2. Sign up with GitHub

#### Step 3: Deploy

1. Click "New +" → "Web Service"
2. Connect GitHub repository
3. Configure:
   - **Name:** fare-tracker-api
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free

4. Add Environment Variables:
   - `MONGODB_URI`
   - `JWT_ACCESS_SECRET`
   - `JWT_REFRESH_SECRET`
   - `NODE_ENV=production`
   - `CLIENT_URL` (your frontend URL)

5. Click "Create Web Service"

#### Step 4: Get API URL

After deployment completes, copy your API URL:
```
https://fare-tracker-api.onrender.com
```

### Frontend Deployment (Expo)

#### Option 1: Expo Go (Development)

Already works with `npm start`! Just scan QR code.

#### Option 2: Build Standalone App

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure
eas build:configure

# Build for Android
eas build --platform android --profile preview

# Build for iOS (requires Apple Developer account)
eas build --platform ios --profile preview
```

#### Option 3: Web Deployment (Vercel)

```bash
# Build for web
expo build:web

# Install Vercel CLI
npm install -g vercel

# Deploy
cd web-build
vercel
```

### Update API URL for Production

In `src/services/api.js`:
```javascript
const API_URL = __DEV__ 
  ? 'http://localhost:5000/api'  // Development
  : 'https://your-api.onrender.com/api';  // Production
```

---

## Troubleshooting

### Common Backend Issues

**1. MongoDB Connection Failed**
```
Error: MongoServerError: bad auth
```
**Solution:** 
- Check username/password in connection string
- Ensure database user has correct permissions
- Check network access settings in MongoDB Atlas

**2. Port Already in Use**
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:**
```bash
# Find process using port 5000
lsof -i :5000

# Kill process
kill -9 <PID>

# Or change port in .env
PORT=5001
```

**3. JWT Errors**
```
Error: secretOrPrivateKey must have a value
```
**Solution:** Ensure JWT secrets are set in `.env` file

### Common Frontend Issues

**1. Network Request Failed**
```
[Error: Network request failed]
```
**Solution:**
- Check backend is running
- Update API URL for your platform (iOS/Android/Physical device)
- For physical device, use computer's IP address

**2. NativeWind Not Working**
```
Styles not applying
```
**Solution:**
- Clear cache: `npm start -- --clear`
- Check `tailwind.config.js` content paths
- Verify `babel.config.js` has NativeWind plugin

**3. Navigation Errors**
```
The action 'NAVIGATE' with payload {"name":"Home"} was not handled
```
**Solution:**
- Check screen names match navigation setup
- Ensure all screens are registered in navigator

### Performance Issues

**Backend Slow:**
- Add database indexes
- Enable MongoDB connection pooling
- Use caching for frequent queries

**Frontend Slow:**
- Implement pagination
- Use FlatList instead of ScrollView for long lists
- Add loading states
- Optimize images

---

## Production Checklist

### Security
- [ ] All JWT secrets are strong random strings
- [ ] MongoDB IP whitelist configured
- [ ] HTTPS enabled (automatic on Render)
- [ ] Rate limiting configured
- [ ] Input validation enabled
- [ ] CORS configured for production URL only

### Performance
- [ ] Database indexes created
- [ ] API responses cached where appropriate
- [ ] Frontend images optimized
- [ ] Lazy loading implemented

### Monitoring
- [ ] Error logging setup (Sentry recommended)
- [ ] Database monitoring enabled
- [ ] API health checks working

### Documentation
- [ ] API documentation updated
- [ ] README files complete
- [ ] Environment variables documented

---

## Support & Resources

### Documentation
- **Express.js:** https://expressjs.com/
- **MongoDB:** https://docs.mongodb.com/
- **React Navigation:** https://reactnavigation.org/
- **Expo:** https://docs.expo.dev/

### Communities
- Stack Overflow
- Reddit: r/reactnative, r/node
- Discord: Reactiflux

### Additional Tools
- **API Testing:** Postman, Thunder Client
- **MongoDB GUI:** MongoDB Compass
- **Code Quality:** ESLint, Prettier

---

## Next Steps

1. Add more features:
   - Budget tracking
   - Expense categories
   - Multi-currency support
   - Data visualization charts
   - Notifications

2. Improve UI/UX:
   - Add animations
   - Implement dark mode
   - Add onboarding screens
   - Improve accessibility

3. Scale application:
   - Add automated tests
   - Set up CI/CD pipeline
   - Implement analytics
   - Add crash reporting

Good luck with your Fare Tracker app! 🚀
