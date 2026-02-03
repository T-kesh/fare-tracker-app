# Fare Tracker Mobile App - Frontend Guide

## Table of Contents
1. [Project Setup](#project-setup)
2. [Project Structure](#project-structure)
3. [Installation & Running](#installation--running)
4. [Screen Implementations](#screen-implementations)
5. [API Integration](#api-integration)
6. [State Management](#state-management)
7. [Navigation](#navigation)

---

## Project Setup

### Prerequisites
- Node.js (v14 or higher)
- Expo CLI
- iOS Simulator (Mac) or Android Emulator

### Create New Expo Project

```bash
# Install Expo CLI globally
npm install -g expo-cli

# Create new project
npx create-expo-app fare-tracker-mobile

# Navigate to project
cd fare-tracker-mobile
```

### Install Dependencies

```bash
# Navigation
npm install @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs
npm install react-native-screens react-native-safe-area-context

# UI Libraries
npm install nativewind
npm install --save-dev tailwindcss@3.3.2

# Icons
npm install @expo/vector-icons

# Forms and Validation
npm install react-hook-form

# API and Storage
npm install axios @react-native-async-storage/async-storage

# Charts
npm install react-native-chart-kit react-native-svg

# Date handling
npm install date-fns

# CSV Export
npm install react-native-csv
```

### Setup NativeWind (Tailwind CSS)

1. **Create tailwind.config.js**
```javascript
// tailwind.config.js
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

2. **Create babel.config.js**
```javascript
// babel.config.js
module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: ["nativewind/babel"],
  };
};
```

---

## Project Structure

```
fare-tracker-mobile/
├── App.js                      # Main app entry point
├── app.json                    # Expo configuration
├── babel.config.js             # Babel configuration
├── tailwind.config.js          # Tailwind configuration
├── package.json
└── src/
    ├── screens/                # All screen components
    │   ├── SplashScreen.js
    │   ├── AuthScreen.js
    │   ├── HomeScreen.js
    │   ├── AddFareScreen.js
    │   ├── HistoryScreen.js
    │   └── ProfileScreen.js
    ├── components/             # Reusable components
    │   ├── Button.js
    │   ├── Input.js
    │   ├── FareCard.js
    │   ├── Chart.js
    │   └── LoadingSpinner.js
    ├── navigation/             # Navigation setup
    │   └── AppNavigator.js
    ├── services/               # API services
    │   ├── api.js
    │   └── auth.js
    ├── context/                # Context providers
    │   └── AuthContext.js
    ├── utils/                  # Utility functions
    │   ├── storage.js
    │   └── validators.js
    └── constants/              # Constants and config
        └── colors.js
```

---

## Installation & Running

### Development

```bash
# Start Expo development server
npm start

# Or specific platform
npm run ios      # iOS simulator
npm run android  # Android emulator
npm run web      # Web browser
```

### Build for Production

```bash
# Install EAS CLI
npm install -g eas-cli

# Configure EAS
eas build:configure

# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios
```

---

## Screen Implementations

### 1. App.js (Main Entry)

```javascript
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from './src/context/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <AuthProvider>
      <StatusBar style="auto" />
      <AppNavigator />
    </AuthProvider>
  );
}
```

### 2. Splash Screen

**File: `src/screens/SplashScreen.js`**

```javascript
import React, { useEffect } from 'react';
import { View, Text, Image, ActivityIndicator } from 'react-native';

const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    // Simulate loading and check if user is logged in
    setTimeout(() => {
      // Replace with actual auth check
      navigation.replace('Auth');
    }, 2000);
  }, []);

  return (
    <View className="flex-1 bg-blue-600 justify-center items-center">
      <Text className="text-white text-4xl font-bold mb-4">
        Fare Tracker
      </Text>
      <Text className="text-white text-lg mb-8">
        Track Your Transport Expenses
      </Text>
      <ActivityIndicator size="large" color="#ffffff" />
    </View>
  );
};

export default SplashScreen;
```

### 3. Authentication Screen

**File: `src/screens/AuthScreen.js`**

```javascript
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert
} from 'react-native';
import { useAuth } from '../context/AuthContext';

const AuthScreen = ({ navigation }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, register } = useAuth();

  const handleSubmit = async () => {
    if (!email || !password || (!isLogin && !name)) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await register(name, email, password);
      }
      navigation.replace('Main');
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-white"
    >
      <View className="flex-1 px-6 justify-center">
        <Text className="text-3xl font-bold text-center mb-8">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </Text>

        {!isLogin && (
          <TextInput
            className="border border-gray-300 rounded-lg px-4 py-3 mb-4"
            placeholder="Full Name"
            value={name}
            onChangeText={setName}
          />
        )}

        <TextInput
          className="border border-gray-300 rounded-lg px-4 py-3 mb-4"
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TextInput
          className="border border-gray-300 rounded-lg px-4 py-3 mb-6"
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity
          className="bg-blue-600 rounded-lg py-4 mb-4"
          onPress={handleSubmit}
          disabled={loading}
        >
          <Text className="text-white text-center font-bold text-lg">
            {loading ? 'Loading...' : isLogin ? 'Login' : 'Sign Up'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
          <Text className="text-center text-blue-600">
            {isLogin
              ? "Don't have an account? Sign Up"
              : 'Already have an account? Login'}
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default AuthScreen;
```

### 4. Home/Dashboard Screen

**File: `src/screens/HomeScreen.js`**

```javascript
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl
} from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { Ionicons } from '@expo/vector-icons';
import { fareService } from '../services/api';

const HomeScreen = ({ navigation }) => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchSummary = async () => {
    try {
      const data = await fareService.getMonthlySummary();
      setSummary(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  const chartData = summary?.summary.byTransportType.map((item, index) => ({
    name: item.transportType,
    population: item.total,
    color: colors[index % colors.length],
    legendFontColor: '#7F7F7F',
    legendFontSize: 12
  })) || [];

  return (
    <ScrollView
      className="flex-1 bg-gray-50"
      refreshControl={
        <RefreshControl refreshing={loading} onRefresh={fetchSummary} />
      }
    >
      {/* Header */}
      <View className="bg-blue-600 px-6 pt-12 pb-8">
        <Text className="text-white text-2xl font-bold mb-2">
          Monthly Summary
        </Text>
        <Text className="text-white text-4xl font-bold">
          ₦{summary?.summary.total.toLocaleString() || '0'}
        </Text>
        <Text className="text-white opacity-80">
          {summary?.summary.count || 0} trips this month
        </Text>
      </View>

      {/* Quick Stats */}
      <View className="px-6 py-4">
        <View className="flex-row justify-between mb-4">
          <StatCard
            title="Weekly"
            value={`₦${weeklyTotal}`}
            icon="calendar-outline"
          />
          <StatCard
            title="Daily Avg"
            value={`₦${dailyAvg}`}
            icon="trending-up-outline"
          />
        </View>

        {/* Chart */}
        {chartData.length > 0 && (
          <View className="bg-white rounded-lg p-4 mb-4">
            <Text className="text-lg font-bold mb-4">
              Spending by Transport Type
            </Text>
            <PieChart
              data={chartData}
              width={300}
              height={200}
              chartConfig={{
                color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`
              }}
              accessor="population"
              backgroundColor="transparent"
              paddingLeft="15"
            />
          </View>
        )}

        {/* Quick Actions */}
        <TouchableOpacity
          className="bg-blue-600 rounded-lg py-4 flex-row justify-center items-center"
          onPress={() => navigation.navigate('AddFare')}
        >
          <Ionicons name="add-circle-outline" size={24} color="white" />
          <Text className="text-white font-bold text-lg ml-2">
            Add New Fare
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const StatCard = ({ title, value, icon }) => (
  <View className="bg-white rounded-lg p-4 flex-1 mr-2">
    <Ionicons name={icon} size={24} color="#2563eb" />
    <Text className="text-gray-500 text-sm mt-2">{title}</Text>
    <Text className="text-xl font-bold">{value}</Text>
  </View>
);

const colors = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export default HomeScreen;
```

### 5. Add Fare Screen

**File: `src/screens/AddFareScreen.js`**

```javascript
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { fareService } from '../services/api';

const transportTypes = ['bus', 'taxi', 'bike', 'motorcycle', 'train', 'car', 'boat', 'other'];
const trafficLevels = ['low', 'medium', 'high'];

const AddFareScreen = ({ navigation }) => {
  const [formData, setFormData] = useState({
    price: '',
    transportType: 'bus',
    distance: '',
    startPoint: '',
    endPoint: '',
    trafficLevel: 'medium',
    notes: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!formData.price || !formData.startPoint || !formData.endPoint) {
      Alert.alert('Error', 'Please fill in required fields');
      return;
    }

    setLoading(true);
    try {
      await fareService.createFareEntry({
        ...formData,
        price: parseFloat(formData.price),
        distance: formData.distance ? parseFloat(formData.distance) : null
      });
      
      Alert.alert('Success', 'Fare entry added successfully');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-white px-6 py-4">
      <Text className="text-2xl font-bold mb-6">Add New Fare</Text>

      <Text className="text-gray-700 mb-2">Price (₦) *</Text>
      <TextInput
        className="border border-gray-300 rounded-lg px-4 py-3 mb-4"
        placeholder="Enter amount"
        keyboardType="numeric"
        value={formData.price}
        onChangeText={(text) => setFormData({...formData, price: text})}
      />

      <Text className="text-gray-700 mb-2">Transport Type *</Text>
      <View className="border border-gray-300 rounded-lg mb-4">
        <Picker
          selectedValue={formData.transportType}
          onValueChange={(value) => setFormData({...formData, transportType: value})}
        >
          {transportTypes.map((type) => (
            <Picker.Item key={type} label={type.charAt(0).toUpperCase() + type.slice(1)} value={type} />
          ))}
        </Picker>
      </View>

      <Text className="text-gray-700 mb-2">Start Point *</Text>
      <TextInput
        className="border border-gray-300 rounded-lg px-4 py-3 mb-4"
        placeholder="e.g., Ikeja"
        value={formData.startPoint}
        onChangeText={(text) => setFormData({...formData, startPoint: text})}
      />

      <Text className="text-gray-700 mb-2">End Point *</Text>
      <TextInput
        className="border border-gray-300 rounded-lg px-4 py-3 mb-4"
        placeholder="e.g., Victoria Island"
        value={formData.endPoint}
        onChangeText={(text) => setFormData({...formData, endPoint: text})}
      />

      <Text className="text-gray-700 mb-2">Distance (km)</Text>
      <TextInput
        className="border border-gray-300 rounded-lg px-4 py-3 mb-4"
        placeholder="Optional"
        keyboardType="numeric"
        value={formData.distance}
        onChangeText={(text) => setFormData({...formData, distance: text})}
      />

      <Text className="text-gray-700 mb-2">Traffic Level</Text>
      <View className="border border-gray-300 rounded-lg mb-4">
        <Picker
          selectedValue={formData.trafficLevel}
          onValueChange={(value) => setFormData({...formData, trafficLevel: value})}
        >
          {trafficLevels.map((level) => (
            <Picker.Item key={level} label={level.charAt(0).toUpperCase() + level.slice(1)} value={level} />
          ))}
        </Picker>
      </View>

      <Text className="text-gray-700 mb-2">Notes</Text>
      <TextInput
        className="border border-gray-300 rounded-lg px-4 py-3 mb-6"
        placeholder="Optional notes"
        multiline
        numberOfLines={3}
        value={formData.notes}
        onChangeText={(text) => setFormData({...formData, notes: text})}
      />

      <TouchableOpacity
        className="bg-blue-600 rounded-lg py-4 mb-4"
        onPress={handleSubmit}
        disabled={loading}
      >
        <Text className="text-white text-center font-bold text-lg">
          {loading ? 'Saving...' : 'Save Fare Entry'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        className="border border-gray-300 rounded-lg py-4"
        onPress={() => navigation.goBack()}
      >
        <Text className="text-gray-700 text-center font-bold text-lg">
          Cancel
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default AddFareScreen;
```

---

## API Integration

### API Service Setup

**File: `src/services/api.js`**

```javascript
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = 'http://localhost:5000/api'; // Change for production

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = await AsyncStorage.getItem('refreshToken');
        const response = await axios.post(`${API_URL}/auth/refresh`, {
          refreshToken,
        });

        const { accessToken } = response.data.data;
        await AsyncStorage.setItem('accessToken', accessToken);

        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        // Refresh failed, logout user
        await AsyncStorage.multiRemove(['accessToken', 'refreshToken', 'user']);
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// Auth services
export const authService = {
  register: async (name, email, password) => {
    const response = await api.post('/auth/register', { name, email, password });
    return response.data;
  },

  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  logout: async () => {
    const response = await api.post('/auth/logout');
    await AsyncStorage.multiRemove(['accessToken', 'refreshToken', 'user']);
    return response.data;
  },
};

// Fare services
export const fareService = {
  createFareEntry: async (data) => {
    const response = await api.post('/fares', data);
    return response.data;
  },

  getFareEntries: async (params) => {
    const response = await api.get('/fares', { params });
    return response.data;
  },

  updateFareEntry: async (id, data) => {
    const response = await api.put(`/fares/${id}`, data);
    return response.data;
  },

  deleteFareEntry: async (id) => {
    const response = await api.delete(`/fares/${id}`);
    return response.data;
  },

  getWeeklySummary: async () => {
    const response = await api.get('/fares/summary/weekly');
    return response.data.data;
  },

  getMonthlySummary: async () => {
    const response = await api.get('/fares/summary/monthly');
    return response.data.data;
  },

  exportToCSV: async () => {
    const response = await api.get('/fares/export/csv');
    return response.data;
  },
};

export default api;
```

---

## Context Setup

**File: `src/context/AuthContext.js`**

```javascript
import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authService } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const userData = await AsyncStorage.getItem('user');
      if (userData) {
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.error('Error loading user:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    const response = await authService.login(email, password);
    const { user, accessToken } = response.data;
    
    await AsyncStorage.setItem('user', JSON.stringify(user));
    await AsyncStorage.setItem('accessToken', accessToken);
    setUser(user);
  };

  const register = async (name, email, password) => {
    const response = await authService.register(name, email, password);
    const { user, accessToken } = response.data;
    
    await AsyncStorage.setItem('user', JSON.stringify(user));
    await AsyncStorage.setItem('accessToken', accessToken);
    setUser(user);
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      await AsyncStorage.multiRemove(['user', 'accessToken', 'refreshToken']);
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
```

---

This guide covers the essential setup. Would you like me to continue with Navigation setup and additional screens?
