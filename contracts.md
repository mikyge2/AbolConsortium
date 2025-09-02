# ABOL Consortium Backend Integration Contracts

## Overview
This document outlines the API contracts and integration plan for replacing mock data with real backend functionality.

## Current Mock Data to Replace

### 1. Blog Posts (`mockBlogPosts`)
**Current Mock Structure:**
```javascript
{
  id, title, excerpt, content, author, date, category, tags, image, comments: [{id, author, date, content}]
}
```

**Backend Requirements:**
- MongoDB collection: `blog_posts`
- CRUD operations for blog posts
- Comment system with nested documents
- Category and tag management
- Image URL storage

### 2. Team Members (`mockTeamMembers`)
**Current Mock Structure:**
```javascript
{
  id, name, position, image, bio, expertise, education
}
```

**Backend Requirements:**
- MongoDB collection: `team_members`
- CRUD operations for team management
- Image URL storage

### 3. Services (`mockServices`)
**Current Mock Structure:**
```javascript
{
  id, title, description, features, icon
}
```

**Backend Requirements:**
- MongoDB collection: `services`
- CRUD operations for service management

### 4. Contact Submissions (`mockContactSubmissions`)
**Current Mock Structure:**
```javascript
{
  id, firstName, lastName, email, message, date, status
}
```

**Backend Requirements:**
- MongoDB collection: `contact_submissions`
- Email notification system
- Admin notification system
- Status management (new/read)

### 5. Admin User (`mockAdminUser`)
**Current Mock Structure:**
```javascript
{
  id, username, email, name
}
```

**Backend Requirements:**
- MongoDB collection: `admin_users`
- JWT authentication
- Password hashing with bcrypt
- Login/logout functionality

## API Endpoints to Implement

### Authentication Endpoints
```
POST /api/auth/login          - Admin login
POST /api/auth/logout         - Admin logout
GET  /api/auth/verify         - Verify JWT token
```

### Blog Management
```
GET    /api/blog              - Get all blog posts (with pagination, search, filter)
GET    /api/blog/:id          - Get single blog post
POST   /api/blog              - Create new blog post (admin only)
PUT    /api/blog/:id          - Update blog post (admin only)
DELETE /api/blog/:id          - Delete blog post (admin only)
POST   /api/blog/:id/comments - Add comment to blog post
GET    /api/blog/categories   - Get all categories
```

### Contact Management
```
POST /api/contact             - Submit contact form
GET  /api/contact             - Get all contact submissions (admin only)
PUT  /api/contact/:id/status  - Update contact status (admin only)
```

### Team Management
```
GET    /api/team              - Get all team members
GET    /api/team/:id          - Get single team member
POST   /api/team              - Create team member (admin only)
PUT    /api/team/:id          - Update team member (admin only)
DELETE /api/team/:id          - Delete team member (admin only)
```

### Services Management
```
GET    /api/services          - Get all services
POST   /api/services          - Create service (admin only)
PUT    /api/services/:id      - Update service (admin only)
DELETE /api/services/:id      - Delete service (admin only)
```

### Admin Dashboard
```
GET /api/admin/stats          - Get dashboard statistics
GET /api/admin/notifications  - Get new contact submissions count
```

## Frontend Integration Changes

### 1. API Service Layer
Create `src/services/api.js` with:
- Axios configuration with backend URL
- JWT token management
- Error handling
- Request/response interceptors

### 2. Authentication Context
Create `src/contexts/AuthContext.jsx`:
- JWT token storage
- Login/logout functions
- Protected route handling
- Admin user state management

### 3. Data Fetching Hooks
Replace mock data with API calls in:
- `src/pages/Blog.jsx` - Fetch real blog posts
- `src/pages/BlogPost.jsx` - Fetch single post and handle comments
- `src/pages/About.jsx` - Fetch team members
- `src/pages/Services.jsx` - Fetch services
- `src/pages/Contact.jsx` - Submit real contact forms
- `src/pages/AdminDashboard.jsx` - Fetch admin data

### 4. Error Handling
Implement proper error states:
- Loading spinners
- Error messages
- Retry mechanisms
- Offline handling

## Email Integration

### Contact Form Notifications
- **Service**: SendGrid (to be configured)
- **Trigger**: New contact form submission
- **Recipients**: Admin email
- **Template**: Professional email with form details
- **Database**: Store submission + email status

### Admin Notifications
- **Real-time**: New contact form notifications in admin dashboard
- **Badge**: Unread count in navigation
- **Status**: Mark as read functionality

## Database Schema

### Blog Posts Collection
```javascript
{
  _id: ObjectId,
  title: String (required),
  excerpt: String (required),
  content: String (required),
  author: String (required),
  date: Date (default: now),
  category: String (required),
  tags: [String],
  image: String (URL),
  published: Boolean (default: true),
  comments: [{
    _id: ObjectId,
    author: String,
    date: Date,
    content: String,
    approved: Boolean (default: true)
  }],
  createdAt: Date,
  updatedAt: Date
}
```

### Contact Submissions Collection
```javascript
{
  _id: ObjectId,
  firstName: String (required),
  lastName: String (required),
  email: String (required),
  message: String (required),
  status: String (enum: ['new', 'read'], default: 'new'),
  emailSent: Boolean (default: false),
  emailError: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Admin Users Collection
```javascript
{
  _id: ObjectId,
  username: String (unique, required),
  email: String (unique, required),
  name: String (required),
  passwordHash: String (required),
  role: String (default: 'admin'),
  isActive: Boolean (default: true),
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Team Members Collection
```javascript
{
  _id: ObjectId,
  name: String (required),
  position: String (required),
  image: String (URL),
  bio: String (required),
  expertise: [String],
  education: String,
  order: Number (for sorting),
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

### Services Collection
```javascript
{
  _id: ObjectId,
  title: String (required),
  description: String (required),
  features: [String],
  icon: String,
  order: Number (for sorting),
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

## Implementation Priority

### Phase 1: Core Backend
1. MongoDB models and database setup
2. Authentication system (JWT + bcrypt)
3. Basic CRUD operations
4. API endpoints for all entities

### Phase 2: Frontend Integration
1. API service layer
2. Replace mock data with API calls
3. Authentication context
4. Error handling and loading states

### Phase 3: Advanced Features
1. Email integration (SendGrid)
2. Real-time admin notifications
3. Blog comment system
4. Search and filtering

### Phase 4: Testing & Optimization
1. Backend API testing
2. Frontend integration testing
3. Error handling verification
4. Performance optimization

## Security Considerations
- JWT token expiration (24 hours)
- Password hashing with bcrypt (10 rounds)
- Input validation and sanitization
- CORS configuration
- Rate limiting for public endpoints
- Admin-only route protection

## Environment Variables Required
```
# Existing
MONGO_URL=mongodb://localhost:27017/abol_consortium
DB_NAME=abol_consortium

# New Requirements
JWT_SECRET=your-jwt-secret-key
JWT_EXPIRES_IN=24h
SENDGRID_API_KEY=your-sendgrid-api-key
ADMIN_EMAIL=admin@abolconsortium.com
```

This contract serves as the blueprint for seamless backend integration while maintaining all existing frontend functionality.