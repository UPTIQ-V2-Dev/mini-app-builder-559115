# Backend Setup Instructions

## ✅ FIXED: "spawn pnpm ENOENT" Error

This error has been fixed! The project now uses npm by default.

## Quick Setup (Recommended)

1. **Auto-setup with guided installer:**
   ```bash
   npm run install:all
   ```

2. **Or manual setup:**
   ```bash
   npm run setup
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

## Alternative: Use pnpm (Optional)

If you want to use pnpm instead:

1. **Install pnpm globally:**
   ```bash
   npm install -g pnpm
   ```

2. **Use pnpm scripts:**
   ```bash
   npm run dev:pnpm
   ```

### Quick Setup Script

You can also run one of the provided setup scripts:

**For pnpm:**
```bash
chmod +x setup.sh
./setup.sh
```

**For npm:**
```bash
chmod +x setup-npm.sh
./setup-npm.sh
```

## What's Implemented

✅ **Authentication System**
- User registration, login, logout
- JWT token management
- Password reset and email verification
- User management CRUD operations

✅ **Dashboard Module** 
- `GET /api/dashboard/stats` - Dashboard statistics
- `GET /api/dashboard/recent` - Recent activity items
- MCP tools for AI agent integration

## Starting the Server

After setup, start the development server:

**Default (npm):**
```bash
npm run dev
```

**With pnpm (if installed):**
```bash
npm run dev:pnpm
```

The server will run on http://localhost:3000

## Available Endpoints

- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/logout` - User logout
- `GET /api/dashboard/stats` - Dashboard statistics
- `GET /api/dashboard/recent` - Recent activity
- `GET /api/v1/users` - Get users (admin only)
- `GET /api/v1/docs` - API documentation (development mode)

## Database

Make sure your PostgreSQL database is running and the `DATABASE_URL` environment variable is set in your `.env` file.