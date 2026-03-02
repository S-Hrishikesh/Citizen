# CitiZen API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication
Most endpoints require JWT authentication via `Authorization: Bearer {token}` header.

---

## Issues Endpoints

### Get All Issues
```http
GET /issues?status=OPEN&category=category-id&priority=HIGH&page=1&limit=20
```

**Query Parameters:**
- `status` (optional): OPEN, IN_PROGRESS, RESOLVED, CLOSED, ARCHIVED
- `category` (optional): Category ID
- `priority` (optional): LOW, MEDIUM, HIGH, CRITICAL
- `page` (optional, default: 1): Page number
- `limit` (optional, default: 20): Items per page

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "issue-id",
      "title": "Pothole on Main Street",
      "description": "Large pothole at intersection",
      "category": { "_id": "cat-id", "name": "Infrastructure" },
      "location": {
        "address": "123 Main St",
        "latitude": 40.7128,
        "longitude": -74.0060,
        "ward": "Ward 1",
        "district": "Downtown"
      },
      "status": "OPEN",
      "priority": "HIGH",
      "reportedBy": { "_id": "user-id", "name": "John Citizen" },
      "assignedTo": null,
      "comments": [],
      "statusHistory": [],
      "createdAt": "2024-01-01T10:00:00Z",
      "updatedAt": "2024-01-01T10:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "totalItems": 50,
    "totalPages": 3
  }
}
```

### Create New Issue
```http
POST /issues
Content-Type: application/json

{
  "title": "String (required)",
  "description": "String (required)",
  "category": "Category ID (required)",
  "location": {
    "address": "String (required)",
    "latitude": "Number (optional)",
    "longitude": "Number (optional)",
    "ward": "String (optional)",
    "district": "String (optional)"
  },
  "reportedBy": "User ID (required)",
  "priority": "LOW|MEDIUM|HIGH|CRITICAL (optional, default: MEDIUM)"
}
```

**Response:** 201 Created
```json
{
  "success": true,
  "data": { /* Issue object */ },
  "message": "Issue created successfully"
}
```

### Get Issue Details
```http
GET /issues/:id
```

**Response:** 200 OK
```json
{
  "success": true,
  "data": { /* Complete issue object with all details */ }
}
```

### Update Issue
```http
PUT /issues/:id
Content-Type: application/json

{
  "title": "String (optional)",
  "description": "String (optional)",
  "status": "OPEN|IN_PROGRESS|RESOLVED|CLOSED|ARCHIVED (optional)",
  "priority": "LOW|MEDIUM|HIGH|CRITICAL (optional)",
  "assignedTo": "User ID (optional)",
  "location": { /* Update location */ },
  "changedBy": "User ID (for status changes)",
  "statusNotes": "String (optional)"
}
```

**Response:** 200 OK

### Add Comment to Issue
```http
POST /issues/:id/comments
Content-Type: application/json

{
  "text": "String (required)",
  "author": "User ID (required)"
}
```

**Response:** 201 Created

### Delete Issue
```http
DELETE /issues/:id
```

**Response:** 200 OK

---

## Users Endpoints

### Register User
```http
POST /users/register
Content-Type: application/json

{
  "name": "String (required)",
  "email": "String (required, must be valid email)",
  "password": "String (required, min 6 chars)",
  "phone": "String (optional)",
  "role": "CITIZEN|OFFICIAL|ADMIN (optional, default: CITIZEN)"
}
```

**Response:** 201 Created
```json
{
  "success": true,
  "data": { /* User object */ },
  "token": "JWT_TOKEN",
  "message": "User registered successfully"
}
```

### Login User
```http
POST /users/login
Content-Type: application/json

{
  "email": "String (required)",
  "password": "String (required)"
}
```

**Response:** 200 OK

### Get All Users
```http
GET /users
```

**Response:** 200 OK
```json
{
  "success": true,
  "data": [
    {
      "_id": "user-id",
      "name": "John Citizen",
      "email": "john@example.com",
      "phone": "555-0101",
      "role": "CITIZEN",
      "isActive": true,
      "issuesReported": 5,
      "issuesResolved": 0,
      "createdAt": "2024-01-01T10:00:00Z"
    }
  ]
}
```

### Get User Details
```http
GET /users/:id
```

**Response:** 200 OK

### Update User
```http
PUT /users/:id
Content-Type: application/json

{
  "name": "String (optional)",
  "phone": "String (optional)",
  "address": "String (optional)",
  "city": "String (optional)",
  "profilePicture": "URL (optional)"
}
```

**Response:** 200 OK

### Change Password
```http
POST /users/:id/change-password
Content-Type: application/json

{
  "currentPassword": "String (required)",
  "newPassword": "String (required, min 6 chars)"
}
```

**Response:** 200 OK

---

## Categories Endpoints

### Get All Categories
```http
GET /categories
```

**Response:** 200 OK
```json
{
  "success": true,
  "data": [
    {
      "_id": "cat-id",
      "name": "Infrastructure",
      "description": "Roads, bridges, utilities",
      "icon": "🏗️",
      "color": "#EF4444",
      "isActive": true,
      "totalIssues": 10,
      "resolvedIssues": 3,
      "createdAt": "2024-01-01T10:00:00Z"
    }
  ]
}
```

### Create Category
```http
POST /categories
Content-Type: application/json

{
  "name": "String (required)",
  "description": "String (optional)",
  "icon": "String (optional)",
  "color": "Hex color code (optional)"
}
```

**Response:** 201 Created

### Get Category Details
```http
GET /categories/:id
```

**Response:** 200 OK

### Update Category
```http
PUT /categories/:id
Content-Type: application/json

{
  "name": "String (optional)",
  "description": "String (optional)",
  "icon": "String (optional)",
  "color": "Hex color code (optional)",
  "isActive": "Boolean (optional)"
}
```

**Response:** 200 OK

### Delete Category
```http
DELETE /categories/:id
```

**Response:** 200 OK

---

## Statistics Endpoints

### Get Overview Statistics
```http
GET /statistics/overview
```

**Response:** 200 OK
```json
{
  "success": true,
  "data": {
    "issues": {
      "total": 100,
      "open": 30,
      "inProgress": 40,
      "resolved": 20,
      "closed": 10
    },
    "users": {
      "totalCitizens": 500,
      "totalOfficials": 50
    },
    "metrics": {
      "resolutionRate": "30.00%"
    }
  }
}
```

### Get Statistics by Category
```http
GET /statistics/by-category
```

**Response:** 200 OK

### Get Statistics by Status
```http
GET /statistics/by-status
```

**Response:** 200 OK
```json
{
  "success": true,
  "data": {
    "OPEN": 30,
    "IN_PROGRESS": 40,
    "RESOLVED": 20,
    "CLOSED": 10,
    "ARCHIVED": 0
  }
}
```

### Get Statistics by Priority
```http
GET /statistics/by-priority
```

**Response:** 200 OK

### Get Top Contributors
```http
GET /statistics/top-contributors
```

**Response:** 200 OK
```json
{
  "success": true,
  "data": [
    {
      "_id": "user-id",
      "name": "John Citizen",
      "email": "john@example.com",
      "issuesReported": 15,
      "issuesResolved": 5
    }
  ]
}
```

### Get 30-Day Issue Trend
```http
GET /statistics/trend/issues
```

**Response:** 200 OK
```json
{
  "success": true,
  "data": [
    {
      "_id": "2024-01-01",
      "count": 5
    },
    {
      "_id": "2024-01-02",
      "count": 3
    }
  ]
}
```

### Get Resolution Time Statistics
```http
GET /statistics/resolution-time
```

**Response:** 200 OK
```json
{
  "success": true,
  "data": {
    "averageTimeToResolve": "5.25",
    "medianTimeToResolve": "4.50",
    "totalResolved": 50
  }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "errors": [
    {
      "field": "email",
      "message": "Valid email is required"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "error": "Invalid credentials"
}
```

### 404 Not Found
```json
{
  "error": "Issue not found"
}
```

### 409 Conflict
```json
{
  "error": "Email already registered"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal Server Error"
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 500 | Internal Server Error |

---

## Example Workflow

### 1. Register as a Citizen
```bash
curl -X POST http://localhost:3000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "phone": "555-0001"
  }'
```

### 2. Get Categories
```bash
curl http://localhost:3000/api/categories
```

### 3. Report an Issue
```bash
curl -X POST http://localhost:3000/api/issues \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Pothole on Main Street",
    "description": "Large pothole at intersection",
    "category": "category-id",
    "location": {
      "address": "123 Main Street",
      "ward": "Ward 1"
    },
    "reportedBy": "user-id"
  }'
```

### 4. View Statistics
```bash
curl http://localhost:3000/api/statistics/overview
```

---

## Rate Limiting
Currently, there is no rate limiting implemented. It is recommended to add rate limiting middleware in production environments.

## Future Enhancements
- OAuth2 authentication
- API key-based authentication
- WebSocket support for real-time updates
- Advanced filtering and search
- Image upload support
- Geospatial queries
