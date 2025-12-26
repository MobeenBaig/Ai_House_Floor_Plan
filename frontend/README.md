# AI House Plans Frontend

A modern, responsive Next.js application for AI-powered floor plan generation. Built with React 19, TypeScript, and Tailwind CSS, featuring authentication, real-time design tools, and seamless backend integration.

## 🎯 Overview

This frontend application provides an intuitive interface for users to:

- Design custom floor plans using AI assistance
- Visualize architectural layouts in real-time
- Save and manage design history
- Authenticate via Google OAuth or email/password
- Export designs in multiple formats

## 🏗️ Architecture

```
Frontend (Next.js) ↔ Backend (FastAPI) ↔ AI Services (Gradio) ↔ Cloud Storage (Cloudinary)
     ↓
Database (MongoDB) ↔ Authentication (NextAuth.js)
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- MongoDB database
- Backend API running (see backend README)

### Installation

1. **Navigate to frontend directory:**

```bash
cd frontend
```

2. **Install dependencies:**

```bash
npm install
# or
yarn install
```

3. **Configure environment:**

```bash
# Copy and edit environment variables
cp .env.example .env.local  # if you have one, otherwise edit .env
```

4. **Generate Prisma client:**

```bash
npm run generate
# or
npx prisma generate
```

5. **Start development server:**

```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
frontend/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API routes
│   │   │   ├── auth/          # NextAuth.js routes
│   │   │   ├── generate/      # Floor plan generation
│   │   │   └── plans/         # Plan management
│   │   ├── generate/          # Main design page
│   │   ├── login/             # Authentication pages
│   │   ├── signup/
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── components/            # React components
│   │   ├── Generate/          # Design tool components
│   │   │   ├── DesignerSidebar.tsx
│   │   │   ├── GeneratedContent.tsx
│   │   │   └── HistorySidebar.tsx
│   │   ├── Layout/            # Layout components
│   │   │   ├── Header.tsx
│   │   │   ├── NextAuthProvider.tsx
│   │   │   └── ThemeProvider.tsx
│   │   └── ui/                # Reusable UI components
│   ├── contexts/              # React contexts
│   │   └── sidebar-context.tsx
│   ├── lib/                   # Utilities and configurations
│   │   ├── auth-options.ts    # NextAuth configuration
│   │   ├── cloudinary.ts      # Cloudinary utilities
│   │   ├── prisma.ts          # Database client
│   │   ├── uploadToCloudinary.ts
│   │   └── utils.ts           # Helper functions
│   └── types/                 # TypeScript type definitions
│       └── next-auth.d.ts
├── prisma/                    # Database schema
│   └── schema.prisma
├── public/                    # Static assets
├── .env                       # Environment variables
├── next.config.js            # Next.js configuration
├── tailwind.config.js        # Tailwind CSS config
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies and scripts
```

## 🔄 Application Flow

### 1. **Landing Page** (`/`)

- **Purpose**: Marketing and onboarding
- **Features**:
  - Hero section with call-to-action
  - Feature showcase with animations
  - How-it-works explanation
  - Responsive design with dark/light themes
- **Flow**: User clicks "Create Your Floor Plan" → navigates to `/generate`

### 2. **Authentication** (`/login`, `/signup`)

- **Methods**:
  - Google OAuth (social login)
  - Email/password credentials
- **Features**:
  - Form validation
  - Error handling
  - Redirect after login
- **Integration**: NextAuth.js with Prisma adapter

### 3. **Design Studio** (`/generate`)

- **Core Functionality**: Main floor plan design interface
- **Components**:
  - **Designer Sidebar**: Input controls for dimensions and room counts
  - **Generated Content**: Real-time visualization and results display
  - **History Sidebar**: Saved designs management

#### Design Flow:

```
User Input → Form Validation → API Call → Backend Processing → Results Display
     ↓              ↓              ↓              ↓              ↓
Real-time   Unit Conversion   FastAPI        AI Generation   Image Render
Updates     (ft² ↔ m²)       Backend        + Cloudinary     + Save Option
```

### 4. **API Integration**

#### Frontend → Backend Communication:

```typescript
// Generate floor plan
const response = await fetch(`${FASTAPI_URL}/generate-floor-plan`, {
	method: "POST",
	headers: { "Content-Type": "application/json" },
	body: JSON.stringify({
		width: 10.0,
		length: 8.0,
		bedrooms: 2,
		bathrooms: 1,
		kitchens: 1,
		livingRooms: 1,
	}),
});
```

#### Data Processing Pipeline:

1. **Input Validation**: Pydantic models on backend
2. **Unit Conversion**: Automatic ft² ↔ m² conversion
3. **AI Processing**: Gradio service integration
4. **Image Generation**: Matplotlib visualization
5. **Cloud Storage**: Cloudinary upload with fallbacks
6. **Response**: Base64 + Cloudinary URLs

## 🔧 Configuration

### Environment Variables

```env
# Database
DATABASE_URL="mongodb+srv://..."

# Authentication
NEXTAUTH_SECRET="your-secret"
NEXTAUTH_URL="http://localhost:3000"
JWT_SECRET="your-jwt-secret"

# OAuth (Optional)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Cloud Storage
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

# Backend API
FASTAPI_URL="http://localhost:8000"
```

### Database Schema

**Users**: Authentication and profile data
**Accounts**: OAuth provider connections
**Sessions**: Authentication sessions
**Plans**: Anonymous user designs
**FloorPlanHistory**: Authenticated user saved designs

## 🎨 UI/UX Features

### Design System

- **Framework**: Tailwind CSS with custom design tokens
- **Theme**: Dark/Light mode with system preference detection
- **Typography**: Poppins font family
- **Components**: Radix UI primitives with custom styling

### Responsive Design

- **Mobile-First**: Optimized for mobile devices
- **Tablet/Desktop**: Adaptive layouts
- **Touch-Friendly**: Large touch targets and gestures

### Animations & Interactions

- **Framer Motion**: Smooth page transitions and micro-interactions
- **Loading States**: Skeleton screens and progress indicators
- **Toast Notifications**: User feedback with react-hot-toast
- **Hover Effects**: Interactive elements with visual feedback

## 🔐 Authentication & Security

### NextAuth.js Integration

- **Providers**: Google OAuth + Credentials
- **Database**: Prisma adapter for MongoDB
- **Sessions**: JWT-based session management
- **Middleware**: Route protection and redirects

### Security Features

- **CSRF Protection**: Built-in NextAuth.js security
- **Secure Cookies**: HttpOnly and SameSite protection
- **Input Validation**: Client and server-side validation
- **Environment Security**: No hardcoded secrets

## 📊 State Management

### Context Providers

- **Theme Context**: Dark/light mode management
- **Sidebar Context**: Design tool state management
- **Auth Context**: NextAuth.js session provider

### Local State

- **Component State**: React useState for UI interactions
- **Form State**: Controlled inputs with validation
- **API State**: Loading, error, and success states

## 🔌 API Routes

### Authentication (`/api/auth/[...nextauth]`)

- **GET/POST**: NextAuth.js handler
- **Features**: Login, logout, session management

### Floor Plan Generation (`/api/generate`)

- **POST**: Generate new floor plan
- **Flow**: Frontend → Backend API → AI Processing → Response

### Plan Management (`/api/plans`)

- **GET**: Retrieve user's saved plans
- **POST**: Save new plan to database
- **PUT**: Update existing plan
- **DELETE**: Remove plan from history

## 🧪 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run generate     # Generate Prisma client
```

### Development Features

- **Hot Reload**: Automatic page refreshes
- **TypeScript**: Full type checking and IntelliSense
- **ESLint**: Code quality and consistency
- **Prettier**: Automatic code formatting

## 🚀 Deployment

### Build Process

```bash
npm run build
npm run start
```

### Environment Setup

- Configure production environment variables
- Set up MongoDB database
- Configure Cloudinary credentials
- Ensure backend API is accessible

### Docker Support

```bash
# Build and run with Docker
docker build -t ai-house-plans-frontend .
docker run -p 3000:3000 ai-house-plans-frontend
```

## 🐛 Troubleshooting

### Common Issues

**Database Connection:**

```bash
# Check MongoDB connection
npx prisma db push
npx prisma studio
```

**Authentication Issues:**

- Verify NEXTAUTH_SECRET and NEXTAUTH_URL
- Check Google OAuth credentials
- Ensure JWT_SECRET is set

**API Connection:**

- Verify FASTAPI_URL points to running backend
- Check CORS configuration
- Review network/firewall settings

**Build Issues:**

```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

## 🤝 Contributing

1. Follow TypeScript and ESLint rules
2. Use conventional commit messages
3. Test components and API routes
4. Update documentation for changes
5. Follow existing code patterns

## 📄 License

MIT License - see project root for details.

---

**Built with ❤️ using Next.js, React, and modern web technologies.**
