# Hostel Issue & Complaint Management System

A comprehensive MERN stack application for managing hostel complaints and issues with a beautiful blue neon theme.

## Features

### Student Portal
- User registration and login
- Submit new complaints with image upload
- Track complaint status (Pending/In Progress/Resolved)
- View complaint history and statistics

### Warden Portal
- Dashboard with complaint statistics
- View and manage all complaints
- Update complaint status
- Add comments to complaints
- View student details

### Technician Portal
- View assigned tasks
- Mark tasks as "In Progress" or "Resolved"
- Upload work progress photos
- Track task completion

### Admin Portal
- User management (Add/Edit/Delete users)
- Category management
- Generate reports (Daily/Weekly/Monthly)
- System analytics and statistics

## Technology Stack

### Frontend
- React 18 with Vite
- React Router for navigation
- Axios for API calls
- CSS3 with blue neon theme
- Responsive design

### Backend
- Node.js with Express.js
- MongoDB with Mongoose
- JWT authentication
- Multer for file uploads
- bcryptjs for password hashing

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- Git

### Backend Setup

1. Navigate to backend directory:
```bash
cd BACKEND
```

2. Install dependencies:
```bash
npm install
```

3. Create .env file with your MongoDB connection:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hostel_management
JWT_SECRET=your_jwt_secret_key_here
```

4. Start the backend server:
```bash
npm run dev
```

The backend will run on http://localhost:5000

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd FRONTEND
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on http://localhost:5173

## API Endpoints

### Authentication
- POST `/api/auth/register` - User registration
- POST `/api/auth/login` - User login

### Complaints
- GET `/api/complaints` - Get all complaints (Admin/Warden)
- POST `/api/complaints` - Create new complaint (Student)
- GET `/api/complaints/my-complaints` - Get student's complaints
- GET `/api/complaints/my-tasks` - Get technician's tasks
- PUT `/api/complaints/:id/status` - Update complaint status
- POST `/api/complaints/:id/comment` - Add comment
- POST `/api/complaints/:id/work-photo` - Upload work photo

### Users
- GET `/api/users` - Get all users (Admin)
- POST `/api/users` - Create user (Admin)
- PUT `/api/users/:id` - Update user (Admin)
- DELETE `/api/users/:id` - Delete user (Admin)

### Categories
- GET `/api/categories` - Get active categories
- GET `/api/categories/all` - Get all categories (Admin)
- POST `/api/categories` - Create category (Admin)
- PUT `/api/categories/:id` - Update category (Admin)
- DELETE `/api/categories/:id` - Delete category (Admin)

## Default Categories
- Plumbing
- Electrical
- Food
- Internet
- Cleaning
- Others

## User Roles
1. **Student** - Submit and track complaints
2. **Warden** - Manage and resolve complaints
3. **Technician** - Handle assigned tasks
4. **Admin** - System administration

## File Structure

```
MERN_PROJECT/
├── FRONTEND/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   ├── student/
│   │   │   ├── technician/
│   │   │   └── warden/
│   │   ├── components/
│   │   ├── styles/
│   │   └── utils/
│   └── package.json
├── BACKEND/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── uploads/
│   ├── server.js
│   └── package.json
└── README.md
```

## Tasks You Need to Complete

1. **Database Setup**: Install and configure MongoDB locally or use MongoDB Atlas
2. **Environment Variables**: Update the .env file with your actual MongoDB URI and JWT secret
3. **API Integration**: Connect frontend forms to backend APIs
4. **Authentication**: Implement proper login/logout functionality
5. **File Upload**: Test image upload functionality
6. **Styling**: Customize the blue neon theme as needed
7. **Testing**: Test all user roles and functionalities
8. **Deployment**: Deploy to platforms like Heroku, Netlify, or Vercel

## Running the Project

1. Start MongoDB service
2. Run backend: `cd BACKEND && npm run dev`
3. Run frontend: `cd FRONTEND && npm run dev`
4. Access the application at http://localhost:5173

## Notes
- The project includes a beautiful blue neon theme
- All pages have proper navigation bars
- Registration form includes role selection
- File upload functionality is implemented
- Responsive design for mobile devices
- JWT-based authentication system

## Submission Checklist
- [ ] MongoDB database is set up and running
- [ ] Backend server starts without errors
- [ ] Frontend application loads properly
- [ ] User registration works for all roles
- [ ] Login functionality is working
- [ ] Students can submit complaints
- [ ] Wardens can manage complaints
- [ ] Technicians can update task status
- [ ] Admin can manage users and categories
- [ ] File upload is functional
- [ ] All navigation links work properly