require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../src/models/User');
const Category = require('../src/models/Category');
const Issue = require('../src/models/Issue');

const seedDatabase = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/citizen-db', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('📊 Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Category.deleteMany({});
    await Issue.deleteMany({});
    console.log('🗑️ Cleared existing data');

    // Create categories
    const categories = await Category.create([
      {
        name: 'Infrastructure',
        description: 'Roads, bridges, utilities',
        icon: '🏗️',
        color: '#EF4444'
      },
      {
        name: 'Street Cleaning',
        description: 'Garbage, debris, cleanliness',
        icon: '🧹',
        color: '#F97316'
      },
      {
        name: 'Water Supply',
        description: 'Water leaks, contamination',
        icon: '💧',
        color: '#3B82F6'
      },
      {
        name: 'Street Lighting',
        description: 'Broken lights, dark areas',
        icon: '💡',
        color: '#FBBF24'
      },
      {
        name: 'Public Spaces',
        description: 'Parks, sidewalks, public areas',
        icon: '🌳',
        color: '#10B981'
      },
      {
        name: 'Traffic & Safety',
        description: 'Traffic signals, safety hazards',
        icon: '🚦',
        color: '#EC4899'
      }
    ]);

    console.log(`✅ Created ${categories.length} categories`);

    // Create users
    const users = await User.create([
      {
        name: 'John Citizen',
        email: 'john@example.com',
        phone: '555-0101',
        password: 'password123',
        role: 'CITIZEN',
        address: '123 Main St',
        city: 'Springfield'
      },
      {
        name: 'Jane Reporter',
        email: 'jane@example.com',
        phone: '555-0102',
        password: 'password123',
        role: 'CITIZEN',
        address: '456 Oak Ave',
        city: 'Springfield'
      },
      {
        name: 'Officer Mike',
        email: 'mike@city.gov',
        phone: '555-0103',
        password: 'password123',
        role: 'OFFICIAL',
        department: 'Public Works',
        address: 'City Hall'
      },
      {
        name: 'Officer Sarah',
        email: 'sarah@city.gov',
        phone: '555-0104',
        password: 'password123',
        role: 'OFFICIAL',
        department: 'Infrastructure',
        address: 'City Hall'
      },
      {
        name: 'Admin User',
        email: 'admin@city.gov',
        phone: '555-0105',
        password: 'password123',
        role: 'ADMIN',
        address: 'City Hall'
      }
    ]);

    console.log(`✅ Created ${users.length} users`);

    // Create sample issues
    const issues = await Issue.create([
      {
        title: 'Large pothole on Main Street',
        description: 'There is a dangerous pothole at the intersection of Main and 5th Street. It has caused several incidents.',
        category: categories[0]._id,
        location: {
          address: '123 Main Street, Springfield',
          latitude: 40.7128,
          longitude: -74.0060,
          ward: 'Ward 1',
          district: 'Downtown'
        },
        status: 'RESOLVED',
        priority: 'HIGH',
        reportedBy: users[0]._id,
        assignedTo: users[2]._id,
        resolvedAt: new Date(),
        statusHistory: [
          {
            status: 'OPEN',
            changedBy: users[0]._id,
            notes: 'Issue reported'
          },
          {
            status: 'IN_PROGRESS',
            changedBy: users[2]._id,
            notes: 'Assigned to repair crew'
          },
          {
            status: 'RESOLVED',
            changedBy: users[2]._id,
            notes: 'Pothole repaired'
          }
        ]
      },
      {
        title: 'Broken street light on Oak Avenue',
        description: 'The street light at Oak Avenue and Park Street is not working, making the area dark at night.',
        category: categories[3]._id,
        location: {
          address: '456 Oak Avenue, Springfield',
          latitude: 40.7150,
          longitude: -74.0070,
          ward: 'Ward 2',
          district: 'West Side'
        },
        status: 'IN_PROGRESS',
        priority: 'MEDIUM',
        reportedBy: users[1]._id,
        assignedTo: users[3]._id,
        statusHistory: [
          {
            status: 'OPEN',
            changedBy: users[1]._id,
            notes: 'Issue reported'
          },
          {
            status: 'IN_PROGRESS',
            changedBy: users[3]._id,
            notes: 'Work scheduled with maintenance crew'
          }
        ]
      },
      {
        title: 'Water leak on Central Park',
        description: 'Water is leaking from a pipe beneath the playground causing wet ground.',
        category: categories[2]._id,
        location: {
          address: 'Central Park, Springfield',
          latitude: 40.7200,
          longitude: -74.0080,
          ward: 'Ward 1',
          district: 'Central'
        },
        status: 'OPEN',
        priority: 'HIGH',
        reportedBy: users[0]._id,
        comments: [
          {
            author: users[2]._id,
            text: 'Will inspect tomorrow morning'
          }
        ],
        statusHistory: [
          {
            status: 'OPEN',
            changedBy: users[0]._id,
            notes: 'Issue reported'
          }
        ]
      },
      {
        title: 'Garbage not collected on Pine Street',
        description: 'Garbage bins have not been collected for 3 days on Pine Street.',
        category: categories[1]._id,
        location: {
          address: 'Pine Street, Springfield',
          latitude: 40.7100,
          longitude: -74.0090,
          ward: 'Ward 3',
          district: 'East Side'
        },
        status: 'OPEN',
        priority: 'MEDIUM',
        reportedBy: users[1]._id,
        statusHistory: [
          {
            status: 'OPEN',
            changedBy: users[1]._id,
            notes: 'Issue reported'
          }
        ]
      }
    ]);

    console.log(`✅ Created ${issues.length} sample issues`);

    // Update category statistics
    for (const category of categories) {
      const categoryIssues = issues.filter(issue => issue.category.equals(category._id));
      const resolvedCount = categoryIssues.filter(issue => issue.status === 'RESOLVED').length;
      
      await Category.updateOne(
        { _id: category._id },
        {
          totalIssues: categoryIssues.length,
          resolvedIssues: resolvedCount
        }
      );
    }

    console.log('📊 Updated category statistics');

    // Update user statistics
    for (const user of users) {
      const reportedIssues = issues.filter(issue => issue.reportedBy.equals(user._id)).length;
      const resolvedIssues = issues.filter(issue => 
        issue.assignedTo?.equals(user._id) && issue.status === 'RESOLVED'
      ).length;
      
      await User.updateOne(
        { _id: user._id },
        {
          issuesReported: reportedIssues,
          issuesResolved: resolvedIssues
        }
      );
    }

    console.log('👥 Updated user statistics');

    console.log('\n✨ Database seeding completed successfully!');
    console.log('\nTest Accounts:');
    console.log('Citizen: john@example.com / password123');
    console.log('Official: mike@city.gov / password123');
    console.log('Admin: admin@city.gov / password123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
