# Fare Tracker API Documentation

## Table of Contents
1. [Overview](#overview)
2. [Getting Started](#getting-started)
3. [Authentication](#authentication)
4. [API Endpoints](#api-endpoints)
5. [Error Handling](#error-handling)
6. [Rate Limiting](#rate-limiting)

---

## Overview

The Fare Tracker API is a RESTful API for managing transport fare entries. It provides endpoints for user authentication, profile management, and fare entry CRUD operations.

**Base URL:** `http://localhost:5000`

**API Version:** 1.0.0

---

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `.env.example` to `.env`
   - Fill in your MongoDB connection string and JWT secrets
   ```bash
   cp .env.example .env
   ```

4. **Start the server**
   ```bash
   # Development mode with auto-restart
   npm run dev

   # Production mode
   npm start
   ```

### Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/fare-tracker` |
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment mode | `development` or `production` |
| `JWT_ACCESS_SECRET` | Secret for access tokens | Random string (min 32 chars) |
| `JWT_REFRESH_SECRET` | Secret for refresh tokens | Random string (min 32 chars) |
| `JWT_ACCESS_EXPIRE` | Access token expiration | `15m` |
| `JWT_REFRESH_EXPIRE` | Refresh token expiration | `7d` |
| `CLIENT_URL` | Frontend URL for CORS | `http://localhost:19006` |

---

## Authentication

The API uses JWT (JSON Web Tokens) for authentication.

### Token Types

1. **Access Token**
   - Short-lived (15 minutes)
   - Used for API requests
   - Sent in Authorization header

2. **Refresh Token**
   - Long-lived (7 days)
   - Used to get new access tokens
   - Stored in HTTP-only cookie or request body

### How to Authenticate

1. **Login or Register** to get tokens
2. **Include access token** in requests:
   ```
   Authorization: Bearer <access_token>
   ```
3. **Refresh tokens** when access token expires

---

## API Endpoints

### Health Check

#### GET /health
Check if server is running.

**Response:**
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

### Authentication Endpoints

#### POST /api/auth/register
Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2024-01-15T10:30:00.000Z"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Errors:**
- `400`: User already exists
- `400`: Validation error

---

#### POST /api/auth/login
Login with email and password.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "profilePicture": null
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Errors:**
- `401`: Invalid email or password

---

#### POST /api/auth/refresh
Get a new access token using refresh token.

**Request Body (or Cookie):**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Token refreshed successfully",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Errors:**
- `401`: Invalid or expired refresh token

---

#### POST /api/auth/logout
Logout current user.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

#### GET /api/auth/me
Get current logged-in user information.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "profilePicture": null,
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  }
}
```

---

### Profile Endpoints

#### GET /api/profile
Get user profile.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "profilePicture": "https://example.com/avatar.jpg",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  }
}
```

---

#### PUT /api/profile
Update user profile.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Request Body:**
```json
{
  "name": "John Updated",
  "profilePicture": "https://example.com/new-avatar.jpg"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Updated",
      "email": "john@example.com",
      "profilePicture": "https://example.com/new-avatar.jpg",
      "updatedAt": "2024-01-15T11:00:00.000Z"
    }
  }
}
```

---

#### DELETE /api/profile
Delete user account and all associated data.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Account deleted successfully"
}
```

---

### Fare Entry Endpoints

#### POST /api/fares
Create a new fare entry.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Request Body:**
```json
{
  "price": 500,
  "transportType": "bus",
  "distance": 15.5,
  "startPoint": "Ikeja",
  "endPoint": "Victoria Island",
  "trafficLevel": "high",
  "date": "2024-01-15T08:30:00.000Z",
  "notes": "Morning rush hour"
}
```

**Field Details:**
- `price` (required): Fare amount (number)
- `transportType` (required): One of: `bus`, `taxi`, `bike`, `motorcycle`, `train`, `car`, `boat`, `other`
- `distance` (optional): Distance in km (number)
- `startPoint` (required): Starting location (string, max 100 chars)
- `endPoint` (required): Destination (string, max 100 chars)
- `trafficLevel` (optional): One of: `low`, `medium`, `high`
- `date` (optional): Journey date (defaults to now)
- `notes` (optional): Additional notes (string, max 500 chars)

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Fare entry created successfully",
  "data": {
    "fareEntry": {
      "_id": "507f1f77bcf86cd799439011",
      "user": "507f191e810c19729de860ea",
      "price": 500,
      "transportType": "bus",
      "distance": 15.5,
      "startPoint": "Ikeja",
      "endPoint": "Victoria Island",
      "trafficLevel": "high",
      "date": "2024-01-15T08:30:00.000Z",
      "notes": "Morning rush hour",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  }
}
```

---

#### GET /api/fares
Get all fare entries with filtering and pagination.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Query Parameters:**
- `startDate` (optional): Filter entries after this date
- `endDate` (optional): Filter entries before this date
- `transportType` (optional): Filter by transport type
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20)
- `sort` (optional): Sort field (default: `-date` for newest first)

**Example:**
```
GET /api/fares?startDate=2024-01-01&transportType=bus&page=1&limit=10
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "fareEntries": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "price": 500,
        "transportType": "bus",
        "startPoint": "Ikeja",
        "endPoint": "Victoria Island",
        "date": "2024-01-15T08:30:00.000Z"
      }
    ],
    "pagination": {
      "total": 45,
      "page": 1,
      "limit": 10,
      "pages": 5
    }
  }
}
```

---

#### GET /api/fares/:id
Get a single fare entry by ID.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "fareEntry": {
      "_id": "507f1f77bcf86cd799439011",
      "user": "507f191e810c19729de860ea",
      "price": 500,
      "transportType": "bus",
      "distance": 15.5,
      "startPoint": "Ikeja",
      "endPoint": "Victoria Island",
      "trafficLevel": "high",
      "date": "2024-01-15T08:30:00.000Z",
      "notes": "Morning rush hour"
    }
  }
}
```

**Errors:**
- `404`: Fare entry not found

---

#### PUT /api/fares/:id
Update a fare entry.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Request Body (all fields optional):**
```json
{
  "price": 600,
  "notes": "Updated notes"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Fare entry updated successfully",
  "data": {
    "fareEntry": {
      "_id": "507f1f77bcf86cd799439011",
      "price": 600,
      "notes": "Updated notes"
    }
  }
}
```

**Errors:**
- `404`: Fare entry not found

---

#### DELETE /api/fares/:id
Delete a fare entry.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Fare entry deleted successfully"
}
```

**Errors:**
- `404`: Fare entry not found

---

#### GET /api/fares/summary/weekly
Get weekly summary of fare spending.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "period": {
      "start": "2024-01-14T00:00:00.000Z",
      "end": "2024-01-20T23:59:59.999Z",
      "type": "weekly"
    },
    "summary": {
      "total": 5500,
      "count": 12,
      "byTransportType": [
        {
          "transportType": "bus",
          "total": 3000,
          "count": 8
        },
        {
          "transportType": "taxi",
          "total": 2500,
          "count": 4
        }
      ]
    },
    "entries": [...]
  }
}
```

---

#### GET /api/fares/summary/monthly
Get monthly summary of fare spending.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response:** Same structure as weekly summary

---

#### GET /api/fares/export/csv
Export fare entries to CSV file.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Query Parameters:**
- `startDate` (optional): Export entries after this date
- `endDate` (optional): Export entries before this date

**Response:** CSV file download
```csv
Date,Transport Type,Price,Start Point,End Point,Distance,Traffic Level,Notes
2024-01-15,bus,500,Ikeja,Victoria Island,15.5,high,"Morning rush hour"
```

---

## Error Handling

All errors follow this format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Detail 1", "Detail 2"]
}
```

### Common HTTP Status Codes

- `200`: Success
- `201`: Created
- `400`: Bad Request (validation error, invalid data)
- `401`: Unauthorized (not logged in or invalid token)
- `404`: Not Found
- `429`: Too Many Requests (rate limit exceeded)
- `500`: Internal Server Error

---

## Rate Limiting

The API implements rate limiting to prevent abuse:

### Limits by Route Type

| Route Type | Limit | Window |
|------------|-------|--------|
| General API | 100 requests | 15 minutes |
| Auth (login/signup) | 10 requests | 15 minutes |
| Data Modification | 30 requests | 1 minute |
| Read Operations | 60 requests | 1 minute |

### Rate Limit Headers

Check these headers in the response:
- `RateLimit-Limit`: Total requests allowed
- `RateLimit-Remaining`: Requests remaining
- `RateLimit-Reset`: When the limit resets

### Rate Limit Exceeded Response

```json
{
  "success": false,
  "message": "Too many requests from this IP, please try again later."
}
```

---

## Security Features

1. **Helmet**: Security headers
2. **CORS**: Cross-origin request control
3. **MongoDB Sanitize**: NoSQL injection prevention
4. **Rate Limiting**: Brute force protection
5. **JWT**: Secure authentication
6. **bcrypt**: Password hashing
7. **HTTP-only Cookies**: XSS protection for refresh tokens
8. **Request Size Limit**: 10kb payload limit

---

## Support

For issues or questions, please contact the development team.
