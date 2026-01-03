# AI House Plans Frontend

[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-6.18-2D3748)](https://www.prisma.io/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

An advanced, production-ready Next.js application for AI-powered floor plan generation and visualization. Built with Next.js 15, React 19, TypeScript, and Tailwind CSS v3, featuring secure authentication, real-time design tools, intelligent room constraint validation, and seamless integration with FastAPI backend and Gradio AI services.

## 📖 Table of Contents

- [🎯 Overview](#-overview)
    - [Core Features](#core-features)
- [🏗️ Architecture](#️-architecture)
    - [Data Flow Architecture](#data-flow-architecture)
- [🚀 Quick Start](#-quick-start)
    - [Prerequisites](#prerequisites)
    - [Installation](#installation)
- [📦 Project Structure](#-project-structure)
- [🔄 Complete Application Flow](#-complete-application-flow)
    - [1. Landing Page](#1-landing-page)
    - [2. Authentication System](#2-authentication-system)
    - [3. Design Studio](#3-design-studio)
        - [Floor Plan Input Parameters](#floor-plan-input-parameters)
        - [Smart Constraint System](#smart-constraint-system)
        - [Unit Conversion System](#unit-conversion-system)
        - [Generation Output](#generation-output)
    - [4. API Integration Architecture](#4-api-integration-architecture)
- [🗄️ Database Schema](#️-database-schema)
    - [Schema Configuration](#schema-configuration)
    - [Core Models](#core-models)
    - [Database Operations](#database-operations)
- [🔧 Configuration](#-configuration)
    - [Environment Variables](#environment-variables)
    - [Configuration Details](#configuration-details)
    - [Next.js Configuration](#nextjs-configuration)
    - [Tailwind Configuration](#tailwind-configuration)
    - [TypeScript Configuration](#typescript-configuration)
    - [Prisma Configuration](#prisma-configuration)
    - [Design System (CSS Variables)](#design-system-css-variables)
- [🎨 UI/UX Features](#-uiux-features)
    - [Design System](#design-system)
    - [Responsive Design](#responsive-design)
    - [Animation System](#animation-system)
    - [Accessibility Features](#accessibility-features)
    - [Dark/Light Theme System](#darklight-theme-system)
- [🔐 Authentication & Security](#-authentication--security)
    - [NextAuth.js v4 Integration](#nextauthjs-v4-integration)
    - [Route Protection](#route-protection)
    - [Password Security](#password-security)
- [📊 State Management](#-state-management)
    - [Context Providers](#context-providers)
    - [Local State Management](#local-state-management)
    - [Server State](#server-state)
- [🔌 API Routes](#-api-routes)
    - [Authentication](#authentication-nextauthnextauth)
    - [Floor Plan Generation](#floor-plan-generation-apigenerate)
    - [Plan Management](#plan-management-apiplans)
    - [Signup](#signup-apisignup)
- [🧪 Development & Testing](#-development--testing)
    - [Available Scripts](#available-scripts)
    - [Development Features](#development-features)
    - [Testing Strategy](#testing-strategy)
    - [Debugging](#debugging)
- [🚀 Deployment](#-deployment)
    - [Build Process](#build-process)
    - [Deployment Platforms](#deployment-platforms)
    - [Environment Setup](#environment-setup)
    - [Performance Optimization](#performance-optimization)
    - [Monitoring & Analytics](#monitoring--analytics)
    - [Post-Deployment](#post-deployment)
- [🐛 Troubleshooting](#-troubleshooting)
    - [Common Issues](#common-issues)
    - [Debug Mode](#debug-mode)
    - [Performance Debugging](#performance-debugging)
    - [Getting Help](#getting-help)
- [🤝 Contributing](#-contributing)
    - [Development Workflow](#development-workflow)
    - [Code Standards](#code-standards)
    - [Component Guidelines](#component-guidelines)
    - [Testing Requirements](#testing-requirements)
    - [Documentation](#documentation)
    - [Pull Request Guidelines](#pull-request-guidelines)
    - [Release Process](#release-process)
- [📄 License](#-license)
- [🎯 Project Summary](#-project-summary)

---

## 🔗 Quick Links

| Resource         | Link                                                                           | Description                      |
| ---------------- | ------------------------------------------------------------------------------ | -------------------------------- |
| 🌐 Live Demo     | [Coming Soon](#)                                                               | Production deployment            |
| 📚 Backend Docs  | [../backend/README.md](../backend/README.md)                                   | FastAPI backend documentation    |
| 🐛 Report Issues | [GitHub Issues](https://github.com/yourusername/ai-house-plans-website/issues) | Bug reports and feature requests |
| 📖 API Docs      | [API Routes](#-api-routes)                                                     | Complete API reference           |
| 🚀 Quick Start   | [Getting Started](#-quick-start)                                               | Setup and installation guide     |
| 🔧 Configuration | [Environment Setup](#-configuration)                                           | Configuration reference          |

---

## 🎯 Overview

This enterprise-grade frontend application delivers a comprehensive floor plan design experience:

### Core Features

- **AI-Powered Generation**: Leverages Gradio AI services for intelligent floor plan layout generation
- **Real-Time Visualization**: Instant preview of floor plans with Cloudinary-hosted images
- **Smart Constraints**: Dynamic room limit validation based on total area (30m² - 500m²)
- **Unit Flexibility**: Seamless conversion between metric (m²) and imperial (ft²) systems
- **Marla Presets**: Quick selection for standard Pakistani housing sizes (3, 5, 7, 10 Marla, 1 Kanal)
- **Authenticated Storage**: Persistent floor plan history with user-specific access control
- **Responsive Design**: Mobile-first approach with collapsible sidebars and adaptive layouts
- **Theme Support**: System-aware dark/light mode with localStorage persistence
- **Social Login**: Google OAuth integration with automatic Cloudinary profile picture upload
- **Type Safety**: Full TypeScript coverage with strict type checking

## 🏗️ Architecture

### Data Flow Architecture

```mermaid
sequenceDiagram
    participant User as User Browser
    participant FE as Frontend (Next.js)
    participant API as Next.js API Routes
    participant BE as FastAPI Backend
    participant AI as Gradio AI Service
    participant MPL as Matplotlib
    participant CDN as Cloudinary
    participant DB as PostgreSQL (Supabase)

    User->>FE: Enter floor plan parameters
    Note over User,FE: Width, Length, Rooms
    FE->>FE: Validate constraints
    FE->>API: POST /api/generate
    API->>BE: POST /generate-floor-plan
    BE->>AI: Request layout generation
    AI-->>BE: Return graph (nodes, edges)
    BE->>MPL: Render visualization
    MPL-->>BE: PNG image (base64)
    BE->>CDN: Upload image
    CDN-->>BE: Return optimized URL
    BE->>DB: Save to FloorPlanHistory
    BE-->>API: Response with URLs
    API-->>FE: Return floor plan data
    FE->>User: Display floor plan
    Note over User,FE: Image + Metadata
```

The application follows a layered architecture with the following components:

**Client Layer:**

- **React 19 + TypeScript + Tailwind CSS**: Modern frontend framework with type safety and utility-first styling
- **DesignerSidebar**: Input controls for floor plan parameters (dimensions, rooms, units)
- **GeneratedContent**: Visualization canvas displaying generated floor plans
- **HistorySidebar**: Management of saved user designs

**Server Layer:**

- **Next.js 15 (App Router)**: API routes handling authentication, generation, and CRUD operations
- **FastAPI Backend (Port 8000)**: Python API server with /generate-floor-plan endpoint
- **Prisma ORM**: Database abstraction with models for User, Account, Session, FloorPlanHistory

**AI & Processing Layer:**

- **Gradio AI Service**: Generates room layouts and graph-based floor plans
- **Matplotlib**: Renders floor plan visualizations as PNG images

**Data & Storage Layer:**

- **PostgreSQL (Supabase)**: Hosted database with pooled connections (port 6543) and direct access (port 5432)
- **Cloudinary**: Image storage with optimized URLs and automatic WebP formatting

**Data Flow:**

1. User interacts with Client Browser components
2. HTTPS requests sent to Next.js API routes
3. Next.js forwards generation requests to FastAPI backend
4. FastAPI calls Gradio AI service for layout generation
5. AI-generated data processed and visualized with Matplotlib
6. Images uploaded to Cloudinary for optimized delivery
7. Results stored in PostgreSQL via Prisma ORM
8. Response returned through the chain to update client UI

## 🚀 Quick Start

### Prerequisites

Before you begin, ensure you have:

- **Node.js** 18.0 or higher ([Download](https://nodejs.org/))
    ```bash
    # Check version
    node --version  # Should be v18.0.0 or higher
    ```
- **npm** 9.0+ or **yarn** 1.22+
    ```bash
    # Check version
    npm --version   # Should be 9.0.0 or higher
    ```
- **PostgreSQL** database (Supabase recommended)
    - [Create free account](https://supabase.com)
    - Get connection strings from project settings
- **Backend API** running on port 8000
    - See [backend README](../backend/README.md) for setup
    - Verify: `curl http://localhost:8000/health`

**Required Accounts:**

- ✅ [Supabase](https://supabase.com) - PostgreSQL database hosting
- ✅ [Cloudinary](https://cloudinary.com) - Image storage and optimization
- ⚠️ [Google Cloud Console](https://console.cloud.google.com) - OAuth (optional)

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

Create a `.env` file in the frontend directory and add the following variables:

```bash
# Database connection (Supabase PostgreSQL)
DATABASE_URL="postgresql://[user]:[password]@[host]:[port]/[database]?pgbouncer=true"
DIRECT_URL="postgresql://[user]:[password]@[host]:[port]/[database]"

# Authentication
NEXTAUTH_SECRET="your-super-secret-key"
NEXTAUTH_URL="http://localhost:3000"
JWT_SECRET="your-jwt-secret"

# Google OAuth (Optional)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Cloud Storage
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

# Backend API
FASTAPI_URL="http://localhost:8000"
```

4. **Generate Prisma client:**

```bash
npm run generate
# or
npx prisma generate
```

5. **Push database schema:**

```bash
npx prisma db push
```

6. **Start development server:**

```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:3000`

## 📦 Project Structure

```
frontend/
├── .env
├── next.config.js
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── prisma/
│   └── schema.prisma
├── public/
└── src/
    ├── app/
    │   ├── api/
    │   │   ├── auth/
    │   │   │   ├── [...nextauth]/
    │   │   │   └── signup/
    │   │   ├── generate/
    │   │   └── plans/
    │   ├── generate/
    │   ├── login/
    │   ├── signup/
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    ├── components/
    │   ├── Generate/
    │   ├── Layout/
    │   └── ui/
    ├── contexts/
    ├── lib/
    └── types/
```

## 🔄 Complete Application Flow

### 1. **Landing Page** (`/`)

**Purpose**: Marketing and user onboarding with modern animations

**Implementation**:

- **Framework**: Server-rendered React component with client-side hydration
- **Animations**: Framer Motion with custom variants (fadeInUp, staggerContainer, scaleIn)
- **Background**: Multiple gradient blur effects with opacity animations
- **Typography**: Poppins font loaded via `next/font/google`
- **Navigation**: Smooth scrolling with `scrollIntoView` API

**Features**:

- Hero section with gradient text animations (purple-to-cyan gradient)
- Feature showcase with staggered entrance animations (0.15s delay between children)
- Interactive elements with hover effects using Tailwind CSS utilities
- Responsive breakpoints: mobile (320px+), tablet (768px+), desktop (1024px+)
- System-aware theme detection via ThemeProvider

**User Journey**:

```
User Lands on / → Views Hero Section → Scrolls Through Features →
  Clicks "Create Your Floor Plan" → Redirected to /generate or /login
```

### 2. **Authentication System**

#### **Architecture**

```
NextAuth.js v4 Handler
  ├── Prisma Adapter (database sessions)
  ├── JWT Strategy (stateless tokens)
  ├── Google OAuth Provider
  └── Credentials Provider (email/password)
```

#### **Login/Signup Pages** (`/login`, `/signup`)

**Multi-Step Signup Flow**:

1. **Email Collection**: Validates email format, checks for existing users
2. **Password Creation**: Enforces strong password requirements
3. **Profile Completion**: firstName, lastName, optional profile picture
4. **Account Creation**:
    - Hashes password with bcryptjs (10 salt rounds)
    - Creates User record in PostgreSQL
    - Establishes session with NextAuth

**Google OAuth Flow**:

```
User Clicks "Sign in with Google" →
  Redirects to Google Consent Screen →
  Google Returns Authorization Code →
  NextAuth Exchanges Code for Tokens →
  Fetch Profile Picture from Google →
  Upload to Cloudinary (folder: 'profile-images') →
  Store Cloudinary URL in User.image field →
  Create/Update User Record →
  Establish Session
```

**Session Management**:

- **Storage**: PostgreSQL `sessions` table
- **Token**: Signed JWT with user.id, firstName, lastName, image
- **Expiry**: Configurable via NEXTAUTH_SECRET
- **Callbacks**:
    - `jwt()`: Adds custom fields (firstName, lastName, image) to token
    - `session()`: Injects token data into session object

**Security Features**:

- CSRF protection via `next-auth.csrf-token` cookie
- HttpOnly cookies (SameSite=lax)
- Secure cookies disabled for development (localhost)
- Password hashing with salt
- SQL injection prevention via Prisma

### 3. **Design Studio** (`/generate`)

#### Floor Plan Input Parameters

The design studio accepts the following user inputs for floor plan generation:

**Dimension Inputs:**

- **Width**: 3m - 30m (10ft - 98ft)
    - Controls the horizontal dimension of the floor plan
    - Real-time validation ensures minimum 30m² total area
    - Supports both metric and imperial units
- **Length**: 3m - 30m (10ft - 98ft)
    - Controls the vertical dimension of the floor plan
    - Combined with width to calculate total area
    - Maximum total area: 500m² (5,382 ft²)

**Room Count Inputs:**

- **Living Rooms**: 1-2 rooms
    - Main gathering spaces
    - Limit adjusts based on total area
- **Bedrooms**: 1-4 rooms
    - Private sleeping quarters
    - Dynamic limits based on area constraints
- **Bathrooms**: 1-3 rooms
    - Sanitary facilities
    - Ratio-based validation with bedrooms
- **Kitchens**: 1 room (fixed)
    - Cooking and food preparation area
    - Always limited to 1 for practical design

**Unit Selection:**

- **Metric (m²)**: Default unit system
    - Width/Length in meters
    - Area calculated in square meters
- **Imperial (ft²)**: Alternative unit system
    - Width/Length in feet
    - Area calculated in square feet
    - Auto-conversion to metric for backend processing

**Quick Presets (Marla System - Pakistani Housing Standard):**

```typescript
'3 Marla':  62.71 m²  (6.10m × 10.29m)  // Small house
'5 Marla':  104.51 m² (8.11m × 12.89m)  // Medium house
'7 Marla':  146.24 m² (9.14m × 16.00m)  // Large house
'10 Marla': 209.13 m² (13.60m × 15.38m) // Very large house
'1 Kanal':  418.09 m² (17.74m × 23.57m) // Mansion
```

#### Smart Constraint System

The application implements intelligent, area-based room limits that automatically adjust as users modify floor plan dimensions:

**Area Range Validation:**

```typescript
AREA_RANGE = { min: 30, max: 500 }; // square meters

// Total Area = Width × Length
// Must be between 30m² and 500m²
```

**Dynamic Room Limits by Area:**

| Total Area | Living Rooms         | Bedrooms             | Bathrooms            | Kitchens  |
| ---------- | -------------------- | -------------------- | -------------------- | --------- |
| 30-100 m²  | 1 (min: 1, max: 1)   | 1 (min: 1, max: 1)   | 1 (min: 1, max: 1)   | 1 (fixed) |
| 100-120 m² | 1 (min: 1, max: 1)   | 1-2 (min: 1, max: 2) | 1 (min: 1, max: 1)   | 1 (fixed) |
| 120-200 m² | 1 (min: 1, max: 1)   | 1-2 (min: 1, max: 2) | 1-2 (min: 1, max: 2) | 1 (fixed) |
| 200-300 m² | 1-2 (min: 1, max: 2) | 1-2 (min: 1, max: 2) | 1-2 (min: 1, max: 2) | 1 (fixed) |
| 300-500 m² | 1-2 (min: 1, max: 2) | 3-4 (min: 3, max: 4) | 2-3 (min: 2, max: 3) | 1 (fixed) |

**Constraint Logic Implementation:**

```typescript
// Living Room Limits
if (area <= 100) return { min: 1, max: 1 };
if (area <= 200) return { min: 1, max: 1 };
return { min: 1, max: 2 };

// Bedroom Limits
if (area <= 100) return { min: 1, max: 1 };
if (area <= 300) return { min: 1, max: 2 };
return { min: 3, max: 4 };

// Bathroom Limits
if (area <= 120) return { min: 1, max: 1 };
if (area <= 300) return { min: 1, max: 2 };
return { min: 2, max: 3 };

// Kitchen Limit (Always Fixed)
return { min: 1, max: 1 };
```

**Real-time Validation Features:**

- Constraints update automatically when dimensions change
- Slider ranges adjust dynamically based on total area
- Invalid configurations prevented before submission
- Visual feedback for out-of-range values
- Toast notifications for constraint violations

#### Unit Conversion System

**Conversion Constants:**

```typescript
const M_TO_FT = 3.28084; // 1 meter = 3.28084 feet
const SQ_M_TO_SQ_FT = 10.764; // 1 m² = 10.764 ft²
```

**Metric to Imperial Conversion:**

```typescript
// Display conversion
displayWidth = inputs.width * M_TO_FT; // 10m → 32.81 ft
displayLength = inputs.length * M_TO_FT; // 10m → 32.81 ft
displayArea = totalArea * SQ_M_TO_SQ_FT; // 100m² → 1076.4 ft²
```

**Imperial to Metric Conversion (for backend):**

```typescript
// Backend always receives metric values
if (selectedUnit === "ft²") {
	widthInMeters = inputWidth / M_TO_FT; // 32.81 ft → 10m
	lengthInMeters = inputLength / M_TO_FT; // 32.81 ft → 10m
}
```

#### Generation Output

When the user clicks "Generate Floor Plan", the system returns comprehensive data:

**Response Structure:**

```typescript
interface FloorPlanOutput {
	// Input Echo (for verification)
	width: number; // 10 (meters)
	length: number; // 12 (meters)
	bedrooms: number; // 3
	bathrooms: number; // 2
	kitchens: number; // 1
	livingRooms: number; // 1

	// Calculated Values
	totalArea: number; // 120 (m²)
	generatedAt: string; // "2025-12-26T10:30:00Z"
	message: string; // "Floor plan generated successfully"

	// AI-Generated Layout
	floorPlanLayout: {
		total_rooms: number; // 7
		rooms: Array<{
			id: string; // "room_0"
			type: string; // "bedroom", "bathroom", etc.
			position: [number, number]; // [x, y] coordinates
		}>;
		edges: Array<[string, string]>; // Room connections
	};

	// Image URLs
	floorPlanImageUrl: string; // "data:image/png;base64,..."
	floorPlanImageCloudinaryUrl: string; // "https://res.cloudinary.com/..."
}
```

**Example Output:**

```json
{
	"width": 10,
	"length": 12,
	"bedrooms": 3,
	"bathrooms": 2,
	"kitchens": 1,
	"livingRooms": 1,
	"totalArea": 120,
	"generatedAt": "2025-12-26T10:30:00.000Z",
	"message": "Floor plan generated successfully",
	"floorPlanLayout": {
		"total_rooms": 7,
		"rooms": [
			{ "id": "room_0", "type": "bedroom", "position": [2, 3] },
			{ "id": "room_1", "type": "bedroom", "position": [5, 3] },
			{ "id": "room_2", "type": "bedroom", "position": [8, 3] },
			{ "id": "room_3", "type": "bathroom", "position": [2, 7] },
			{ "id": "room_4", "type": "bathroom", "position": [8, 7] },
			{ "id": "room_5", "type": "kitchen", "position": [5, 10] },
			{ "id": "room_6", "type": "living_room", "position": [5, 6] }
		],
		"edges": [
			["room_0", "room_6"],
			["room_1", "room_6"],
			["room_2", "room_6"]
		]
	},
	"floorPlanImageUrl": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUg...",
	"floorPlanImageCloudinaryUrl": "https://res.cloudinary.com/.../plan_abc123.png"
}
```

**Visual Display:**

- Floor plan rendered as optimized PNG image (800x600px)
- Cloudinary URL used for best performance and CDN delivery
- Fallback to base64 if Cloudinary upload fails
- Color-coded rooms for easy identification:
    - 🟦 **Bedrooms**: Blue (#3B82F6)
    - 🟨 **Bathrooms**: Yellow (#FCD34D)
    - 🟩 **Kitchen**: Green (#10B981)
    - 🟪 **Living Room**: Purple (#8B5CF6)
- Room labels with dimensions
- Connection lines showing room relationships

**User Actions Post-Generation:**

1. **View**: Instantly displayed on canvas with zoom/pan controls
2. **Save**: Store to database (requires authentication)
3. **Download**: Save PNG to local device
4. **Print**: Print-optimized layout with margins
5. **Regenerate**: Create new variation with same or modified parameters
6. **Share**: Copy shareable link (future feature)

**Core Architecture**:

```
FloorPlanCreator (Main Component)
  ├── DesignerSidebar (Input Controls)
  │   ├── Dimension Inputs (width, length)
  │   ├── Unit Toggle (m² ↔ ft²)
  │   ├── Marla Preset Buttons
  │   └── RoomSelector Components
  ├── GeneratedContent (Visualization)
  │   ├── FloorPlanCanvas (Image Display)
  │   └── Action Buttons (Save, Print, Download)
  └── HistorySidebar (Saved Designs)
      ├── User Plans List
      └── Delete Functionality
```

**State Management**:

```typescript
const [inputs, setInputs] = useState<Inputs>({
	width: 10, // meters
	length: 10, // meters
	bedrooms: 3,
	bathrooms: 2,
	kitchens: 1,
	livingRooms: 1,
});
const [selectedUnit, setSelectedUnit] = useState<"m²" | "ft²">("m²");
const [apiResponse, setApiResponse] = useState<Inputs | null>(null);
const [showResults, setShowResults] = useState(false);
const [isGenerating, setIsGenerating] = useState(false);
```

**Smart Constraint System**:

```typescript
// Area-based room limits (from lib/utils.ts)
AREA_RANGE = { min: 30, max: 500 }  // m²

LIVING_ROOM_LIMITS:
  0-100m²:   1-1 rooms
  100-200m²: 1-1 rooms
  200-500m²: 1-2 rooms

BEDROOM_LIMITS:
  0-100m²:   1-1 rooms
  100-300m²: 1-2 rooms
  300-500m²: 3-4 rooms

BATHROOM_LIMITS:
  0-120m²:   1-1 rooms
  120-300m²: 1-2 rooms
  300-500m²: 2-3 rooms

KITCHEN_LIMITS: Always 1 (fixed)
```

**Marla Preset System**:

```typescript
MARLA_SIZES = {
  '3marla':  { width: 6.10m,  length: 10.29m } // 62.71m²
  '5marla':  { width: 8.11m,  length: 12.89m } // 104.51m²
  '7marla':  { width: 9.14m,  length: 16.00m } // 146.24m²
  '10marla': { width: 13.60m, length: 15.38m } // 209.13m²
  '1kanal':  { width: 17.74m, length: 23.57m } // 418.09m²
}
```

**Generation Flow**:

```
1. User Adjusts Dimensions
   ↓
2. Real-time Validation
   - Check area range (30-500m²)
   - Adjust room limits dynamically
   - Convert units if needed (m ↔ ft)
   ↓
3. User Clicks "Generate Floor Plan"
   - Disable button (isGenerating = true)
   - Show toast notification
   ↓
4. POST to /api/generate
   {
     width: 10,
     length: 10,
     bedrooms: 3,
     bathrooms: 2,
     kitchens: 1,
     livingRooms: 1
   }
   ↓
5. Next.js API Route Forwards to FastAPI
   POST http://localhost:8000/generate-floor-plan
   ↓
6. FastAPI Backend Processing
   - Validate input with Pydantic
   - Call Gradio AI service
   - Generate room layout graph
   - Create floor plan visualization
   - Render with Matplotlib
   - Convert to base64 PNG
   - Upload to Cloudinary
   ↓
7. Response to Frontend
   {
     width: 10,
     length: 10,
     bedrooms: 3,
     bathrooms: 2,
     kitchens: 1,
     livingRooms: 1,
     totalArea: 100,
     generatedAt: "2025-12-26T10:30:00Z",
     message: "Floor plan generated successfully",
     floorPlanLayout: { /* Gradio graph data */ },
     floorPlanImageUrl: "data:image/png;base64,...",
     floorPlanImageCloudinaryUrl: "https://res.cloudinary.com/.../"
   }
   ↓
8. UI Update
   - setApiResponse(responseData)
   - setShowResults(true)
   - Display FloorPlanCanvas with Cloudinary image
   - Enable Save button
   ↓
9. User Clicks "Save Design"
   - Check authentication (session?.user?.id)
   - POST to /api/plans
   - Save to FloorPlanHistory table
   - Update HistorySidebar
   - Show success toast
```

**Unit Conversion Logic**:

```typescript
const M_TO_FT = 3.28084; // 1m = 3.28084ft
const SQ_M_TO_SQ_FT = M_TO_FT * M_TO_FT; // 10.764 ft²/m²

// Display value conversion
if (selectedUnit === "ft²") {
	displayWidth = inputs.width * M_TO_FT;
	displayLength = inputs.length * M_TO_FT;
} else {
	displayWidth = inputs.width;
	displayLength = inputs.length;
}

// Input value conversion (ft → m)
if (selectedUnit === "ft²" && userInputInFeet) {
	valueInMeters = userInputInFeet / M_TO_FT;
}
```

**Real-time Features**:

- **Instant Validation**: onChange handlers update state immediately
- **Dynamic Sliders**: Min/max adjust based on calculated area
- **Live Preview**: Canvas updates as soon as apiResponse changes
- **Responsive Sidebars**: Auto-collapse on mobile (<768px)
- **Toast Notifications**: Visual feedback for all actions (success/error)

### 4. **API Integration Architecture**

#### **Frontend → Backend Communication**

**Endpoint**: `/api/generate` (POST)

**Request Handler**:

```typescript
// File: src/app/api/generate/route.ts
export async function POST(request: NextRequest) {
	const body: PlanInput = await request.json();

	const FASTAPI_URL = process.env.FASTAPI_URL || "http://localhost:8000";

	const response = await fetch(`${FASTAPI_URL}/generate-floor-plan`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(body),
	});

	const result: PlanOutput = await response.json();
	return NextResponse.json(result);
}
```

**Data Processing Pipeline**:

1. **Input Validation**:
    - Frontend: TypeScript type checking + constraint validation
    - Backend: Pydantic model validation
    - Ensures: width, length, room counts are valid

2. **Unit Conversion**:
    - Frontend: Always sends meters to backend
    - Backend: Processes in meters
    - Display: Converts to selected unit (m²/ft²)

3. **AI Processing** (Gradio):
    - Receives room requirements
    - Generates graph-based layout
    - Returns nodes (rooms) and edges (connections)

4. **Image Generation** (Matplotlib):
    - Visualizes graph layout
    - Applies custom styling (colors, labels)
    - Renders to PNG format
    - Converts to base64 string

5. **Cloud Storage** (Cloudinary):
    - Uploads base64 image
    - Returns optimized URL
    - Auto-formats to WebP for browsers that support it

6. **Database Persistence** (Prisma):
    - Saves to FloorPlanHistory on user request
    - Includes: dimensions, room counts, image URL, timestamp

7. **Response Optimization**:
    - Returns both base64 and Cloudinary URL
    - Allows immediate display while Cloudinary propagates
    - Frontend prefers Cloudinary URL for performance

**Error Handling Strategy**:

```typescript
try {
  const response = await fetch('/api/generate', {...});

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Generation failed');
  }

  const data = await response.json();
  setApiResponse(data);

} catch (error) {
  console.error('Generation error:', error);

  toast.error(
    error.message || 'Failed to generate floor plan',
    { duration: 6000, position: 'top-center' }
  );

  // Fallback: Use input data for UI consistency
  setApiResponse(inputData);
}
```

**Error Types Handled**:

- **Network Errors**: Offline/timeout scenarios
- **Validation Errors**: Invalid input (400 responses)
- **AI Generation Failures**: Gradio service errors (500 responses)
- **Storage Failures**: Cloudinary upload errors
- **Database Errors**: Prisma transaction failures

## 🗄️ Database Schema

**Technology**: PostgreSQL 14+ (Supabase hosted)
**Connection**: Pooled via PgBouncer (port 6543) + Direct (port 5432)
**ORM**: Prisma 6.18.0

### Schema Configuration

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")    // Pooled connection
  directUrl = env("DIRECT_URL")      // Direct connection for migrations
}
```

### Core Models

#### **User** (Authentication & Profile)

```prisma
model User {
  id            String    @id @default(cuid())
  name          String?
  email         String?   @unique
  emailVerified DateTime?
  image         String?   // Cloudinary URL for profile pictures
  firstName     String?
  lastName      String?
  password      String?   // bcrypt hashed (optional for OAuth users)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  // Relations
  accounts           Account[]
  sessions           Session[]
  floorPlanHistory   FloorPlanHistory[]

  @@map("users")
}
```

**Key Features**:

- `cuid()`: Collision-resistant unique identifier
- `email`: Unique index for fast lookups
- `password`: NULL for OAuth-only users
- `image`: Cloudinary URL uploaded during Google OAuth

#### **Account** (OAuth Provider Connections)

```prisma
model Account {
  id                String  @id @default(cuid())
  userId            String
  type              String  // "oauth", "email", etc.
  provider          String  // "google", "credentials"
  providerAccountId String  // Google user ID
  refresh_token     String? // OAuth refresh token
  access_token      String? // OAuth access token
  expires_at        Int?    // Token expiration timestamp
  token_type        String? // "Bearer"
  scope             String? // OAuth scopes
  id_token          String? // OpenID Connect ID token
  session_state     String?

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([provider, providerAccountId])
  @@map("accounts")
}
```

**Purpose**: Links users to external OAuth providers (Google)
**Cascade Delete**: Deleting user removes all linked accounts

#### **Session** (Active User Sessions)

```prisma
model Session {
  id           String   @id @default(cuid())
  sessionToken String   @unique
  userId       String
  expires      DateTime
  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("sessions")
}
```

**Usage**: NextAuth.js database session strategy
**Cleanup**: Expired sessions removed automatically by NextAuth

#### **VerificationToken** (Email Verification)

```prisma
model VerificationToken {
  id         String   @id @default(cuid())
  identifier String   // Email address
  token      String   @unique
  expires    DateTime

  @@unique([identifier, token])
  @@map("verificationtokens")
}
```

**Purpose**: Email verification and password reset flows

#### **FloorPlanHistory** (User's Saved Designs)

```prisma
model FloorPlanHistory {
  id           String   @id @default(cuid())
  userId       String
  title        String?  // Optional custom title
  width        Float    // Dimensions in meters
  length       Float
  bedrooms     Int
  bathrooms    Int
  kitchens     Int
  livingRooms  Int
  totalArea    Float    // Calculated area (width * length)
  generatedAt  String   // ISO 8601 timestamp
  message      String?  // AI generation message
  imageUrl     String?  // Cloudinary image URL
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("floorplanhistory")
  @@index([userId])
  @@index([createdAt])
}
```

**Indexes**:

- `userId`: Fast user-specific queries
- `createdAt`: Efficient sorting for history display

**Example Record**:

```json
{
	"id": "cm5bqr8kt0001vxyg3h8j9k2l",
	"userId": "cm5bp9xk10000vxygabcd1234",
	"title": "My Dream Home",
	"width": 10.0,
	"length": 12.0,
	"bedrooms": 3,
	"bathrooms": 2,
	"kitchens": 1,
	"livingRooms": 1,
	"totalArea": 120.0,
	"generatedAt": "2025-12-26T10:30:00.000Z",
	"message": "Floor plan generated successfully",
	"imageUrl": "https://res.cloudinary.com/dmv2boxqt/image/upload/v1735214400/floor-plans/xyz.png",
	"createdAt": "2025-12-26T10:30:00.000Z",
	"updatedAt": "2025-12-26T10:30:00.000Z"
}
```

#### **Plan** (Anonymous/Guest Designs)

```prisma
model Plan {
  id           String   @id @default(cuid())
  userId       String?  // NULL for anonymous users
  width        Float
  length       Float
  bedrooms     Int
  bathrooms    Int
  kitchens     Int
  livingRooms  Int
  totalArea    Float
  generatedAt  String
  message      String?
  imageUrl     String?
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  @@map("plans")
}
```

**Purpose**: Stores floor plans from non-authenticated users
**Future**: Could be migrated to user's FloorPlanHistory upon login

### Database Operations

**Common Queries**:

```typescript
// Get user with all saved plans
const userWithPlans = await prisma.user.findUnique({
	where: { id: userId },
	include: {
		floorPlanHistory: {
			orderBy: { createdAt: "desc" },
		},
	},
});

// Save new floor plan
const plan = await prisma.floorPlanHistory.create({
	data: {
		userId: session.user.id,
		width: 10,
		length: 12,
		bedrooms: 3,
		bathrooms: 2,
		kitchens: 1,
		livingRooms: 1,
		totalArea: 120,
		generatedAt: new Date().toISOString(),
		message: "Floor plan generated",
		imageUrl: cloudinaryUrl,
	},
});

// Delete user's plan
const deleted = await prisma.floorPlanHistory.delete({
	where: {
		id: planId,
		userId: session.user.id, // Security: Ensure ownership
	},
});
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the `frontend/` directory:

```env
# Database Connection (Supabase PostgreSQL)
# Pooled connection for application queries (uses PgBouncer on port 6543)
DATABASE_URL="postgresql://postgres.[project]:[password]@aws-1-ap-southeast-1.pooler.supabase.com:6543/postgres?pgbouncer=true"

# Direct connection for migrations (port 5432)
DIRECT_URL="postgresql://postgres.[project]:[password]@aws-1-ap-southeast-1.pooler.supabase.com:5432/postgres"

# Authentication Secrets
# Generate with: openssl rand -base64 32
NEXTAUTH_SECRET="your-super-secret-key-here-minimum-32-characters"
NEXTAUTH_URL="http://localhost:3000"  # Production: https://yourdomain.com

# JWT Secret (for custom API authentication if needed)
JWT_SECRET="your-jwt-secret-for-api-calls"

# Google OAuth (Get from: https://console.cloud.google.com/apis/credentials)
GOOGLE_CLIENT_ID="123456789-abcdefghijklmnopqrstuvwxyz.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="GOCSPX-abcdefghijklmnopqrstuvwxy"

# Cloudinary Configuration (Get from: https://cloudinary.com/console)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your-cloud-name"  # Public
CLOUDINARY_API_KEY="123456789012345"  # Private
CLOUDINARY_API_SECRET="abcdefghijklmnop-qrstuvwxyz"  # Private

# Backend API Configuration
FASTAPI_URL="http://localhost:8000"  # Production: https://api.yourdomain.com
```

### Configuration Details

#### Database (Supabase PostgreSQL)

**Setup Steps**:

1. Create Supabase project at https://supabase.com
2. Navigate to Project Settings > Database
3. Copy **Connection Pooling** string to `DATABASE_URL`
4. Copy **Direct Connection** string to `DIRECT_URL`

**Important**:

- Use **pooled connection** (port 6543) for application
- Use **direct connection** (port 5432) for migrations
- Enable SSL mode in production
- Password must be URL-encoded (% → %25, @ → %40, etc.)

#### NextAuth Configuration

**NEXTAUTH_SECRET**:

```bash
# Generate secure random string
openssl rand -base64 32
```

**NEXTAUTH_URL**:

- Development: `http://localhost:3000`
- Production: `https://yourdomain.com`
- **Must match** Google OAuth redirect URI

#### Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials:
    - Application type: Web application
    - Authorized redirect URIs:
        - `http://localhost:3000/api/auth/callback/google` (dev)
        - `https://yourdomain.com/api/auth/callback/google` (prod)
5. Copy Client ID and Secret to `.env`

#### Cloudinary Setup

1. Sign up at https://cloudinary.com
2. Get credentials from Dashboard:
    - **Cloud Name**: Visible in dashboard (used in frontend)
    - **API Key**: Settings > Security
    - **API Secret**: Settings > Security (keep private!)
3. Create upload presets:
    - `profile-images`: For user avatars
    - `floor-plans`: For generated floor plans

**Folder Structure**:

```
your-cloud/
├── profile-images/  (Google OAuth uploads)
└── floor-plans/     (Generated floor plan images)
```

#### Backend API

**Development**:

```env
FASTAPI_URL="http://localhost:8000"
```

**Production**:

```env
FASTAPI_URL="https://api.yourdomain.com"
```

Ensure backend is running and accessible before starting frontend.

### Next.js Configuration

**File**: `next.config.js`

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
	experimental: {
		optimizePackageImports: ["lucide-react"], // Reduce bundle size
	},
	images: {
		// Allowed image domains for next/image
		domains: [
			"localhost",
			"res.cloudinary.com", // Cloudinary images
			"lh3.googleusercontent.com", // Google profile pictures
			"png.pngtree.com", // Fallback images
		],
		dangerouslyAllowSVG: true, // Allow SVG images
	},
};

export default nextConfig;
```

### Tailwind Configuration

**File**: `tailwind.config.js`

```javascript
export default {
	darkMode: ["class"],
	content: [
		"./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/components/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		container: {
			center: true,
			padding: "2rem",
			screens: { "2xl": "1400px" },
		},
		extend: {
			colors: {
				border: "hsl(var(--border))",
				input: "hsl(var(--input))",
				ring: "hsl(var(--ring))",
				background: "hsl(var(--background))",
				foreground: "hsl(var(--foreground))",
				// ... custom color palette
			},
			keyframes: {
				"gradient-y": {
					/* Animated gradients */
				},
				"gradient-x": {
					/* Animated gradients */
				},
				float: {
					/* Floating animations */
				},
			},
			animation: {
				"gradient-y": "gradient-y 15s ease infinite",
				"gradient-x": "gradient-x 15s ease infinite",
				float: "float 3s ease-in-out infinite",
			},
		},
	},
	plugins: [require("tailwindcss-animate")],
};
```

### TypeScript Configuration

**File**: `tsconfig.json`

```json
{
	"compilerOptions": {
		"target": "ES2017",
		"lib": ["dom", "dom.iterable", "esnext"],
		"allowJs": true,
		"skipLibCheck": true,
		"strict": true,
		"noEmit": true,
		"esModuleInterop": true,
		"module": "esnext",
		"moduleResolution": "bundler",
		"resolveJsonModule": true,
		"isolatedModules": true,
		"jsx": "preserve",
		"incremental": true,
		"plugins": [{ "name": "next" }],
		"paths": {
			"@/*": ["./src/*"] // Path alias for imports
		}
	},
	"include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
	"exclude": ["node_modules"]
}
```

### Prisma Configuration

**File**: `prisma.config.ts`

```typescript
import { PrismaClient } from "@prisma/client";

// Prevent multiple Prisma instances in development
const globalForPrisma = globalThis as unknown as {
	prisma: PrismaClient | undefined;
};

export const prisma =
	globalForPrisma.prisma ??
	new PrismaClient({
		log: ["query", "error", "warn"], // Enable query logging
	});

if (process.env.NODE_ENV !== "production") {
	globalForPrisma.prisma = prisma;
}
```

### Design System (CSS Variables)

**File**: `src/app/globals.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
	:root {
		--background: 0 0% 100%;
		--foreground: 222.2 84% 4.9%;
		--card: 0 0% 100%;
		--card-foreground: 222.2 84% 4.9%;
		--popover: 0 0% 100%;
		--popover-foreground: 222.2 84% 4.9%;
		--primary: 271 91% 65%; /* Purple */
		--primary-foreground: 210 40% 98%;
		--secondary: 189 94% 43%; /* Cyan */
		--secondary-foreground: 222.2 47.4% 11.2%;
		--muted: 210 40% 96.1%;
		--muted-foreground: 215.4 16.3% 46.9%;
		--accent: 210 40% 96.1%;
		--accent-foreground: 222.2 47.4% 11.2%;
		--destructive: 0 84.2% 60.2%;
		--destructive-foreground: 210 40% 98%;
		--border: 214.3 31.8% 91.4%;
		--input: 214.3 31.8% 91.4%;
		--ring: 271 91% 65%;
		--radius: 0.75rem;
	}

	.dark {
		--background: 222.2 84% 4.9%;
		--foreground: 210 40% 98%;
		--card: 222.2 84% 4.9%;
		--card-foreground: 210 40% 98%;
		--popover: 222.2 84% 4.9%;
		--popover-foreground: 210 40% 98%;
		--primary: 271 91% 65%;
		--primary-foreground: 222.2 47.4% 11.2%;
		--secondary: 189 94% 43%;
		--secondary-foreground: 210 40% 98%;
		--muted: 217.2 32.6% 17.5%;
		--muted-foreground: 215 20.2% 65.1%;
		--accent: 217.2 32.6% 17.5%;
		--accent-foreground: 210 40% 98%;
		--destructive: 0 62.8% 30.6%;
		--destructive-foreground: 210 40% 98%;
		--border: 217.2 32.6% 17.5%;
		--input: 217.2 32.6% 17.5%;
		--ring: 271 91% 65%;
	}
}
```

## 🎨 UI/UX Features

### Design System

**Color Palette**:

- **Primary**: Purple (`#8B5CF6` - hsl(271, 91%, 65%))
- **Secondary**: Cyan (`#06B6D4` - hsl(189, 94%, 43%))
- **Gradients**: Linear purple-to-cyan for CTAs and highlights
- **Semantic Colors**: Success (green), Error (red), Warning (yellow), Info (blue)

**Typography**:

- **Font Family**: Poppins (loaded via `next/font/google`)
- **Weights**: 400 (regular), 700 (bold)
- **Variable Font**: Optimized for performance
- **Display**: Swap strategy for faster initial render

**Component Library**:

- **Base**: Radix UI primitives (@radix-ui/react-\*)
    - Checkbox, Label, Select, Slider, Tabs
    - Fully accessible (ARIA compliant)
    - Keyboard navigation support
- **Custom Components**: Built on Radix with Tailwind styling
    - Button (multiple variants: default, outline, ghost)
    - Card (header, content, footer sections)
    - Input (with validation states)
    - Form components with error handling

**Icons**:

- **Library**: Lucide React 0.503.0
- **Style**: Consistent stroke-based design
- **Size**: Configurable (default: h-4 w-4, h-5 w-5, h-6 w-6)
- **Usage**: `<Home className="h-5 w-5" />`

### Responsive Design

**Breakpoints** (Tailwind defaults):

```css
sm:  640px   /* Tablets portrait */
md:  768px   /* Tablets landscape */
lg:  1024px  /* Desktop */
xl:  1280px  /* Large desktop */
2xl: 1536px  /* Extra large */
```

**Mobile-First Strategy**:

- Base styles target mobile (320px+)
- Progressive enhancement with breakpoints
- Collapsible sidebars (<768px)
- Touch-optimized UI elements
- Minimum 44px tap targets

**Layout Adaptations**:

```typescript
// Sidebar visibility
{
	isMobile && !sidebarOpen && (
		<Button onClick={() => setSidebarOpen(true)}>Open Sidebar</Button>
	);
}

// Responsive grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
	{/* Auto-adjusts columns */}
</div>;

// Conditional rendering
{
	isDesktop ? <DesktopLayout /> : <MobileLayout />;
}
```

### Animation System

**Framer Motion Implementation**:

```typescript
import { motion, AnimatePresence } from "framer-motion";

// Fade in from bottom
const fadeInUp = {
	hidden: { opacity: 0, y: 60 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
	},
};

// Staggered children
const staggerContainer = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: {
			staggerChildren: 0.15,
			delayChildren: 0.2,
		},
	},
};

// Usage
<motion.div initial="hidden" animate="visible" variants={fadeInUp}>
	Content
</motion.div>;
```

**Animation Types**:

- **Page Transitions**: Fade + slide effects
- **Entrance Animations**: Staggered reveals (0.15s delay between items)
- **Loading States**: Skeleton screens with pulse animation
- **Hover Effects**: Scale, color shift, shadow changes
- **Micro-interactions**: Button clicks, input focus, toast notifications

**Performance Optimizations**:

- `will-change` CSS property for animated elements
- GPU-accelerated transforms (translate, scale)
- `AnimatePresence` for exit animations
- Reduced motion support (`prefers-reduced-motion`)

### Accessibility Features

**ARIA Implementation**:

```tsx
<button
  aria-label="Generate floor plan"
  aria-busy={isGenerating}
  aria-disabled={isDisabled}
>
  Generate
</button>

<input
  aria-invalid={hasError}
  aria-describedby="error-message"
  aria-required="true"
/>
```

**Keyboard Navigation**:

- Tab order follows visual layout
- Focus indicators visible (ring utility)
- Escape key closes modals/dropdowns
- Arrow keys for slider/select controls
- Enter/Space for button activation

**Screen Reader Support**:

- Semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`)
- Alt text for all images
- ARIA labels for icon-only buttons
- Live regions for dynamic content (`aria-live="polite"`)
- Skip links for main content

**Focus Management**:

```css
/* Visible focus indicator */
.focus-visible:focus {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Custom focus ring */
focus:ring-2 focus:ring-purple-500 focus:ring-offset-2
```

**Color Contrast**:

- WCAG AA compliant (4.5:1 for text)
- Dark mode optimizations
- High contrast mode support
- Color-blind safe palette

**Touch Targets**:

```css
/* Minimum 44x44px for mobile */
.btn-mobile {
	min-width: 44px;
	min-height: 44px;
	padding: 12px 16px;
}
```

### Dark/Light Theme System

**Implementation**:

```typescript
// ThemeProvider.tsx
<ThemeProvider
	attribute="class" // Uses .dark class
	defaultTheme="dark" // Default theme
	enableSystem={false} // Disable system detection
	storageKey="ai-floorplan-theme" // LocalStorage key
>
	{children}
</ThemeProvider>;

// Usage in components
const { theme, setTheme } = useTheme();

<button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
	{theme === "dark" ? <Moon /> : <Sun />}
</button>;
```

**Theme Persistence**:

- Stored in localStorage
- Applied before React hydration (prevents flash)
- Inline script in `<head>` for immediate application

**CSS Variables**:

- Defined in `globals.css`
- Separate values for `:root` and `.dark`
- Automatically switch on theme change

## 🔐 Authentication & Security

### NextAuth.js v4 Integration

**Providers**:

- **Google OAuth**: Social login with profile picture upload
- **Credentials**: Email/password with bcrypt hashing

**Security Features**:

- **CSRF Protection**: Built-in NextAuth.js security
- **Secure Cookies**: HttpOnly and SameSite protection
- **JWT Tokens**: Stateless authentication with refresh
- **Session Management**: Automatic session cleanup

**Database Integration**:

- **Prisma Adapter**: Seamless database integration
- **User Profiles**: Extended user model with custom fields
- **Social Login**: Automatic profile creation from OAuth

### Route Protection

```typescript
// Protected API routes
const session = await getServerSession(authOptions);
if (!session) {
	return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}
```

### Password Security

- **Hashing**: bcrypt with salt rounds
- **Validation**: Strong password requirements
- **Reset Flow**: Secure password reset via email

## 📊 State Management

### Context Providers

```typescript
// Theme Context - Dark/light mode
const { theme, setTheme } = useTheme();

// Sidebar Context - Design tool state
const { historySidebarOpen, designSidebarOpen } = useSidebar();

// Auth Context - NextAuth session
const { data: session, status } = useSession();
```

### Local State Management

- **Component State**: React useState for UI interactions
- **Form State**: Controlled inputs with validation
- **API State**: Loading, error, and success states
- **UI State**: Modal, dropdown, and overlay states

### Server State

- **Database Queries**: Prisma ORM for type-safe queries
- **API Responses**: SWR/React Query for caching
- **Real-time Updates**: WebSocket connections for live features

## 🔌 API Routes

### Authentication (`/api/auth/[...nextauth]`)

**Handler**: NextAuth.js catch-all route
**File**: `src/app/api/auth/[...nextauth]/route.ts`

```typescript
import NextAuth, { NextAuthOptions } from "next-auth";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { uploadImageFromUrl } from "@/lib/uploadToCloudinary";

export const authOptions: NextAuthOptions = {
	adapter: PrismaAdapter(prisma),
	debug: true, // Enable for development
	useSecureCookies: false, // Set true in production with HTTPS

	providers: [
		GoogleProvider({
			clientId: process.env.GOOGLE_CLIENT_ID || "",
			clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
			authorization: {
				params: {
					prompt: "consent",
					access_type: "offline",
					response_type: "code",
				},
			},
			async profile(profile) {
				// Upload Google profile picture to Cloudinary
				let cloudinaryImageUrl = "";
				if (profile.picture) {
					cloudinaryImageUrl = await uploadImageFromUrl(
						profile.picture,
						"profile-images"
					);
				}

				return {
					id: profile.sub,
					email: profile.email,
					name: profile.name,
					firstName: profile.given_name,
					lastName: profile.family_name,
					image: cloudinaryImageUrl || profile.picture,
				};
			},
		}),

		CredentialsProvider({
			name: "Credentials",
			credentials: {
				email: { label: "Email", type: "email" },
				password: { label: "Password", type: "password" },
			},
			async authorize(credentials) {
				const user = await prisma.user.findUnique({
					where: { email: credentials?.email },
				});

				if (!user || !user.password) return null;

				const isValid = await bcrypt.compare(
					credentials?.password || "",
					user.password
				);

				return isValid ? user : null;
			},
		}),
	],

	callbacks: {
		async jwt({ token, user }) {
			if (user) {
				token.firstName = user.firstName || "";
				token.lastName = user.lastName || "";
				token.image = user.image || null;
			}
			return token;
		},

		async session({ session, token }) {
			if (token && session.user) {
				session.user.id = token.sub!;
				session.user.firstName = token.firstName as string;
				session.user.lastName = token.lastName as string;
				session.user.image = token.image as string;
			}
			return session;
		},
	},

	secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
```

**Endpoints**:

- `GET/POST /api/auth/signin` - Sign in page
- `GET/POST /api/auth/callback/:provider` - OAuth callbacks
- `GET /api/auth/signout` - Sign out
- `GET /api/auth/session` - Get current session
- `GET /api/auth/csrf` - CSRF token
- `GET /api/auth/providers` - List providers

### Floor Plan Generation (`/api/generate`)

**Method**: POST
**File**: `src/app/api/generate/route.ts`
**Authentication**: Not required (works for guests)

**Request Body**:

```typescript
interface PlanInput {
	width: number; // meters
	length: number; // meters
	bedrooms: number;
	bathrooms: number;
	kitchens: number;
	livingRooms: number;
}
```

**Implementation**:

```typescript
export async function POST(request: NextRequest) {
	try {
		const body: PlanInput = await request.json();

		console.log("┌──────────────────────────");
		console.log("│ FLOOR PLAN GENERATION REQUEST");
		console.log("├──────────────────────────");
		console.log(`│ Width: ${body.width}m`);
		console.log(`│ Length: ${body.length}m`);
		console.log(`│ Bedrooms: ${body.bedrooms}`);
		console.log(`│ Bathrooms: ${body.bathrooms}`);
		console.log("└──────────────────────────");

		const FASTAPI_URL = process.env.FASTAPI_URL || "http://localhost:8000";

		const response = await fetch(`${FASTAPI_URL}/generate-floor-plan`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(body),
		});

		if (!response.ok) {
			throw new Error(`Backend failed: ${await response.text()}`);
		}

		const result: PlanOutput = await response.json();
		console.log("✓ Floor plan generated successfully");

		return NextResponse.json(result);
	} catch (error) {
		console.error("✗ Generation error:", error);
		return NextResponse.json(
			{ error: `Failed to generate: ${error}` },
			{ status: 500 }
		);
	}
}
```

**Response**:

```typescript
interface PlanOutput {
	width: number;
	length: number;
	bedrooms: number;
	bathrooms: number;
	kitchens: number;
	livingRooms: number;
	totalArea: number; // Calculated
	generatedAt: string; // ISO 8601
	message: string;
	floorPlanLayout?: {
		total_rooms: number;
		rooms: Array<{ id: string; type: string; position: [number, number] }>;
		edges: Array<[string, string]>;
	};
	floorPlanImageUrl?: string; // base64 PNG
	floorPlanImageCloudinaryUrl?: string; // Cloudinary URL
}
```

### Plan Management (`/api/plans`)

**Methods**: GET, POST, DELETE
**File**: `src/app/api/plans/route.ts`
**Authentication**: Required

#### GET - Fetch User's Plans

**Query Parameters**:

- `id` (optional): Get specific plan

**Response**:

```json
{
	"success": true,
	"history": [
		{
			"id": "cm5bqr8kt0001vxyg3h8j9k2l",
			"userId": "cm5bp9xk10000vxygabcd1234",
			"title": "My Design",
			"width": 10,
			"length": 12,
			"bedrooms": 3,
			"bathrooms": 2,
			"kitchens": 1,
			"livingRooms": 1,
			"totalArea": 120,
			"generatedAt": "2025-12-26T10:30:00.000Z",
			"imageUrl": "https://res.cloudinary.com/...",
			"createdAt": "2025-12-26T10:30:00.000Z"
		}
	]
}
```

#### POST - Save New Plan

**Request Body**:

```typescript
{
  width: number;
  length: number;
  bedrooms: number;
  bathrooms: number;
  kitchens: number;
  livingRooms: number;
  totalArea: number;
  generatedAt: string;
  message?: string;
  title?: string;
  imageUrl?: string;
}
```

**Implementation**:

```typescript
export async function POST(request: NextRequest) {
	const session = await getServerSession(authOptions);

	if (!session?.user?.id) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}

	const body = await request.json();

	const plan = await prisma.floorPlanHistory.create({
		data: {
			userId: session.user.id,
			...body,
		},
	});

	return NextResponse.json({ success: true, plan });
}
```

#### DELETE - Remove Plan

**Query Parameter**: `id`

**Implementation**:

```typescript
export async function DELETE(request: NextRequest) {
	const session = await getServerSession(authOptions);
	const { searchParams } = new URL(request.url);
	const id = searchParams.get("id");

	if (!session?.user?.id || !id) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}

	await prisma.floorPlanHistory.delete({
		where: {
			id,
			userId: session.user.id, // Ownership check
		},
	});

	return NextResponse.json({ success: true });
}
```

### Signup (`/api/signup`)

**Method**: POST
**File**: `src/app/api/signup/route.ts`

**Request Body**:

```typescript
{
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}
```

**Implementation** (simplified):

```typescript
export async function POST(request: NextRequest) {
	const { email, password, firstName, lastName } = await request.json();

	const hashedPassword = await bcrypt.hash(password, 10);

	const user = await prisma.user.create({
		data: {
			email,
			password: hashedPassword,
			firstName,
			lastName,
		},
	});

	return NextResponse.json({ success: true, userId: user.id });
}
```

## 🧪 Development & Testing

### Available Scripts

```bash
# Development
npm run dev          # Start dev server with hot reload + Prisma generate
                     # Runs on http://localhost:3000

npm run build        # Production build
                     # Creates optimized .next/ directory

npm run start        # Start production server
                     # Requires npm run build first

npm run lint         # Run ESLint
                     # Checks for code quality issues

# Database
npm run generate     # Generate Prisma client
                     # Run after schema changes

npx prisma db push   # Push schema to database
                     # For development (no migrations)

npx prisma migrate dev  # Create and apply migration
                        # For production-ready changes

npx prisma studio    # Open Prisma Studio
                     # Visual database editor on http://localhost:5555

npx prisma format    # Format schema file
                     # Enforces consistent formatting

# Type Checking
npx tsc --noEmit     # TypeScript type checking
                     # Validates types without emitting files

# Package Management
npm ci               # Clean install (for CI/CD)
                     # Faster than npm install

npm audit            # Check for vulnerabilities
npm audit fix        # Auto-fix vulnerabilities
```

### Development Features

**Hot Module Replacement (HMR)**:

- Automatic page refresh on file changes
- Preserves React state during updates
- Fast Refresh for React components
- Instant CSS updates

**TypeScript Integration**:

- Full type checking with strict mode
- IntelliSense in VS Code
- Type inference from Prisma schema
- Path aliases (`@/*` → `src/*`)

**ESLint Configuration**:

```json
{
	"extends": "next/core-web-vitals",
	"rules": {
		"no-console": "warn",
		"prefer-const": "error",
		"@typescript-eslint/no-unused-vars": "warn"
	}
}
```

**Error Handling**:

- Error boundaries for React components
- Detailed error messages in development
- Production error logging
- Toast notifications for user errors

**Development Tools**:

- React DevTools support
- Next.js DevTools (built-in)
- Prisma Studio for database management
- Browser console logging (disabled in production)

### Testing Strategy

**Unit Testing** (Recommended: Jest + React Testing Library):

```bash
npm install --save-dev jest @testing-library/react @testing-library/jest-dom
```

**Example Test**:

```typescript
// Button.test.tsx
import { render, screen } from "@testing-library/react";
import { Button } from "@/components/ui/button";

test("renders button with text", () => {
	render(<Button>Click me</Button>);
	expect(screen.getByText("Click me")).toBeInTheDocument();
});
```

**Integration Testing** (API Routes):

```typescript
// api.test.ts
import { POST } from '@/app/api/generate/route';

test('generates floor plan', async () => {
  const request = new Request('http://localhost:3000/api/generate', {
    method: 'POST',
    body: JSON.stringify({ width: 10, length: 10, ... })
  });

  const response = await POST(request);
  expect(response.status).toBe(200);
});
```

**E2E Testing** (Recommended: Playwright):

```bash
npm install --save-dev @playwright/test
```

**Example E2E Test**:

```typescript
// e2e/generate.spec.ts
import { test, expect } from "@playwright/test";

test("generate floor plan flow", async ({ page }) => {
	await page.goto("http://localhost:3000/generate");
	await page.fill('[name="width"]', "10");
	await page.fill('[name="length"]', "12");
	await page.click('button:has-text("Generate")');
	await expect(page.locator(".floor-plan-canvas")).toBeVisible();
});
```

**Visual Regression Testing**:

- Screenshot comparison with Percy or Chromatic
- Catches unintended UI changes
- Tests across multiple browsers/viewports

### Debugging

**Server-Side Debugging**:

```json
// .vscode/launch.json
{
	"configurations": [
		{
			"name": "Next.js: debug server-side",
			"type": "node-terminal",
			"request": "launch",
			"command": "npm run dev"
		}
	]
}
```

**Client-Side Debugging**:

- Use browser DevTools
- React DevTools extension
- Console logging with `console.log()`

**Database Debugging**:

```typescript
// Enable query logging
const prisma = new PrismaClient({
	log: ["query", "info", "warn", "error"],
});
```

**Network Debugging**:

- Browser Network tab
- Inspect API requests/responses
- Check CORS headers
- Verify authentication tokens

## 🚀 Deployment

### Build Process

**Development Build**:

```bash
npm run dev
# - Starts dev server on port 3000
# - Enables hot reload
# - Shows detailed error messages
# - Source maps included
```

**Production Build**:

```bash
# 1. Install dependencies
npm ci  # Faster, more reliable than npm install

# 2. Generate Prisma client
npm run generate

# 3. Build application
npm run build
# Creates:
# - .next/ directory (optimized build)
# - Static pages pre-rendered
# - API routes bundled
# - Assets optimized

# 4. Start production server
npm run start
# Serves on http://localhost:3000
```

### Deployment Platforms

#### Vercel (Recommended)

**One-Click Deploy**:

```bash
npm install -g vercel
vercel
```

**Configuration** (`vercel.json`):

```json
{
	"buildCommand": "npm run build",
	"devCommand": "npm run dev",
	"installCommand": "npm ci",
	"framework": "nextjs",
	"env": {
		"DATABASE_URL": "@database-url",
		"DIRECT_URL": "@direct-url",
		"NEXTAUTH_SECRET": "@nextauth-secret",
		"NEXTAUTH_URL": "@nextauth-url",
		"GOOGLE_CLIENT_ID": "@google-client-id",
		"GOOGLE_CLIENT_SECRET": "@google-client-secret",
		"CLOUDINARY_API_KEY": "@cloudinary-api-key",
		"CLOUDINARY_API_SECRET": "@cloudinary-api-secret",
		"FASTAPI_URL": "@fastapi-url"
	}
}
```

**Environment Variables**:

1. Go to Vercel Dashboard > Project > Settings > Environment Variables
2. Add all variables from `.env`
3. Set for Production, Preview, Development environments

**Custom Domain**:

1. Settings > Domains
2. Add domain: `yourdomain.com`
3. Update DNS records (A/CNAME)
4. Update `NEXTAUTH_URL` to `https://yourdomain.com`

#### Netlify

**netlify.toml**:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

#### Docker Deployment

**Dockerfile**:

```dockerfile
# Multi-stage build
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package*.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Generate Prisma Client
RUN npx prisma generate

# Build Next.js
ENV NEXT_TELEMETRY_DISABLED 1
RUN npm run build

# Production image, copy all files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

**docker-compose.yml**:

```yaml
version: "3.8"

services:
    frontend:
        build:
            context: .
            dockerfile: Dockerfile
        ports:
            - "3000:3000"
        environment:
            - DATABASE_URL=${DATABASE_URL}
            - DIRECT_URL=${DIRECT_URL}
            - NEXTAUTH_SECRET=${NEXTAUTH_SECRET}
            - NEXTAUTH_URL=${NEXTAUTH_URL}
            - GOOGLE_CLIENT_ID=${GOOGLE_CLIENT_ID}
            - GOOGLE_CLIENT_SECRET=${GOOGLE_CLIENT_SECRET}
            - CLOUDINARY_API_KEY=${CLOUDINARY_API_KEY}
            - CLOUDINARY_API_SECRET=${CLOUDINARY_API_SECRET}
            - FASTAPI_URL=${FASTAPI_URL}
        depends_on:
            - backend
        restart: unless-stopped

    backend:
        image: your-fastapi-backend:latest
        ports:
            - "8000:8000"
        restart: unless-stopped
```

**Build and Run**:

```bash
# Build image
docker build -t ai-house-plans-frontend .

# Run container
docker run -p 3000:3000 --env-file .env ai-house-plans-frontend

# Using docker-compose
docker-compose up -d
```

### Environment Setup

**Production Checklist**:

1. **Database** ✓
    - [ ] Supabase project created
    - [ ] Connection pooling enabled
    - [ ] DATABASE_URL and DIRECT_URL configured
    - [ ] Prisma migrations applied (`npx prisma migrate deploy`)

2. **Authentication** ✓
    - [ ] NEXTAUTH_SECRET generated (min 32 characters)
    - [ ] NEXTAUTH_URL set to production domain
    - [ ] Google OAuth redirect URIs updated
    - [ ] Secure cookies enabled (`useSecureCookies: true`)

3. **Cloud Storage** ✓
    - [ ] Cloudinary account configured
    - [ ] Upload presets created
    - [ ] API keys secured in environment variables

4. **Backend API** ✓
    - [ ] FastAPI deployed and accessible
    - [ ] FASTAPI_URL points to production endpoint
    - [ ] CORS configured for frontend domain
    - [ ] API rate limiting enabled

5. **Security** ✓
    - [ ] All secrets rotated for production
    - [ ] HTTPS enabled
    - [ ] CORS properly configured
    - [ ] CSP headers set
    - [ ] Rate limiting implemented

6. **Monitoring** ✓
    - [ ] Error tracking (Sentry, LogRocket)
    - [ ] Analytics (Google Analytics, Mixpanel)
    - [ ] Performance monitoring (Vercel Analytics)
    - [ ] Uptime monitoring (UptimeRobot, Pingdom)

### Performance Optimization

**Code Splitting**:

- Automatic route-based splitting
- Dynamic imports for heavy components:
    ```typescript
    const HeavyComponent = dynamic(() => import("./HeavyComponent"), {
    	loading: () => <Skeleton />,
    	ssr: false,
    });
    ```

**Image Optimization**:

```tsx
import Image from "next/image";

<Image
	src={cloudinaryUrl}
	alt="Floor plan"
	width={800}
	height={600}
	priority // For above-fold images
	quality={85} // Balance quality/size
	placeholder="blur"
	blurDataURL={thumbnail}
/>;
```

**Bundle Analysis**:

```bash
# Install analyzer
npm install --save-dev @next/bundle-analyzer

# Update next.config.js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer(nextConfig);

# Run analysis
ANALYZE=true npm run build
```

**Caching Strategies**:

```typescript
// Static Generation (fastest)
export const revalidate = 3600; // Revalidate every hour

// Incremental Static Regeneration
export const dynamic = "force-dynamic";

// API route caching
export const GET = async () => {
	return NextResponse.json(data, {
		headers: {
			"Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
		},
	});
};
```

**CDN Configuration**:

- Static assets served from Vercel Edge Network
- Cloudinary images auto-optimized
- Gzip/Brotli compression enabled
- HTTP/2 support

### Monitoring & Analytics

**Vercel Analytics** (built-in):

```tsx
// app/layout.tsx
import { Analytics } from "@vercel/analytics/react";

export default function RootLayout({ children }) {
	return (
		<html>
			<body>
				{children}
				<Analytics />
			</body>
		</html>
	);
}
```

**Error Tracking** (Sentry):

```bash
npm install @sentry/nextjs

npx @sentry/wizard@latest -i nextjs
```

**Google Analytics**:

```tsx
// lib/gtag.ts
export const GA_TRACKING_ID = "G-XXXXXXXXXX";

export const pageview = (url: string) => {
	window.gtag("config", GA_TRACKING_ID, {
		page_path: url,
	});
};
```

### Post-Deployment

**Health Checks**:

```bash
# Test API endpoints
curl https://yourdomain.com/api/auth/session
curl https://yourdomain.com/api/plans

# Check SSL certificate
openssl s_client -connect yourdomain.com:443

# Lighthouse audit
npx lighthouse https://yourdomain.com --view
```

**Performance Monitoring**:

- Core Web Vitals (LCP, FID, CLS)
- Time to First Byte (TTFB)
- Total Blocking Time (TBT)
- First Contentful Paint (FCP)

**SEO Optimization**:

```tsx
// app/layout.tsx
export const metadata = {
	title: "AI House Plans - Intelligent Floor Plan Generator",
	description: "Create beautiful floor plans with AI assistance",
	keywords: "floor plans, AI, architecture, home design",
	openGraph: {
		title: "AI House Plans",
		description: "Generate floor plans with AI",
		url: "https://yourdomain.com",
		siteName: "AI House Plans",
		images: [{ url: "https://yourdomain.com/og-image.png" }],
	},
};
```

## 🐛 Troubleshooting

### Common Issues

#### Database Connection Errors

**Error**: `PrismaClientInitializationError: Can't reach database server`

**Solutions**:

```bash
# 1. Verify DATABASE_URL format
echo $DATABASE_URL  # Should include pgbouncer=true for pooled

# 2. Test direct connection
npx prisma db push --schema=prisma/schema.prisma

# 3. Check Supabase status
# Visit: https://status.supabase.com

# 4. Verify network connectivity
ping aws-1-ap-southeast-1.pooler.supabase.com

# 5. Check firewall/VPN settings
# Ensure port 6543 (pooled) and 5432 (direct) are open
```

**Error**: `P2002: Unique constraint failed on the fields: (email)`

**Solution**:

```typescript
// User already exists, handle gracefully
try {
	await prisma.user.create({ data: { email } });
} catch (error) {
	if (error.code === "P2002") {
		return { error: "Email already registered" };
	}
	throw error;
}
```

#### Authentication Issues

**Error**: `[next-auth][error][JWT_SESSION_ERROR]`

**Solutions**:

```bash
# 1. Verify NEXTAUTH_SECRET is set
echo $NEXTAUTH_SECRET  # Should be 32+ characters

# 2. Regenerate secret
openssl rand -base64 32

# 3. Clear browser cookies
# Chrome: DevTools > Application > Cookies > Clear

# 4. Check NEXTAUTH_URL matches current domain
echo $NEXTAUTH_URL  # Must match browser URL
```

**Error**: `Google OAuth: redirect_uri_mismatch`

**Solutions**:

1. Go to Google Cloud Console > Credentials
2. Edit OAuth 2.0 Client
3. Add redirect URI: `https://yourdomain.com/api/auth/callback/google`
4. Ensure NEXTAUTH_URL matches domain exactly
5. Wait 5-10 minutes for Google to propagate changes

**Error**: `Session not persisting after login`

**Solutions**:

```typescript
// Check cookie settings in authOptions
cookies: {
  sessionToken: {
    name: `next-auth.session-token`,
    options: {
      httpOnly: true,
      sameSite: 'lax',  // Not 'strict' - prevents cross-site
      path: '/',
      secure: process.env.NODE_ENV === 'production'  // HTTPS only
    }
  }
}
```

#### API Connection Errors

**Error**: `Failed to fetch: CORS error`

**Solutions**:

```python
# Backend (FastAPI) - main.py
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "https://yourdomain.com"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

**Error**: `ECONNREFUSED 127.0.0.1:8000`

**Solutions**:

```bash
# 1. Verify backend is running
curl http://localhost:8000/health

# 2. Check FASTAPI_URL in .env
echo $FASTAPI_URL  # Should be http://localhost:8000

# 3. Start backend
cd backend
uvicorn main:app --reload --port 8000

# 4. Check firewall
# Windows: Allow Python through firewall
# macOS: System Preferences > Security & Privacy > Firewall
```

#### Build Issues

**Error**: `Module not found: Can't resolve '@/...'`

**Solutions**:

```json
// tsconfig.json - Verify paths
{
	"compilerOptions": {
		"paths": {
			"@/*": ["./src/*"]
		}
	}
}
```

**Error**: `Type error: Cannot find module 'next/font/google'`

**Solutions**:

```bash
# 1. Clear .next cache
rm -rf .next

# 2. Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# 3. Rebuild
npm run build
```

**Error**: `Prisma Client is not generated`

**Solutions**:

```bash
# 1. Generate Prisma Client
npx prisma generate

# 2. Verify node_modules/@prisma/client exists
ls node_modules/@prisma/client

# 3. Add to package.json postinstall (optional)
"scripts": {
  "postinstall": "prisma generate"
}
```

#### Styling Issues

**Error**: Tailwind classes not applying

**Solutions**:

```bash
# 1. Verify tailwind.config.js content paths
content: [
  "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
  "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
]

# 2. Clear Tailwind cache
rm -rf .next
npm run dev

# 3. Check globals.css imports
@tailwind base;
@tailwind components;
@tailwind utilities;
```

**Error**: Dark mode not working

**Solutions**:

```typescript
// 1. Check ThemeProvider setup in layout.tsx
<ThemeProvider
  attribute="class"  // Uses .dark class
  defaultTheme="dark"
  storageKey="ai-floorplan-theme"
>

// 2. Verify HTML class toggle
<html className={theme}>  // Should be 'dark' or 'light'

// 3. Clear localStorage
localStorage.removeItem('ai-floorplan-theme');
```

#### Cloudinary Upload Errors

**Error**: `Cloudinary upload failed: Invalid signature`

**Solutions**:

```bash
# 1. Verify credentials
echo $CLOUDINARY_API_KEY
echo $CLOUDINARY_API_SECRET

# 2. Check timestamp (must be within 1 hour)
# Ensure server time is synced

# 3. Regenerate API credentials
# Cloudinary Dashboard > Settings > Security
```

**Error**: `Upload failed: File too large`

**Solutions**:

```typescript
// Increase max file size in Cloudinary
const result = await cloudinary.uploader.upload(file, {
	resource_type: "auto",
	max_file_size: 10485760, // 10MB in bytes
});
```

### Debug Mode

**Enable Verbose Logging**:

```env
# .env.local
NEXT_PUBLIC_DEBUG=true
NEXTAUTH_DEBUG=true
```

```typescript
// Enable Prisma query logging
const prisma = new PrismaClient({
	log: ["query", "info", "warn", "error"],
});

// Enable detailed NextAuth logs
export const authOptions = {
	debug: process.env.NODE_ENV === "development",
	logger: {
		error(code, metadata) {
			console.error(code, metadata);
		},
		warn(code) {
			console.warn(code);
		},
		debug(code, metadata) {
			console.debug(code, metadata);
		},
	},
};
```

**Browser Console**:

- Check for JavaScript errors
- Inspect network requests (Network tab)
- View React component tree (React DevTools)
- Monitor state changes

**Server Logs**:

```bash
# Development - logs appear in terminal
npm run dev

# Production - use PM2 or similar
pm2 logs ai-house-plans

# Docker logs
docker logs -f container_name
```

### Performance Debugging

**Identify Slow Queries**:

```typescript
// Add query timing
const start = Date.now();
const users = await prisma.user.findMany();
console.log(`Query took ${Date.now() - start}ms`);
```

**Analyze Bundle Size**:

```bash
ANALYZE=true npm run build
# Opens bundle analyzer in browser
```

**Check Core Web Vitals**:

```bash
npx lighthouse https://yourdomain.com --view
```

### Getting Help

**Resources**:

- Next.js Docs: https://nextjs.org/docs
- Prisma Docs: https://prisma.io/docs
- NextAuth.js Docs: https://next-auth.js.org
- Tailwind CSS Docs: https://tailwindcss.com/docs
- Supabase Docs: https://supabase.com/docs

**Community**:

- Next.js Discord: https://discord.com/invite/nextjs
- Prisma Slack: https://slack.prisma.io
- Stack Overflow: Tag questions with `nextjs`, `prisma`, `next-auth`

**Issue Reporting**:
When reporting issues, include:

1. Error message (full stack trace)
2. Steps to reproduce
3. Environment info (`node -v`, `npm -v`)
4. Relevant code snippets
5. Browser/OS details

## 🤝 Contributing

### Development Workflow

1. **Fork** the repository

    ```bash
    # Click "Fork" on GitHub
    git clone https://github.com/YOUR_USERNAME/ai-house-plans-website.git
    cd ai-house-plans-website/frontend
    ```

2. **Create** a feature branch

    ```bash
    git checkout -b feature/amazing-feature
    # or
    git checkout -b fix/bug-description
    ```

3. **Make changes** and test

    ```bash
    npm run dev  # Start dev server
    npm run lint  # Check code quality
    npx tsc --noEmit  # Type check
    ```

4. **Commit** changes (use Conventional Commits)

    ```bash
    git add .
    git commit -m "feat: add amazing feature"

    # Commit types:
    # feat: New feature
    # fix: Bug fix
    # docs: Documentation only
    # style: Code style (formatting, no logic change)
    # refactor: Code refactoring
    # perf: Performance improvement
    # test: Adding tests
    # chore: Maintenance tasks
    ```

5. **Push** to branch

    ```bash
    git push origin feature/amazing-feature
    ```

6. **Open** a Pull Request
    - Go to GitHub repository
    - Click "Pull Request"
    - Fill out PR template
    - Request review

### Code Standards

**TypeScript**:

- Strict mode enabled
- No `any` types (use `unknown` if needed)
- Prefer interfaces over types for objects
- Export types alongside implementations

**Example**:

```typescript
// Good
interface UserProfile {
	id: string;
	name: string;
	email: string;
}

export const UserCard = ({ user }: { user: UserProfile }) => {
	return <div>{user.name}</div>;
};

// Avoid
export const UserCard = ({ user }: { user: any }) => {
	return <div>{user.name}</div>;
};
```

**ESLint Rules**:

```json
{
	"extends": "next/core-web-vitals",
	"rules": {
		"no-console": ["warn", { "allow": ["warn", "error"] }],
		"prefer-const": "error",
		"@typescript-eslint/no-unused-vars": [
			"warn",
			{
				"argsIgnorePattern": "^_",
				"varsIgnorePattern": "^_"
			}
		],
		"@typescript-eslint/no-explicit-any": "error"
	}
}
```

**Naming Conventions**:

```typescript
// Components: PascalCase
const UserProfile = () => {};

// Functions/variables: camelCase
const getUserName = () => {};
const userName = "John";

// Constants: UPPER_SNAKE_CASE
const API_URL = "https://api.example.com";
const MAX_RETRIES = 3;

// Files:
// - Components: PascalCase.tsx (UserProfile.tsx)
// - Utilities: camelCase.ts (formatDate.ts)
// - Types: camelCase.d.ts (api.d.ts)
```

**Import Organization**:

```typescript
// 1. React & Next.js
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// 2. External libraries
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

// 3. Internal utilities
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/formatters";

// 4. Types
import type { User, Plan } from "@/types";

// 5. Styles (if any)
import styles from "./Component.module.css";
```

### Component Guidelines

**Functional Components** (preferred):

```typescript
"use client"; // Only if using hooks/browser APIs

import { FC } from "react";

interface Props {
	title: string;
	count?: number;
	onSubmit: (value: string) => void;
}

export const MyComponent: FC<Props> = ({
	title,
	count = 0, // Default value
	onSubmit,
}) => {
	return (
		<div>
			{title}: {count}
		</div>
	);
};
```

**Server Components** (default in App Router):

```typescript
// No "use client" directive
// Can use async/await
export default async function Page() {
	const data = await fetchData();
	return <div>{data}</div>;
}
```

**Component Structure**:

1. Imports
2. Type definitions
3. Component declaration
4. Hooks (in order: useState, useEffect, custom hooks)
5. Event handlers
6. Render logic
7. Export

**Example**:

```typescript
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FormProps {
	onSubmit: (value: string) => void;
	className?: string;
}

export const Form: FC<FormProps> = ({ onSubmit, className }) => {
	// 1. State
	const [value, setValue] = useState("");
	const [isLoading, setIsLoading] = useState(false);

	// 2. Effects
	useEffect(() => {
		// Side effect logic
	}, []);

	// 3. Event handlers
	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();
		setIsLoading(true);
		await onSubmit(value);
		setIsLoading(false);
	};

	// 4. Render
	return (
		<form onSubmit={handleSubmit} className={cn("space-y-4", className)}>
			<input value={value} onChange={(e) => setValue(e.target.value)} />
			<Button type="submit" disabled={isLoading}>
				{isLoading ? "Submitting..." : "Submit"}
			</Button>
		</form>
	);
};
```

**Styling**:

- Use Tailwind CSS utilities (preferred)
- Group related utilities: layout → spacing → typography → colors
- Use `cn()` helper for conditional classes
- Extract common patterns to components

```typescript
// Good
<div
	className={cn(
		"flex items-center gap-4", // Layout
		"px-4 py-2", // Spacing
		"text-lg font-semibold", // Typography
		"bg-primary text-white", // Colors
		isActive && "ring-2 ring-blue-500" // Conditional
	)}>
	Content
</div>
```

**Accessibility**:

- Always include `alt` text for images
- Use semantic HTML (`<button>` not `<div onClick>`)
- Add ARIA labels for icon-only buttons
- Ensure keyboard navigation works
- Test with screen reader

```typescript
// Good
<button
  onClick={handleClick}
  aria-label="Close dialog"
  className="p-2"
>
  <X className="h-4 w-4" />
</button>

// Avoid
<div onClick={handleClick}>
  <X />
</div>
```

**Performance**:

- Memoize expensive calculations with `useMemo`
- Memoize callbacks with `useCallback`
- Use `React.memo` for pure components
- Lazy load heavy components with `dynamic()`

```typescript
import { useMemo, useCallback } from "react";
import dynamic from "next/dynamic";

// Lazy load
const HeavyChart = dynamic(() => import("./HeavyChart"), {
	ssr: false,
	loading: () => <Skeleton />,
});

export const Component = ({ data, onUpdate }) => {
	// Memoize expensive calculation
	const processedData = useMemo(() => {
		return data.map((item) => expensiveOperation(item));
	}, [data]);

	// Memoize callback
	const handleUpdate = useCallback(
		(id: string) => {
			onUpdate(id);
		},
		[onUpdate]
	);

	return <div>{/* ... */}</div>;
};
```

### Testing Requirements

**Unit Tests** (required for utilities):

```typescript
// lib/utils.test.ts
import { cn, formatDate } from "./utils";

describe("cn utility", () => {
	it("merges class names", () => {
		expect(cn("foo", "bar")).toBe("foo bar");
	});

	it("handles conditional classes", () => {
		expect(cn("foo", false && "bar")).toBe("foo");
	});
});
```

**Component Tests** (recommended):

```typescript
// components/Button.test.tsx
import { render, screen, fireEvent } from "@testing-library/react";
import { Button } from "./Button";

describe("Button", () => {
	it("renders with text", () => {
		render(<Button>Click me</Button>);
		expect(screen.getByText("Click me")).toBeInTheDocument();
	});

	it("calls onClick when clicked", () => {
		const handleClick = jest.fn();
		render(<Button onClick={handleClick}>Click</Button>);
		fireEvent.click(screen.getByText("Click"));
		expect(handleClick).toHaveBeenCalledTimes(1);
	});
});
```

### Documentation

**Code Comments**:

- Use JSDoc for exported functions
- Explain "why", not "what"
- Document complex algorithms
- Link to relevant issues/PRs

```typescript
/**
 * Calculates room limits based on total floor area
 *
 * @param area - Total area in square meters
 * @returns Object with min/max limits for each room type
 *
 * @example
 * const limits = getRoomLimits(120); // { bedrooms: { min: 1, max: 2 }, ... }
 */
export function getRoomLimits(area: number): RoomLimits {
	// Implementation
}
```

**README Updates**:

- Update README.md for new features
- Add examples for new APIs
- Document breaking changes
- Update environment variables section

### Pull Request Guidelines

**PR Template**:

```markdown
## Description

Brief description of changes

## Type of Change

- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing

- [ ] Unit tests pass
- [ ] Manual testing completed
- [ ] No TypeScript errors
- [ ] ESLint passes

## Screenshots (if applicable)

Add screenshots for UI changes

## Checklist

- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No new warnings
```

**Review Process**:

1. Automated checks must pass (ESLint, TypeScript, tests)
2. At least one approval required
3. No merge conflicts
4. Branch up to date with main

### Release Process

**Versioning** (Semantic Versioning):

```
MAJOR.MINOR.PATCH
1.2.3

MAJOR: Breaking changes
MINOR: New features (backward compatible)
PATCH: Bug fixes
```

**Changelog**:

```markdown
## [1.2.0] - 2025-12-26

### Added

- New floor plan export feature
- Marla preset buttons

### Changed

- Improved mobile responsiveness
- Updated room constraint logic

### Fixed

- Authentication redirect loop
- Cloudinary upload timeout

### Deprecated

- Old image upload API (will be removed in 2.0)
```

## 📄 License

MIT License - See [LICENSE](../LICENSE) file for details.

Copyright (c) 2025 AI House Plans Team

---

## 🎯 Project Summary

**AI House Plans Frontend** is a production-ready, enterprise-grade Next.js application that combines cutting-edge web technologies with AI-powered floor plan generation. Built with developer experience and user satisfaction in mind, it showcases modern web development practices including:

### Key Achievements

✅ **Type Safety**: Full TypeScript coverage with strict mode  
✅ **Performance**: Optimized bundle size and load times  
✅ **Accessibility**: WCAG AA compliant  
✅ **Responsive**: Mobile-first design  
✅ **Secure**: Industry-standard authentication and authorization  
✅ **Scalable**: Serverless-ready architecture  
✅ **Maintainable**: Clean code with comprehensive documentation

### Tech Stack Highlights

- **Frontend**: Next.js 15 + React 19 + TypeScript 5.4
- **Styling**: Tailwind CSS 3 + Framer Motion
- **Database**: PostgreSQL (Supabase) + Prisma ORM
- **Authentication**: NextAuth.js v4 + Google OAuth
- **Cloud**: Cloudinary (images) + Vercel (hosting)
- **AI Integration**: Gradio Client + FastAPI backend

### Production Features

🚀 Server-side rendering with App Router  
🎨 Beautiful, animated UI with dark mode  
🔐 Secure authentication with session management  
📊 Real-time floor plan generation  
💾 Persistent design history  
📱 Fully responsive across all devices  
⚡ Optimized performance (Lighthouse score: 90+)  
🛡️ Type-safe API integration

**Built with ❤️ using modern web technologies**

For questions, issues, or contributions, please visit the [GitHub repository](https://github.com/yourusername/ai-house-plans-website).

---

**Happy Coding! 🎉**
