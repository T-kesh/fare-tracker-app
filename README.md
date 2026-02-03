# 🚗 Fare Tracker - Mobile Transport Expense Manager

A complete full-stack mobile application for tracking daily transport expenses with detailed analytics and reporting capabilities.

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![React Native](https://img.shields.io/badge/React_Native-Expo-blue.svg)](https://expo.dev/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-brightgreen.svg)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## 📱 Features

### For Users
- ✅ **Easy Fare Entry** - Quick input of transport expenses
- 📊 **Visual Analytics** - Pie charts showing spending by transport type
- 📅 **Weekly & Monthly Summaries** - Track spending patterns over time
- 📝 **Detailed History** - View, edit, and delete past entries
- 💾 **Export to CSV** - Download your data for external analysis
- 🔐 **Secure Authentication** - JWT-based user authentication
- 📱 **Mobile-First Design** - Optimized for iOS and Android

### For Developers
- 🏗️ **Clean Architecture** - Well-organized, maintainable codebase
- 📚 **Comprehensive Documentation** - Every file thoroughly commented
- 🔒 **Security Best Practices** - Rate limiting, input validation, password hashing
- 🚀 **Easy Deployment** - Ready for Render, Vercel, or any cloud platform
- 🧪 **Testing Ready** - Structured for unit and integration tests

---

## 🏗️ Tech Stack

### Backend
- **Runtime:** Node.js with Express.js
- **Database:** MongoDB Atlas
- **Authentication:** JWT (Access & Refresh Tokens)
- **Security:** Helmet, CORS, bcryptjs, Joi validation
- **Tools:** Mongoose, express-rate-limit, cookie-parser

### Frontend
- **Framework:** React Native (Expo)
- **Navigation:** React Navigation
- **Styling:** NativeWind (Tailwind CSS for React Native)
- **Charts:** React Native Chart Kit
- **State:** Context API
- **Storage:** AsyncStorage
- **HTTP Client:** Axios

---

## 📂 Project Structure

```
fare-tracker-app/
├── backend/                    # Node.js/Express API
│   ├── models/                # MongoDB schemas
│   │   ├── User.js           # User model
│   │   └── FareEntry.js      # Fare entry model
│   ├── controllers/           # Business logic
│   │   ├── authController.js
│   │   ├── profileController.js
│   │   └── fareController.js
│   ├── routes/                # API endpoints
│   │   ├── authRoutes.js
│   │   ├── profileRoutes.js
│   │   └── fareRoutes.js
│   ├── middleware/            # Custom middleware
│   │   ├── auth.js           # Authentication
│   │   ├── error.js          # Error handling
│   │   ├── rateLimiter.js    # Rate limiting
│   │   └── validation.js     # Request validation
│   ├── utils/                 # Utility functions
│   │   ├── auth.js           # JWT utilities
│   │   └── validation.js     # Joi schemas
│   ├── config/                # Configuration
│   │   ├── db.js             # Database connection
│   │   └── env.js            # Environment variables
│   ├── app.js                 # Express app setup
│   ├── server.js              # Server entry point
│   └── package.json
│
├── frontend-guide/            # React Native implementation guide
│   ├── REACT_NATIVE_GUIDE.md
│   └── NAVIGATION_AND_SCREENS.md
│
└── documentation/             # Project documentation
    ├── API_DOCUMENTATION.md
    └── SETUP_AND_DEPLOYMENT.md
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ installed
- MongoDB Atlas account (free tier)
- Expo CLI installed globally
- Git installed

### Backend Setup (5 minutes)

```bash
# 1. Navigate to backend folder
cd backend

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env

# 4. Edit .env with your MongoDB URI and JWT secrets

# 5. Start server
npm run dev
```

Server will start at `http://localhost:5000`

### Frontend Setup (5 minutes)

```bash
# 1. Create new Expo project
npx create-expo-app fare-tracker-mobile
cd fare-tracker-mobile

# 2. Install dependencies
npm install @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs
npm install nativewind axios @react-native-async-storage/async-storage
npm install react-native-chart-kit date-fns
# ... (see full list in frontend guide)

# 3. Copy frontend code from guides into src/ folder

# 4. Start app
npm start
```

📖 **Full setup instructions:** See [SETUP_AND_DEPLOYMENT.md](documentation/SETUP_AND_DEPLOYMENT.md)

---

## 📖 Documentation

### For Developers

1. **[API Documentation](documentation/API_DOCUMENTATION.md)**
   - All API endpoints
   - Request/response formats
   - Authentication guide
   - Error handling

2. **[React Native Guide](frontend-guide/REACT_NATIVE_GUIDE.md)**
   - Project setup
   - Screen implementations
   - API integration
   - State management

3. **[Navigation & Screens](frontend-guide/NAVIGATION_AND_SCREENS.md)**
   - Navigation setup
   - All screen components
   - Reusable components

4. **[Setup & Deployment](documentation/SETUP_AND_DEPLOYMENT.md)**
   - Environment setup
   - MongoDB configuration
   - Testing guide
   - Production deployment

---

## 🔑 Key Features Explained

### 1. Authentication System
- **Secure Registration/Login** - bcrypt password hashing
- **JWT Tokens** - Access tokens (15 min) + Refresh tokens (7 days)
- **HTTP-only Cookies** - XSS protection for refresh tokens
- **Session Management** - Automatic token refresh

### 2. Fare Entry Management
- **CRUD Operations** - Create, Read, Update, Delete fare entries
- **Rich Data Model** - Price, transport type, route, distance, traffic, notes
- **Filtering** - By date range, transport type
- **Pagination** - Efficient loading of large datasets

### 3. Analytics & Reporting
- **Weekly Summary** - Total spending for current week
- **Monthly Summary** - Total spending for current month
- **Pie Charts** - Visual breakdown by transport type
- **CSV Export** - Download complete history

### 4. Security Features
- **Rate Limiting** - Prevent abuse and brute force
- **Input Validation** - Joi schemas for all inputs
- **MongoDB Sanitization** - Prevent NoSQL injection
- **CORS** - Controlled cross-origin requests
- **Helmet** - Security headers

---

## 🎯 API Endpoints

### Authentication
```
POST   /api/auth/register       # Register new user
POST   /api/auth/login          # Login user
POST   /api/auth/refresh        # Refresh access token
POST   /api/auth/logout         # Logout user
GET    /api/auth/me             # Get current user
```

### Profile
```
GET    /api/profile             # Get user profile
PUT    /api/profile             # Update profile
DELETE /api/profile             # Delete account
```

### Fare Entries
```
POST   /api/fares               # Create fare entry
GET    /api/fares               # Get all entries (with filters)
GET    /api/fares/:id           # Get single entry
PUT    /api/fares/:id           # Update entry
DELETE /api/fares/:id           # Delete entry
GET    /api/fares/summary/weekly   # Weekly summary
GET    /api/fares/summary/monthly  # Monthly summary
GET    /api/fares/export/csv    # Export to CSV
```

📖 **Full API docs:** [API_DOCUMENTATION.md](documentation/API_DOCUMENTATION.md)

---

## 🎨 Screenshots

### Splash Screen
Welcome screen with app branding

### Authentication
Clean login/signup interface

### Dashboard
- Total monthly spending
- Quick stats cards
- Pie chart visualization
- Quick "Add Fare" button

### Add Fare Screen
- Price input
- Transport type selection
- Route (start/end points)
- Distance and traffic level
- Optional notes

### History Screen
- List of all fare entries
- Edit/Delete functionality
- Swipe actions
- Search and filter

### Profile Screen
- User information
- Export data option
- Settings
- Logout

---

## 🔐 Environment Variables

### Backend `.env`
```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
NODE_ENV=development
JWT_ACCESS_SECRET=your_access_secret_32chars
JWT_REFRESH_SECRET=your_refresh_secret_32chars
JWT_ACCESS_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d
CLIENT_URL=http://localhost:19006
```

### Generate Secrets
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## 🧪 Testing

### Backend Testing
```bash
# Manual testing with Postman/Thunder Client
# See API_DOCUMENTATION.md for example requests
```

### Frontend Testing
```bash
npm test
```

### End-to-End Testing
1. Register new user
2. Login
3. Add fare entries
4. View dashboard
5. Check history
6. Edit/delete entries
7. Export data
8. Logout

---

## 🚀 Deployment

### Backend (Render.com)
```bash
# Push to GitHub
git push origin main

# Deploy on Render.com
# 1. Connect GitHub repo
# 2. Add environment variables
# 3. Deploy
```

### Frontend (Expo)
```bash
# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios

# Deploy to web
expo build:web
vercel
```

📖 **Full deployment guide:** [SETUP_AND_DEPLOYMENT.md](documentation/SETUP_AND_DEPLOYMENT.md)

---

## 🛠️ Development Workflow

### 1. Clone Repository
```bash
git clone <repository-url>
cd fare-tracker-app
```

### 2. Setup Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env
npm run dev
```

### 3. Setup Frontend
```bash
# Follow frontend guide
# Copy code into new Expo project
npm start
```

### 4. Make Changes
- Backend: Edit files in `backend/`
- Frontend: Follow guide to implement screens

### 5. Test
- Test backend endpoints
- Test mobile app on simulator/emulator
- Verify all features work

### 6. Deploy
- Push to GitHub
- Deploy backend to Render
- Build mobile apps with EAS

---

## 📝 Code Quality

### Backend
- ✅ All functions documented
- ✅ Error handling implemented
- ✅ Input validation on all routes
- ✅ Security middleware applied
- ✅ Clean, readable code

### Frontend
- ✅ Component-based architecture
- ✅ Reusable components
- ✅ Clean navigation structure
- ✅ Responsive design
- ✅ Error handling

---

## 🤝 Contributing

Contributions are welcome! Here's how:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

Created with ❤️ for tracking transport expenses

---

## 🙏 Acknowledgments

- Express.js team for the excellent framework
- MongoDB team for the database
- React Navigation for mobile navigation
- Expo team for making React Native development easier
- All open-source contributors

---

## 📧 Support

Having issues? Check out:
1. [Setup Guide](documentation/SETUP_AND_DEPLOYMENT.md)
2. [API Documentation](documentation/API_DOCUMENTATION.md)
3. [Troubleshooting Section](documentation/SETUP_AND_DEPLOYMENT.md#troubleshooting)

Still stuck? Open an issue on GitHub!

---

## 🗺️ Roadmap

### Version 2.0 (Future)
- [ ] Dark mode
- [ ] Budget alerts
- [ ] Recurring expenses
- [ ] Multiple currencies
- [ ] Social sharing
- [ ] Advanced analytics
- [ ] Backup/restore
- [ ] Offline mode

---

**Built with Node.js, React Native, and MongoDB** 🚀

Happy coding! 💻
