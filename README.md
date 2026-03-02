# CitiZen - Issue Processing System

A comprehensive backend system for managing citizen-reported city issues such as infrastructure complaints, service disruptions, and maintenance requests.

## 🎯 Features

- **Issue Management**: Create, track, and manage citizen-reported issues
- **Category Organization**: Organize issues by predefined categories
- **Location Tracking**: Geolocation support for issue pinpointing
- **User Roles**: Support for Citizens, Officials, and Admins
- **Status Tracking**: Track issue lifecycle from creation to resolution
- **Priority Levels**: Categorize issues by priority (Low, Medium, High, Critical)
- **Comments & History**: Track status changes and add comments to issues
- **Statistics Dashboard**: Comprehensive analytics and reporting
- **REST API**: Full-featured REST API with validation

## 📋 Prerequisites

- Node.js v14.0 or higher
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## 🚀 Quick Start

### 1. Installation

```bash
# Clone the repository
git clone <repository-url>
cd CitiZen

# Install dependencies
npm install
```

### 2. Environment Setup

```bash
# Copy environment template
cp .env.example .env

# Edit .env with your configuration
# - Set MONGODB_URI to your MongoDB connection string
# - Set JWT_SECRET to a strong secret key
```

### 3. Start MongoDB

```bash
# If running locally
mongod

# Or use MongoDB Atlas and update MONGODB_URI in .env
```

### 4. Run the Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The server will be available at `http://localhost:3000`

## 📚 API Documentation

### Health Check
```
GET /api/health
```

### Issues
- `GET /api/issues` - Get all issues (with filters)
- `POST /api/issues` - Create a new issue
- `GET /api/issues/:id` - Get issue details
- `PUT /api/issues/:id` - Update issue
- `POST /api/issues/:id/comments` - Add comment
- `DELETE /api/issues/:id` - Delete issue

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user details
- `PUT /api/users/:id` - Update user
- `POST /api/users/:id/change-password` - Change password

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category
- `GET /api/categories/:id` - Get category details
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Statistics
- `GET /api/statistics/overview` - Overall statistics
- `GET /api/statistics/by-category` - Stats by category
- `GET /api/statistics/by-status` - Stats by status
- `GET /api/statistics/by-priority` - Stats by priority
- `GET /api/statistics/top-contributors` - Top contributors
- `GET /api/statistics/trend/issues` - 30-day issue trend
- `GET /api/statistics/resolution-time` - Resolution time metrics

## 📁 Project Structure

```
CitiZen/
├── src/
│   ├── server.js                 # Main Express server
│   ├── models/                   # Database models
│   │   ├── Issue.js             # Issue schema
│   │   ├── User.js              # User schema
│   │   └── Category.js          # Category schema
│   └── routes/                   # API routes
│       ├── issues.js            # Issue endpoints
│       ├── users.js             # User endpoints
│       ├── categories.js        # Category endpoints
│       └── statistics.js        # Statistics endpoints
├── scripts/
│   └── seedDatabase.js          # Database seeding script
├── package.json
├── .env.example
└── README.md
```

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT-based authentication
- Input validation with express-validator
- CORS protection with helmet
- Request validation and sanitization

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm test -- --coverage
```

## 📊 Database Models

### Issue
- Title, Description
- Category reference
- Location (address, coordinates, ward, district)
- Status (OPEN, IN_PROGRESS, RESOLVED, CLOSED, ARCHIVED)
- Priority (LOW, MEDIUM, HIGH, CRITICAL)
- Reporter user reference
- Assigned to user
- Comments with history
- Status change history
- Attachments

### User
- Name, Email, Phone
- Role (CITIZEN, OFFICIAL, ADMIN)
- Password (hashed)
- Department (for officials)
- Address, City
- Activity metrics (issues reported, resolved)
- Profile picture

### Category
- Name, Description
- Icon and color
- Active status
- Statistics (total issues, resolved issues)

## 🔄 Issue Lifecycle

1. **OPEN**: Issue reported by citizen
2. **IN_PROGRESS**: Official assigned and working on it
3. **RESOLVED**: Issue resolved
4. **CLOSED**: Issue closed (no further action needed)
5. **ARCHIVED**: Issue archived for history

## 📈 Key Endpoints Examples

### Create an Issue
```json
POST /api/issues
{
  "title": "Pothole on Main Street",
  "description": "Large pothole causing traffic hazard",
  "category": "infrastructure-id",
  "location": {
    "address": "123 Main Street, City",
    "latitude": 40.7128,
    "longitude": -74.0060,
    "ward": "Ward 1",
    "district": "Downtown"
  },
  "priority": "HIGH",
  "reportedBy": "user-id"
}
```

### Update Issue Status
```json
PUT /api/issues/issue-id
{
  "status": "RESOLVED",
  "assignedTo": "official-id",
  "changedBy": "official-id",
  "statusNotes": "Issue resolved and road repaired"
}
```

## 🛠️ Development

### Running in Development Mode
```bash
npm run dev
```
Uses nodemon for automatic server restart on file changes.

### Linting
```bash
npm run lint
```

### Database Seeding
```bash
npm run seed
```

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 3000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/citizen-db |
| JWT_SECRET | JWT signing secret | your-secret-key |
| NODE_ENV | Environment (development/production) | development |
| CORS_ORIGIN | CORS allowed origin | * |

## 🤝 Contributing

1. Create a feature branch
2. Commit your changes
3. Push to the branch
4. Create a Pull Request

## 📄 License

MIT License - See LICENSE file for details

## 📞 Support

For issues and questions, please create an issue in the repository.

## 🚀 Deployment

### Deploying to Cloud

#### Heroku
```bash
heroku create citizen-app
heroku config:set MONGODB_URI=your-mongodb-uri
git push heroku main
```

#### AWS/Azure
- Set environment variables on your hosting platform
- Configure MongoDB connection
- Deploy using your CI/CD pipeline

## 🔄 Future Enhancements

- Real-time notifications with WebSockets
- Image recognition for issue categorization
- Mobile app integration
- Advanced analytics and dashboards
- Machine learning for priority prediction
- Integration with city services API
- SMS/Email notifications
- Multi-language support
