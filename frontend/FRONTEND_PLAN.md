# Frontend Implementation Plan
## Small React 19 App with Vite, ShadCN & Tailwind v4

### Tech Stack Overview
- React 19 with TypeScript
- Vite for build tooling
- ShadCN UI components
- Tailwind CSS v4
- React Router DOM v7 for routing
- TanStack Query for data fetching
- React Hook Form with Zod validation

---

## Page-by-Page Implementation Plan

### 1. Authentication Pages
**Path:** `/login` & `/register`
**Files to create:**
- `src/pages/LoginPage.tsx` - Login page component
- `src/pages/RegisterPage.tsx` - Registration page component
- `src/components/auth/LoginForm.tsx` - Login form component
- `src/components/auth/RegisterForm.tsx` - Registration form component
- `src/schemas/authSchema.ts` - Zod validation schemas for auth forms

**API Endpoints:**
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /auth/refresh-tokens` - Token refresh
- `POST /auth/logout` - User logout

**Features:**
- Login form with email and password validation
- Registration form with name, email, and password
- Form validation using React Hook Form + Zod
- Remember me functionality
- Password visibility toggle
- Loading states and error handling
- Redirect to dashboard after successful login
- Public routes (no authentication required)

---

### 2. Layout & Navigation
**Files to create/modify:**
- `src/components/layout/AppLayout.tsx` - Main layout wrapper
- `src/components/layout/Header.tsx` - Top navigation bar
- `src/components/layout/Sidebar.tsx` - Side navigation (using existing shadcn sidebar)
- `src/components/layout/Footer.tsx` - Footer component
- `src/components/navigation/NavItem.tsx` - Navigation item component

**Features:**
- Responsive layout with mobile hamburger menu
- Theme toggle (dark/light mode using next-themes)
- Active route highlighting
- Breadcrumb navigation
- Protected routes (authentication required)
- User menu with logout option

---

### 3. Home/Dashboard Page
**Path:** `/`
**Files to create:**
- `src/pages/HomePage.tsx`
- `src/components/dashboard/StatsCard.tsx`
- `src/components/dashboard/QuickActions.tsx`
- `src/components/dashboard/RecentActivity.tsx`

**API Endpoints:**
- `GET /api/dashboard/stats` - Dashboard statistics
- `GET /api/dashboard/recent` - Recent activity data

**Features:**
- Welcome message with user info
- Statistics cards (using shadcn Card component)
- Quick action buttons
- Recent activity feed
- Loading states with skeleton components

---

### 4. Items/Products Page
**Path:** `/items`
**Files to create:**
- `src/pages/ItemsPage.tsx`
- `src/components/items/ItemList.tsx`
- `src/components/items/ItemCard.tsx`
- `src/components/items/ItemFilters.tsx`
- `src/components/items/ItemSearch.tsx`
- `src/types/item.ts` - Item type definitions

**API Endpoints:**
- `GET /api/items` - List items with pagination/filtering
- `DELETE /api/items/:id` - Delete item

**Features:**
- Data table with sorting and filtering
- Search functionality
- Pagination using shadcn Pagination
- Item cards with actions (edit, delete)
- Empty states and error handling

---

### 5. Add/Edit Item Page
**Path:** `/items/new` & `/items/:id/edit`
**Files to create:**
- `src/pages/ItemFormPage.tsx`
- `src/components/items/ItemForm.tsx`
- `src/components/forms/FormField.tsx` - Reusable form field wrapper
- `src/schemas/itemSchema.ts` - Zod validation schema

**API Endpoints:**
- `POST /api/items` - Create new item
- `PUT /api/items/:id` - Update existing item
- `GET /api/items/:id` - Get item details

**Features:**
- Form with validation using React Hook Form + Zod
- File upload for images
- Form state persistence
- Success/error notifications using Sonner
- Cancel confirmation dialog

---

### 6. Profile/Settings Page
**Path:** `/profile`
**Files to create:**
- `src/pages/ProfilePage.tsx`
- `src/components/profile/UserProfile.tsx`
- `src/components/profile/AccountSettings.tsx`
- `src/components/profile/PasswordChange.tsx`

**API Endpoints:**
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile
- `PUT /api/user/password` - Change password

**Features:**
- User avatar upload
- Profile information form
- Password change form
- Account preferences
- Delete account confirmation

---

### 7. Error Pages
**Files to create:**
- `src/pages/NotFoundPage.tsx` - 404 error page
- `src/pages/ErrorPage.tsx` - Generic error page
- `src/components/errors/ErrorBoundary.tsx` - React error boundary

**Features:**
- Custom 404 page with navigation
- Generic error page for API errors
- Error boundary for unhandled errors
- Retry mechanisms

---

## Common Components & Utils

### Shared Components
- `src/components/common/LoadingSpinner.tsx`
- `src/components/common/EmptyState.tsx`
- `src/components/common/ConfirmDialog.tsx`
- `src/components/common/ImageUpload.tsx`
- `src/components/common/DataTable.tsx` - Reusable table component

### Utilities
- `src/lib/validations.ts` - Common Zod schemas
- `src/lib/formatters.ts` - Date/number formatters
- `src/lib/storage.ts` - Local storage utilities
- `src/hooks/useDebounce.ts` - Debounce hook for search
- `src/hooks/useConfirm.ts` - Confirmation dialog hook

### Services
- `src/services/items.ts` - Items API service
- `src/services/user.ts` - User API service
- Update `src/services/auth.ts` - Authentication service

### Types
- `src/types/common.ts` - Common type definitions
- Update existing `src/types/api.ts` and `src/types/user.ts`

---

## Routing Setup
**File to modify:** `src/main.tsx`
**File to create:** `src/router/index.tsx`

**Routes:**
```
/login - LoginPage (public)
/register - RegisterPage (public)
/ - HomePage (protected)
/items - ItemsPage (protected)
/items/new - ItemFormPage (create mode, protected)
/items/:id/edit - ItemFormPage (edit mode, protected)
/profile - ProfilePage (protected)
/404 - NotFoundPage
```

---

## State Management
- TanStack Query for server state
- React Context for theme and user state
- Local component state for forms and UI

---

## Testing Strategy
- Unit tests for utilities and hooks
- Component tests for key components
- Integration tests for forms and API interactions
- Update existing test setup in `src/test/`

---

## Implementation Order
1. Create authentication pages (LoginPage, RegisterPage)
2. Setup protected routing and auth guards
3. Setup layout structure for authenticated users
4. Create common components and utilities
5. Implement HomePage with basic dashboard
6. Build ItemsPage with list functionality
7. Add ItemFormPage for CRUD operations
8. Complete ProfilePage
9. Add error handling and loading states
10. Implement testing suite
11. Polish UI/UX and responsiveness

This plan provides a complete small application with CRUD functionality, proper routing, form handling, and modern React patterns using the existing starter template foundation.