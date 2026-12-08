# Richfield Connect

## Student Information
- **Student Name:** SAMURA MUDIMULA
- **Student Number:** 402606937
- **Module:** Web Technology 512
- **Assignment Title:** Richfield Connect - Academic Social Engagement Platform

## Application Description

Richfield Connect is a professional academic social engagement platform designed for students at Richfield Graduate Institute of Technology. Unlike public social media platforms, Richfield Connect is built around institutional values: professionalism, academic integrity, and peer collaboration.

The platform enables students to:
- Register and create personal academic profiles
- Share posts, thoughts, and academic content with the student community
- Engage with posts through likes and comments
- Manage their own content through editing and deletion
- Experience a seamless, responsive, and visually consistent interface

## Component Architecture

The application follows a React Single-Page Application (SPA) architecture with the following component structure:

### Views (src/views/)
- **Home.jsx** - Landing page with hero section and feature highlights
- **About.jsx** - Platform information, community guidelines, and contact details
- **Profile.jsx** - Dynamic student profile display with statistics
- **Feed.jsx** - Interactive post feed with create post functionality

### Components (src/components/)
- **Navbar.jsx** - Persistent navigation bar across all views
- **Footer.jsx** - Consistent footer with institutional information
- **SignUpForm.jsx** - Controlled registration form with real-time validation
- **ProfilePreview.jsx** - Live profile preview component (receives props from SignUpForm)
- **CreatePost.jsx** - Post creation component with controlled textarea
- **Post.jsx** - Individual post card with like and delete functionality

### Context (src/context/)
- **AppContext.jsx** - Global state management using Context API and useReducer
  - Manages user profile and posts array
  - Handles actions: REGISTER_USER, ADD_POST, TOGGLE_LIKE, DELETE_POST
  - Persists data to localStorage

### State Management
- Global state is managed using React's Context API combined with useReducer
- Data persistence is achieved through Browser localStorage
- State is hydrated from localStorage on application mount
- Changes to posts array automatically sync to localStorage

## Installation and Setup Instructions

### Prerequisites
- Node.js (version 18 or later recommended)
- npm or yarn package manager

### Step-by-Step Instructions

1. **Navigate to the project directory:**
   ```bash
   cd react-assignment
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   The application will be available at `http://localhost:5173`

5. **To build for production:**
   ```bash
   npm run build
   ```

6. **To preview the production build:**
   ```bash
   npm run preview
   ```

## Technologies Used

- **React 19.2.8** - UI library for building the application
- **React Router v7.18.4** - Client-side routing for SPA navigation
- **Vite 8.3.0** - Build tool and development server
- **localStorage API** - Client-side data persistence

## Key Features Implemented

### Registration System
- Controlled form with real-time validation
- Inline error messages (no alert boxes)
- Live profile preview that updates as user types
- Data persisted to localStorage
- Automatic navigation to profile after successful registration

### Profile System
- Dynamic profile display from localStorage/state
- Circular avatar with user initials
- Interest tags displayed as styled badges
- Dynamic post count based on user's posts
- Statistics row (Posts, Connections, Groups)

### Feed System
- Create posts with unique ID and timestamp
- Like functionality with toggle behavior
- Delete posts with confirmation dialog
- Posts persist across page refreshes
- Fade-in animation for new posts

### UI/UX Features
- Richfield Blue (#003087) branding throughout
- Responsive design across desktop (1024px+), tablet (768-1023px), and mobile (320-767px)
- CSS transitions on navigation links, buttons, and form inputs
- Hover effects and focus states
- Professional academic aesthetic

## External Resources Referenced

- React Documentation: https://react.dev
- React Router Documentation: https://reactrouter.com
- Vite Documentation: https://vitejs.dev
- MDN Web Docs - localStorage API: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
- CSS Flexbox and Grid Layouts: https://developer.mozilla.org/en-US/docs/Web/CSS

## Assignment Requirements Compliance

This application meets all assignment requirements:

- React Single-Page Application with React Router v6
- Functional components using React Hooks (no class components)
- Client-side routing with programmatic navigation
- Global state management using Context API and useReducer
- localStorage persistence for user profile and posts
- Real-time form validation with inline error messages
- Live profile preview with props-based data flow
- Dynamic profile view with no hardcoded values
- Interactive feed with create, like, and delete functionality
- Responsive design across all required breakpoints
- Richfield institutional branding (#003087)
- Minimum three CSS transitions/animations
- No third-party state management libraries
- No backend, database, or server-side code
- Clean, well-documented code with inline comments

## Browser Compatibility

The application is designed to work on modern browsers including:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is developed for educational purposes as part of the Web Technology 512 module at Richfield Graduate Institute of Technology.
