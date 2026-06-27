# Setup Guide - Vlog Post Web Application

## Quick Start Guide

This guide will help you set up and run the Vlog Post Web Application locally.

## Prerequisites

Before you begin, ensure you have installed:

1. **Node.js** (v16 or higher)
   - Download from: https://nodejs.org/
   - Verify: `node --version` and `npm --version`

2. **PHP** (v8.1 or higher)
   - Download from: https://www.php.net/downloads
   - Verify: `php --version`

3. **Composer** (PHP dependency manager)
   - Download from: https://getcomposer.org/download/
   - Verify: `composer --version`

4. **MySQL** (or any Laravel-supported database)
   - Download from: https://dev.mysql.com/downloads/
   - Or use: XAMPP, WAMP, MAMP for all-in-one solutions

5. **Git** (optional, for version control)
   - Download from: https://git-scm.com/

## Step-by-Step Setup

### Part 1: Backend Setup (Laravel)

#### Step 1: Navigate to Backend Directory
```bash
cd backend
```

#### Step 2: Install Dependencies
```bash
composer install
```

#### Step 3: Copy Environment File
```bash
# On Windows (Command Prompt)
copy .env.example .env

# On Mac/Linux
cp .env.example .env
```

#### Step 4: Generate Application Key
```bash
php artisan key:generate
```

#### Step 5: Configure Database

Open the `.env` file and update the database configuration:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=vlog_app
DB_USERNAME=root
DB_PASSWORD=
```

**Note:** Make sure your database name is `vlog_app` and the credentials match your MySQL setup.

#### Step 6: Create Database

Open MySQL and create the database:

```sql
CREATE DATABASE vlog_app;
```

Or if using phpMyAdmin:
1. Open http://localhost/phpmyadmin
2. Click "New" → Create a new database named `vlog_app`

#### Step 7: Run Migrations

```bash
php artisan migrate
```

This will create all necessary tables in the database.

#### Step 8: Seed Sample Data (Optional)

```bash
php artisan db:seed
```

This will populate the database with sample users, posts, and comments.

#### Step 9: Start Laravel Development Server

```bash
php artisan serve
```

The backend API will run at: `http://localhost:8000`

✅ **Backend is now running!**

---

### Part 2: Frontend Setup (React)

#### Step 1: Navigate to Frontend Directory

In a **new terminal/command prompt**, navigate to:
```bash
cd frontend
```

#### Step 2: Install Dependencies

```bash
npm install
```

This will install React, TypeScript, Tailwind CSS, Zustand, and other dependencies.

#### Step 3: Copy Environment File (Optional)

```bash
# On Windows
copy .env.example .env.local

# On Mac/Linux
cp .env.example .env.local
```

#### Step 4: Start Development Server

```bash
npm run dev
```

The frontend will run at: `http://localhost:5173`

✅ **Frontend is now running!**

---

## 🎯 Access the Application

1. Open your browser
2. Go to: `http://localhost:5173`
3. You should see the Login page

## 🔐 Login Credentials

Use any of these test accounts:

### Demo Account (Mock Auth)
- Username: `demo`
- Password: `demo123`

### If Using Seeded Database
- Username: `johndoe`
- Password: `password123`

- Username: `janedoe`
- Password: `password123`

## 📝 Testing the Application

### 1. Login
- Enter any username and password (mock auth works with any input)
- Click "Login"

### 2. Create a Post
- Click "Create Post" in the sidebar
- Fill in the form:
  - Title (required)
  - Description (optional)
  - Content (required)
  - Image URL (optional) - paste any image URL
  - Video URL (optional) - use YouTube embed URL format
- Click "Publish Post"

### 3. View Posts
- Go back to "Home"
- See all posts displayed
- Click "Read More" to view full post

### 4. Add Comments
- On the post detail page, scroll down to "Comments"
- Type in the comment box
- Click "Post Comment"

### 5. Reply to Comments
- Click "Reply" on any comment
- Type your reply
- Click "Reply" button

### 6. Edit Profile
- Click "Profile" in the sidebar
- Click "Edit Profile"
- Update your information
- Click "Save Changes"

## 🛠 Troubleshooting

### Frontend Issues

**Problem:** Port 5173 is already in use
```bash
# Kill the process or use a different port
npm run dev -- --port 3000
```

**Problem:** Styles not loading
- Clear your browser cache (Ctrl+F5 or Cmd+Shift+R)
- Restart the dev server

**Problem:** Cannot connect to backend
- Ensure Laravel server is running at `http://localhost:8000`
- Check the Vite config proxy settings

### Backend Issues

**Problem:** Database connection error
```bash
# Check your .env file database credentials
# Make sure MySQL is running
# Verify the database exists: vlog_app
```

**Problem:** Port 8000 is already in use
```bash
php artisan serve --port=8001
```

**Problem:** "Class not found" errors
```bash
composer dump-autoload
php artisan config:clear
```

**Problem:** Migrations failed
```bash
# Reset and re-run
php artisan migrate:fresh --seed
```

## 📊 Project Structure Review

```
vlog-app/
├── frontend/
│   ├── src/
│   │   ├── components/   # Reusable React components
│   │   ├── pages/        # Page components (Login, Home, etc)
│   │   ├── store/        # Zustand stores (auth, posts)
│   │   └── index.css     # Tailwind CSS
│   └── package.json      # Frontend dependencies
│
└── backend/
    ├── app/Models/       # Database models (User, Post, Comment)
    ├── app/Http/Controllers/  # API controllers
    ├── database/migrations/    # Database schema
    ├── routes/api.php    # API routes
    └── composer.json     # Backend dependencies
```

## 🚀 Production Build

### Build Frontend
```bash
cd frontend
npm run build
```

This creates a production build in the `frontend/dist` folder.

### Prepare Backend
```bash
cd backend
composer install --no-dev
php artisan config:cache
php artisan route:cache
```

## 📚 Important Notes

✅ **What's Implemented:**
- Custom authentication (not using Laravel defaults)
- Custom profile updates (not using Laravel defaults)
- Side navigation (not top navigation)
- Zustand state management
- Mock data support
- Responsive design
- Threaded comments with replies

❌ **What's NOT Implemented:**
- Doesn't use Laravel's default Auth scaffolding
- Doesn't use Laravel's default middleware for user profile
- Doesn't have top navigation menu

## 🔗 Useful Links

- React Documentation: https://react.dev
- TypeScript Documentation: https://www.typescriptlang.org/docs/
- Tailwind CSS Documentation: https://tailwindcss.com/docs
- Laravel Documentation: https://laravel.com/docs
- Zustand Documentation: https://github.com/pmndrs/zustand

## 📞 Need Help?

If you encounter issues:

1. Check the console for error messages
2. Verify all prerequisites are installed
3. Ensure ports 8000 and 5173 are not in use
4. Check database credentials in `.env`
5. Try running `php artisan migrate:fresh --seed` to reset the database

## ✨ Next Steps

After setup:
1. Explore the codebase
2. Test all features
3. Customize colors in `frontend/tailwind.config.js`
4. Add more sample data in `backend/database/seeders/DatabaseSeeder.php`
5. Extend with additional features

---

**Good luck! Happy coding! 🚀**
