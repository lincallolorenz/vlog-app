# Vlog Post Web Application

A full-stack Vlog Post Web Application built with React, TypeScript, Laravel, and Tailwind CSS. This application allows users to create, share, and discuss vlog posts with comments and threaded replies.

## 📋 Project Overview

This application fulfills all the requirements for the Vlog Post Web Application assignment:

- ✅ User Authentication (Mock-based)
- ✅ Side Navigation Menu
- ✅ Create Post Functionality
- ✅ Comments Section with Threaded Replies
- ✅ Edit Profile (Custom Implementation)
- ✅ Responsive Design
- ✅ Clean Code & Proper Folder Structure
- ✅ React + TypeScript + Tailwind CSS
- ✅ Laravel Backend

## 🛠 Tech Stack

### Frontend
- **React 18** - UI Library
- **TypeScript** - Type-safe coding
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **React Router** - Navigation
- **Axios** - HTTP client

### Backend
- **Laravel 10** - Web framework
- **MySQL** - Database (configurable)
- **Sanctum** - API authentication
- **RESTful API** - API architecture

## 📁 Project Structure

```
vlog-app/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── PostCard.tsx
│   │   │   └── CommentSection.tsx
│   │   ├── pages/
│   │   │   ├── Login.tsx
│   │   │   ├── Home.tsx
│   │   │   ├── CreatePost.tsx
│   │   │   ├── Profile.tsx
│   │   │   └── PostDetail.tsx
│   │   ├── store/
│   │   │   ├── authStore.ts (Zustand)
│   │   │   └── postStore.ts (Zustand)
│   │   ├── types/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── postcss.config.js
│
└── backend/
    ├── app/
    │   ├── Models/
    │   │   ├── User.php
    │   │   ├── Post.php
    │   │   └── Comment.php
    │   └── Http/
    │       └── Controllers/
    │           ├── UserController.php (Custom Auth & Profile)
    │           ├── PostController.php
    │           └── CommentController.php
    ├── database/
    │   ├── migrations/
    │   │   ├── *_create_users_table.php
    │   │   ├── *_create_posts_table.php
    │   │   ├── *_create_comments_table.php
    │   │   └── *_create_personal_access_tokens_table.php
    │   └── seeders/
    │       └── DatabaseSeeder.php
    ├── routes/
    │   └── api.php
    ├── composer.json
    ├── .env.example
    └── README.md
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js 16+ and npm
- PHP 8.1+
- Composer
- MySQL (or any Laravel-supported database)

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:5173`

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   composer install
   ```

3. Copy the environment file:
   ```bash
   cp .env.example .env
   ```

4. Generate app key:
   ```bash
   php artisan key:generate
   ```

5. Configure your database in `.env` file:
   ```env
   DB_DATABASE=vlog_app
   DB_USERNAME=root
   DB_PASSWORD=
   ```

6. Run migrations:
   ```bash
   php artisan migrate
   ```

7. Seed the database (optional):
   ```bash
   php artisan db:seed
   ```

8. Start the Laravel development server:
   ```bash
   php artisan serve
   ```

The backend API will be available at `http://localhost:8000/api`

## 📝 Features

### 1. User Authentication
- Mock-based login system (frontend)
- Custom authentication endpoint (backend)
- Token-based authentication (Sanctum)
- Demo credentials: username: `demo`, password: `demo123`

### 2. Navigation
- Side navigation layout (as required, not top navigation)
- Links to Home, Create Post, and Profile
- Responsive sidebar on mobile and desktop

### 3. Create Post
- Title, description, content fields
- Image URL support with preview
- Video URL embedding (YouTube)
- Automatic user attribution

### 4. Comments Section
- Add comments to posts
- Reply to comments (threaded discussion)
- View nested replies
- Delete own comments
- Expandable/collapsible replies

### 5. Edit Profile
- Custom profile editing (not using Laravel defaults)
- Update name, bio, and avatar
- Profile statistics display

### 6. Responsive Design
- Mobile-first approach
- Tailwind CSS utilities
- Responsive grid layouts
- Touch-friendly buttons

## 📚 API Endpoints

### Authentication (Public)
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Posts (Public Read, Protected Write)
- `GET /api/posts` - Get all posts
- `GET /api/posts/{id}` - Get single post
- `POST /api/posts` - Create post (protected)
- `PUT /api/posts/{id}` - Update post (protected)
- `DELETE /api/posts/{id}` - Delete post (protected)
- `GET /api/users/{userId}/posts` - Get user's posts

### Comments (Public Read, Protected Write)
- `GET /api/posts/{postId}/comments` - Get post comments
- `POST /api/posts/{postId}/comments` - Add comment (protected)
- `POST /api/posts/{postId}/comments/{commentId}/reply` - Add reply (protected)
- `PUT /api/comments/{commentId}` - Update comment (protected)
- `DELETE /api/comments/{commentId}` - Delete comment (protected)

### Users (Public Read, Protected Write)
- `GET /api/users/{id}` - Get user profile
- `GET /api/user` - Get current user (protected)
- `PUT /api/user/profile` - Update profile (protected)
- `POST /api/auth/logout` - Logout (protected)

## 🎨 Design Features

### Colors
- Primary: Blue (#3b82f6)
- Secondary: Green (#10b981)
- Dark: Gray (#1f2937)
- Light: Light Gray (#f9fafb)

### Typography
- Font Family: Inter
- Clear hierarchy with different heading sizes
- Readable line heights and spacing

### Components
- Card-based layout
- Button variations (primary, secondary, danger)
- Input fields with focus states
- Avatar images with fallbacks

## 🔐 Important Notes

As per requirements:
- ❌ NOT using Laravel's default user authentication
- ❌ NOT using Laravel's default user profile editing
- ❌ NOT using default top navigation menu
- ✅ Implemented custom authentication controller
- ✅ Implemented custom profile update endpoint
- ✅ Implemented side navigation layout

## 📦 Optional Features

- Zustand for state management (implemented)
- Mock data setup (implemented)
- Responsive design (implemented)
- Clean code structure (implemented)

## 🧪 Testing

### Frontend
1. Log in with any username and password
2. Create a new post
3. Add comments and replies
4. Edit your profile
5. Navigate between pages using the sidebar

### Backend API
Use tools like Postman or curl to test:
```bash
# Login
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "johndoe", "password": "password123"}'

# Get posts
curl http://localhost:8000/api/posts

# Create post (with token)
curl -X POST http://localhost:8000/api/posts \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{...}'
```

## 📄 Mock Data

The application includes mock data:
- 2 sample users (johndoe, janedoe)
- 2 sample posts with images/videos
- Sample comments with replies

## 🐛 Troubleshooting

### Frontend
- Clear browser cache if styles don't update
- Make sure Vite server is running on port 5173
- Check console for TypeScript errors

### Backend
- Ensure database is created before running migrations
- Check `.env` file for correct database credentials
- Run `php artisan migrate:fresh --seed` to reset database
- Use `php artisan tinker` for debugging

## 📝 Additional Notes

- Frontend state is managed with Zustand (no Redux)
- Backend uses Eloquent ORM for database queries
- API follows RESTful principles
- Token expiration can be configured in Sanctum
- CORS is enabled for frontend communication

## 🤝 Contributing

This is a demo project for assignment purposes. Feel free to extend with:
- User profile pictures upload
- Post likes/reactions
- Follow/unfollow functionality
- Search and filtering
- Notifications
- Real-time updates

## 📄 License

This project is open source and available under the MIT License.

---

**Created for:** Vlog Post Web Application Assignment
**Date:** 2024
