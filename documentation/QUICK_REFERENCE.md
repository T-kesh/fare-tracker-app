# 📋 Fare Tracker - Quick Reference Cheat Sheet

## 🚀 Quick Commands

### Backend
```bash
# Install & Start
cd backend
npm install
cp .env.example .env
npm run dev                    # Development
npm start                      # Production

# Test endpoints
curl http://localhost:5000/health
```

### Frontend
```bash
# Create & Start
npx create-expo-app fare-tracker-mobile
cd fare-tracker-mobile
npm install <dependencies>
npm start                      # Development
npm run ios                    # iOS simulator
npm run android                # Android emulator
```

---

## 📁 File Overview

### Backend Files (What Each Does)

| File | Purpose |
|------|---------|
| `server.js` | Starts the server, connects to MongoDB |
| `app.js` | Configures Express app with middleware |
| `config/db.js` | Handles MongoDB connection |
| `config/env.js` | Loads and validates environment variables |
| `models/User.js` | User data schema (name, email, password) |
| `models/FareEntry.js` | Fare data schema (price, transport type, etc.) |
| `controllers/authController.js` | Login, signup, logout logic |
| `controllers/fareController.js` | Create, read, update, delete fares |
| `routes/authRoutes.js` | Authentication endpoints |
| `routes/fareRoutes.js` | Fare management endpoints |
| `middleware/auth.js` | Protects routes (checks if user logged in) |
| `middleware/rateLimiter.js` | Prevents too many requests (anti-spam) |
| `utils/auth.js` | Creates and verifies JWT tokens |
| `utils/validation.js` | Validates user input (Joi schemas) |

### Frontend Screens

| Screen | What It Shows |
|--------|---------------|
| `SplashScreen.js` | Welcome/loading screen |
| `AuthScreen.js` | Login and signup forms |
| `HomeScreen.js` | Dashboard with charts and summary |
| `AddFareScreen.js` | Form to add new fare entry |
| `HistoryScreen.js` | List of all fare entries |
| `ProfileScreen.js` | User profile and settings |

---

## 🔑 Essential Environment Variables

```env
# Required
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/fare-tracker
JWT_ACCESS_SECRET=<32-char-random-string>
JWT_REFRESH_SECRET=<32-char-random-string>

# Optional (have defaults)
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:19006
```

---

## 📡 API Quick Reference

### Auth Endpoints
```bash
# Register
POST /api/auth/register
Body: { name, email, password }

# Login
POST /api/auth/login
Body: { email, password }
Returns: { user, accessToken }

# Logout
POST /api/auth/logout
Headers: Authorization: Bearer <token>
```

### Fare Endpoints
```bash
# Create Fare
POST /api/fares
Headers: Authorization: Bearer <token>
Body: { price, transportType, startPoint, endPoint }

# Get All Fares
GET /api/fares
Headers: Authorization: Bearer <token>

# Update Fare
PUT /api/fares/:id
Headers: Authorization: Bearer <token>
Body: { price: 600 }

# Delete Fare
DELETE /api/fares/:id
Headers: Authorization: Bearer <token>

# Monthly Summary
GET /api/fares/summary/monthly
Headers: Authorization: Bearer <token>
```

---

## 🎨 Common Code Patterns

### Backend: Create Protected Route
```javascript
// In routes file
router.post('/endpoint', 
  authenticate,              // Require login
  validateRequest(schema),   // Validate input
  controller.function        // Your logic
);
```

### Backend: Controller Pattern
```javascript
const myController = asyncHandler(async (req, res) => {
  // 1. Get data from req.body or req.params
  const { data } = req.body;
  
  // 2. Process data (database operations)
  const result = await Model.create(data);
  
  // 3. Send response
  res.status(201).json({
    success: true,
    data: result
  });
});
```

### Frontend: API Call
```javascript
// In service file
export const createSomething = async (data) => {
  const response = await api.post('/endpoint', data);
  return response.data;
};

// In component
try {
  const result = await createSomething(data);
  Alert.alert('Success', 'Done!');
} catch (error) {
  Alert.alert('Error', error.message);
}
```

### Frontend: Screen Structure
```javascript
const MyScreen = ({ navigation }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const result = await apiCall();
    setData(result);
    setLoading(false);
  };

  return (
    <View>
      {loading ? <Spinner /> : <Content />}
    </View>
  );
};
```

---

## 🐛 Common Issues & Solutions

### "MongoDB connection failed"
```bash
# Check:
1. Is MongoDB Atlas IP whitelist set to 0.0.0.0/0?
2. Is password correct in connection string?
3. Is database user created with read/write permissions?
```

### "Cannot connect to API from mobile"
```javascript
// iOS Simulator: Use localhost
const API_URL = 'http://localhost:5000/api';

// Android Emulator: Use 10.0.2.2
const API_URL = 'http://10.0.2.2:5000/api';

// Physical Device: Use computer's IP
const API_URL = 'http://192.168.1.100:5000/api';
```

### "Unauthorized (401) error"
```bash
# Check:
1. Is accessToken being sent in Authorization header?
2. Has token expired? Try refreshing
3. Is user logged in?
```

### "Styles not working (NativeWind)"
```bash
# Solutions:
npm start -- --clear        # Clear cache
# Check tailwind.config.js content paths
# Verify babel.config.js has nativewind plugin
```

---

## 📊 Data Models

### User
```javascript
{
  name: "John Doe",
  email: "john@example.com",
  password: "hashed_password",
  profilePicture: "url",
  createdAt: "date",
  updatedAt: "date"
}
```

### Fare Entry
```javascript
{
  user: "user_id",
  price: 500,
  transportType: "bus",    // bus, taxi, bike, etc.
  distance: 15.5,
  startPoint: "Ikeja",
  endPoint: "Victoria Island",
  trafficLevel: "high",    // low, medium, high
  date: "2024-01-15",
  notes: "Morning rush hour"
}
```

---

## 🔒 Security Checklist

### Before Deployment
- [ ] JWT secrets are strong (32+ characters)
- [ ] MongoDB IP whitelist restricted
- [ ] CORS set to production URL only
- [ ] Rate limiting enabled
- [ ] Environment variables set in hosting
- [ ] Database backups configured
- [ ] HTTPS enabled (automatic on Render)

---

## 📦 Essential Dependencies

### Backend
```json
{
  "express": "Web framework",
  "mongoose": "MongoDB ODM",
  "bcryptjs": "Password hashing",
  "jsonwebtoken": "JWT tokens",
  "joi": "Input validation",
  "helmet": "Security headers",
  "cors": "CORS handling",
  "express-rate-limit": "Rate limiting"
}
```

### Frontend
```json
{
  "@react-navigation": "Navigation",
  "nativewind": "Tailwind CSS",
  "axios": "HTTP client",
  "@react-native-async-storage": "Local storage",
  "react-native-chart-kit": "Charts",
  "date-fns": "Date utilities"
}
```

---

## 🎯 Testing Checklist

### Backend
- [ ] Register new user
- [ ] Login with correct credentials
- [ ] Login fails with wrong password
- [ ] Protected routes require token
- [ ] Create fare entry
- [ ] Get fare entries
- [ ] Update fare entry
- [ ] Delete fare entry
- [ ] Get weekly/monthly summary
- [ ] Export CSV

### Frontend
- [ ] Splash screen shows
- [ ] Can register new account
- [ ] Can login
- [ ] Dashboard loads data
- [ ] Can add fare entry
- [ ] History shows entries
- [ ] Can edit entry
- [ ] Can delete entry
- [ ] Profile shows user info
- [ ] Can logout

---

## 🌐 Deployment URLs

### Development
- Backend: `http://localhost:5000`
- Frontend: `http://localhost:19006`

### Production
- Backend: `https://your-app.onrender.com`
- Frontend: Built APK/IPA or web URL

---

## 💡 Pro Tips

1. **Generate JWT Secrets**
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

2. **Find Your IP (for mobile testing)**
   ```bash
   # Mac/Linux
   ifconfig | grep "inet "
   # Windows
   ipconfig
   ```

3. **Quick MongoDB Check**
   - Use MongoDB Compass to view data visually
   - Check Atlas dashboard for connection issues

4. **Debug Mobile App**
   - Shake device/simulator to open debug menu
   - Use React Native Debugger
   - Check Expo logs in terminal

5. **Reset Everything**
   ```bash
   # Backend
   rm -rf node_modules package-lock.json
   npm install
   
   # Frontend
   expo start --clear
   ```

---

## 📞 Quick Help

| Issue | Check |
|-------|-------|
| Server won't start | MongoDB connection string, port availability |
| Can't login | Check credentials, database connection |
| 401 errors | Token expired, check Authorization header |
| Styles broken | Clear cache, check tailwind config |
| API not reachable | Check API_URL in frontend, backend running |

---

**Print this page for quick reference! 📋**
