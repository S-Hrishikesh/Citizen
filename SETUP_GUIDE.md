# CitiZen Setup Guide

Complete step-by-step guide to get CitiZen running locally.

## Prerequisites

- **Node.js**: v14.0 or higher ([Download](https://nodejs.org/))
- **npm**: Comes with Node.js
- **MongoDB**: Either local installation or use MongoDB Atlas (cloud)
- **Git**: For cloning the repository

## Installation Path 1: Manual Setup (Recommended for Development)

### Step 1: Clone the Repository
```bash
git clone https://github.com/your-username/CitiZen.git
cd CitiZen
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Set Up MongoDB

#### Option A: Local MongoDB
```bash
# On Windows with MongoDB installed
mongod

# On macOS
brew services start mongodb-community

# On Linux
sudo systemctl start mongod
```

#### Option B: MongoDB Atlas (Cloud)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Get connection string
5. Use it in `.env` file

### Step 4: Configure Environment
```bash
# Copy environment template
cp .env.example .env

# Edit .env file
# Windows: Open with notepad
notepad .env

# macOS/Linux: Open with editor
nano .env
```

Update these key variables:
```env
MONGODB_URI=mongodb://localhost:27017/citizen-db
# Or if using MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/citizen-db

JWT_SECRET=your-super-secret-key-change-this
PORT=3000
NODE_ENV=development
```

### Step 5: Start the Server
```bash
# Development mode (auto-reload on file changes)
npm run dev

# OR production mode
npm start
```

You should see:
```
📊 Connected to MongoDB successfully
🚀 CitiZen Issue Processing System running on port 3000
```

### Step 6: Seed Sample Data (Optional)
In a new terminal:
```bash
npm run seed
```

This creates sample users, categories, and issues for testing.

**Test Accounts Created:**
- Citizen: `john@example.com` / `password123`
- Official: `mike@city.gov` / `password123`
- Admin: `admin@city.gov` / `password123`

### Step 7: Test the API
```bash
# Test health endpoint
curl http://localhost:3000/api/health

# Expected response:
# {"status":"OK","timestamp":"2024-01-01T..."}
```

---

## Installation Path 2: Docker Setup (Fastest)

### Prerequisites
- [Docker](https://www.docker.com/products/docker-desktop)
- [Docker Compose](https://docs.docker.com/compose/)

### Steps

#### Step 1: Navigate to Project
```bash
cd CitiZen
```

#### Step 2: Start with Docker Compose
```bash
# Start both app and MongoDB
docker-compose up

# Or in background
docker-compose up -d
```

#### Step 3: Verify It's Running
```bash
# Check containers
docker-compose ps

# You should see:
# citizen-app    running on port 3000
# citizen-mongodb running on port 27017
```

#### Step 4: Seed Data (Optional)
```bash
# Run inside the container
docker-compose exec app npm run seed
```

#### Step 5: Test the API
```bash
curl http://localhost:3000/api/health
```

#### Step 6: Stop When Done
```bash
docker-compose down
```

To also remove the database:
```bash
docker-compose down -v
```

---

## Verification Checklist

- [ ] Node.js is installed: `node --version`
- [ ] npm is installed: `npm --version`
- [ ] MongoDB is running (check ports 27017 if local)
- [ ] `.env` file is created and configured
- [ ] Dependencies installed: `node_modules` folder exists
- [ ] Server starts without errors: `npm run dev`
- [ ] Health check works: `curl http://localhost:3000/api/health`

---

## Common Issues & Solutions

### Issue: "Cannot connect to MongoDB"
**Solution:**
1. Verify MongoDB is running
2. Check `MONGODB_URI` in `.env`
3. If using Atlas, verify IP whitelist includes your IP
4. Check firewall settings

### Issue: "Port 3000 already in use"
**Solution:**
```bash
# Change PORT in .env
PORT=3001

# Or kill the process using port 3000
# Windows PowerShell:
Stop-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess -Force

# macOS/Linux:
lsof -ti :3000 | xargs kill -9
```

### Issue: "npm ERR! code ERESOLVE"
**Solution:**
```bash
# Use legacy peer deps flag
npm install --legacy-peer-deps

# Or use npm 7+
npm install
```

### Issue: "Module not found" errors
**Solution:**
```bash
# Clear node_modules and reinstall
rm -r node_modules
npm install
```

### Issue: "TypeError: mongoose.connect is not a function"
**Solution:**
- Ensure MongoDB is installed and running
- Check `MONGODB_URI` format is correct
- Restart the server

---

## Next Steps

### 1. Explore the API
- Read [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
- Test endpoints with Postman or curl
- Check out the example workflow

### 2. Review Code Structure
- Check [src/](./src/) directory
- Read comments in models and routes
- Understand the request flow

### 3. Run Tests
```bash
npm test
npm run test:watch
```

### 4. Make Your First Change
- Create a new feature branch
- Make a small code change
- Run tests to verify
- Commit and create a PR

### 5. Read Documentation
- [README.md](./README.md) - Project overview
- [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) - Complete API reference
- [CONTRIBUTING.md](./CONTRIBUTING.md) - Development guidelines

---

## Development Tips

### Auto-reload
Development mode (npm run dev) uses nodemon for auto-reload on file changes.

### Database Inspection
```bash
# Connect to MongoDB shell
mongosh

# Or using MongoDB Compass GUI (recommended)
# Download: https://www.mongodb.com/try/download/compass
```

### API Testing Tools
- **Postman** - Desktop app for API testing
- **curl** - Command line tool
- **Thunder Client** - VS Code extension
- **REST Client** - VS Code extension

### Environment Variables
Don't commit `.env` files. Use `.env.example` as template.
Production secrets should be set via deployment platform.

### Code Quality
```bash
npm run lint           # Check code style
npm run prettier:fix   # Auto-format code
npm test              # Run tests
```

---

## Project Structure Overview

```
CitiZen/
├── src/
│   ├── models/              # MongoDB schemas
│   │   ├── Issue.js
│   │   ├── User.js
│   │   └── Category.js
│   ├── routes/              # API endpoints
│   │   ├── issues.js
│   │   ├── users.js
│   │   ├── categories.js
│   │   └── statistics.js
│   ├── __tests__/           # Test files
│   └── server.js            # Express app configuration
├── scripts/
│   └── seedDatabase.js      # Sample data generator
├── package.json             # Dependencies & scripts
├── .env.example             # Environment template
├── jest.config.js           # Test configuration
├── Dockerfile               # Container definition
├── docker-compose.yml       # Multi-container setup
└── README.md               # Project documentation
```

---

## Useful Commands

```bash
# Development
npm run dev              # Start with auto-reload
npm start               # Start server

# Testing
npm test                # Run all tests
npm run test:watch     # Run tests in watch mode
npm test -- --coverage # Generate coverage report

# Code Quality
npm run lint            # Check code style
npm run prettier:fix    # Format code

# Database
npm run seed            # Load sample data
mongo                   # Connect to MongoDB (if installed)

# Docker
docker-compose up       # Start containers
docker-compose down     # Stop containers
docker-compose logs     # View logs
```

---

## Getting Help

1. **Check Documentation**
   - [README.md](./README.md)
   - [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
   - [CONTRIBUTING.md](./CONTRIBUTING.md)

2. **Search Issues**
   - GitHub Issues might have solutions

3. **Create an Issue**
   - Include error messages
   - Describe your setup
   - List steps to reproduce

4. **Ask Questions**
   - GitHub Discussions (if enabled)
   - Create a pull request with your question

---

## Quick Reference

| Task | Command |
|------|---------|
| Install | `npm install` |
| Start | `npm run dev` |
| Test | `npm test` |
| Seed | `npm run seed` |
| Lint | `npm run lint` |
| Docker Start | `docker-compose up` |
| Docker Stop | `docker-compose down` |

---

**Happy Coding!** 🚀

For more information, visit the main [README.md](./README.md)
