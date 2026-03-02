const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../../src/server');
const User = require('../../src/models/User');
const Category = require('../../src/models/Category');

describe('CitiZen API - Health Check', () => {
  beforeAll(async () => {
    // Connect to test database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/citizen-test', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
  });

  afterAll(async () => {
    // Disconnect from database
    await mongoose.connection.close();
  });

  describe('GET /api/health', () => {
    it('should return health status', async () => {
      const response = await request(app)
        .get('/api/health')
        .expect(200);

      expect(response.body).toHaveProperty('status', 'OK');
      expect(response.body).toHaveProperty('timestamp');
    });
  });

  describe('User Registration', () => {
    beforeEach(async () => {
      await User.deleteMany({});
    });

    it('should register a new user', async () => {
      const response = await request(app)
        .post('/api/users/register')
        .send({
          name: 'Test User',
          email: 'test@example.com',
          password: 'password123',
          phone: '555-0001',
          role: 'CITIZEN'
        })
        .expect(201);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('token');
      expect(response.body.data).toHaveProperty('email', 'test@example.com');
      expect(response.body.data).not.toHaveProperty('password');
    });

    it('should fail with duplicate email', async () => {
      await User.create({
        name: 'Existing User',
        email: 'existing@example.com',
        password: 'password123',
        role: 'CITIZEN'
      });

      const response = await request(app)
        .post('/api/users/register')
        .send({
          name: 'Another User',
          email: 'existing@example.com',
          password: 'password123'
        })
        .expect(409);

      expect(response.body).toHaveProperty('error');
    });
  });

  describe('Category Management', () => {
    beforeEach(async () => {
      await Category.deleteMany({});
    });

    it('should create a new category', async () => {
      const response = await request(app)
        .post('/api/categories')
        .send({
          name: 'Test Category',
          description: 'Test Description',
          color: '#FF0000'
        })
        .expect(201);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body.data).toHaveProperty('name', 'Test Category');
    });

    it('should get all categories', async () => {
      await Category.create([
        { name: 'Category 1', description: 'Desc 1' },
        { name: 'Category 2', description: 'Desc 2' }
      ]);

      const response = await request(app)
        .get('/api/categories')
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body.data.length).toBe(2);
    });
  });
});
