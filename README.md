# AI House Plans - Complete Floor Plan Generation System

<div align="center">

![AI House Plans](https://img.shields.io/badge/AI-Powered-FF6B6B?style=for-the-badge&logo=robot)
![Next.js](https://img.shields.io/badge/Next.js-15.5.6-black?style=for-the-badge&logo=next.js)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104.0-009688?style=for-the-badge&logo=fastapi)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb)
![Cloudinary](https://img.shields.io/badge/Cloudinary-Storage-3448C5?style=for-the-badge&logo=cloudinary)

**Generate professional architectural floor plans with AI assistance**

[🚀 Live Demo](#) • [📖 Documentation](#) • [🐛 Report Issues](https://github.com/MobeenBaig/AIHOUSEPLANNEXTJS/issues)

</div>

---

## 🎯 Overview

AI House Plans is a full-stack web application that combines artificial intelligence with modern web technologies to create professional architectural floor plans. Users can input their requirements and instantly receive AI-generated floor layouts with beautiful visualizations.

### ✨ Key Features

- 🤖 **AI-Powered Generation**: Advanced Gradio AI models for intelligent room layout
- 🎨 **Professional Visualization**: High-quality architectural drawings with matplotlib
- ☁️ **Cloud Storage**: Automatic image upload to Cloudinary with CDN delivery
- 🔐 **User Authentication**: Secure login with Google OAuth and email/password
- 💾 **Design History**: Save and manage multiple floor plan designs
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- 🌙 **Dark/Light Themes**: Modern UI with theme switching
- 🔄 **Real-time Preview**: Instant visual feedback as you design

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    AI House Plans System                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────┐  │
│  │   Frontend      │    │   Backend       │    │   External  │  │
│  │   (Next.js)     │◄──►│   (FastAPI)     │◄──►│   Services  │  │
│  │                 │    │                 │    │             │  │
│  │  • React 19     │    │  • Python 3.11  │    │  • Gradio   │  │
│  │  • TypeScript   │    │  • Uvicorn      │    │  • Cloudinary│  │
│  │  • Tailwind CSS │    │  • Pydantic     │    │  • MongoDB   │  │
│  │  • NextAuth.js  │    │  • Matplotlib   │    │             │  │
│  └─────────────────┘    └─────────────────┘    └─────────────┘  │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────┐  │
│  │   Database      │    │   File Storage  │    │   AI Model  │  │
│  │   (MongoDB)     │    │   (Cloudinary)  │    │   (Gradio)  │  │
│  └─────────────────┘    └─────────────────┘    └─────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

### Data Flow

```
User Input → Frontend Validation → Backend API → AI Processing → Image Generation
     ↓              ↓              ↓              ↓              ↓
Form Data    TypeScript       FastAPI        Gradio AI      Matplotlib
Validation   + Zod           + Pydantic      + JSON         + Shapely
     ↓              ↓              ↓              ↓              ↓
UI Update    Real-time       Response       Floor Plan     PNG Image
Feedback     Preview         + Error        Layout Data    + Base64
     ↓              ↓         Handling       + Metadata     + Cloud URL
Save to DB   History         + Logging       + Validation
+ Export     Management
```

## 📁 Project Structure

```
AIHOUSEPLANNEXTJS/
├── backend/                          # FastAPI Backend
│   ├── main.py                      # FastAPI application
│   ├── routes/
│   │   └── gradio.py               # Floor plan generation API
│   ├── utils/
│   │   ├── visualization.py        # Image generation
│   │   └── cloudinary.py           # Cloud storage utilities
│   ├── requirements.txt             # Python dependencies
│   ├── Dockerfile                   # Container configuration
│   ├── docker-compose.yml           # Docker orchestration
│   ├── .env                         # Environment variables
│   ├── start.sh/start.bat           # Development scripts
│   └── README.md                    # Backend documentation
│
├── frontend/                         # Next.js Frontend
│   ├── src/
│   │   ├── app/                    # App Router pages
│   │   │   ├── api/               # API routes
│   │   │   ├── generate/          # Design studio page
│   │   │   ├── login/signup/      # Authentication
│   │   │   └── layout.tsx         # Root layout
│   │   ├── components/            # React components
│   │   │   ├── Generate/          # Design tools
│   │   │   ├── Layout/            # Layout components
│   │   │   └── ui/                # UI primitives
│   │   ├── lib/                   # Utilities
│   │   └── contexts/              # React contexts
│   ├── prisma/                     # Database schema
│   ├── public/                     # Static assets
│   ├── .env                        # Environment variables
│   ├── package.json                # Dependencies
│   └── README.md                   # Frontend documentation
│
├── README.md                        # This file
└── FLOOR_PLAN_SETUP.md             # Legacy setup guide
```

## 🚀 Quick Start

### Prerequisites

- **Node.js 18+** and **npm/yarn**
- **Python 3.8+** and **pip**
- **MongoDB** (local or Atlas)
- **Git** for cloning

### Installation & Setup

#### 1. Clone the Repository

```bash
git clone https://github.com/MobeenBaig/AIHOUSEPLANNEXTJS.git
cd AIHOUSEPLANNEXTJS
```

#### 2. Backend Setup

```bash
# Navigate to backend
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Configure environment (edit .env file)
# The .env file is already configured with working values
```

#### 3. Frontend Setup

```bash
# Navigate to frontend
cd ../frontend

# Install Node.js dependencies
npm install

# Generate Prisma client
npm run generate

# Configure environment (edit .env file)
# The .env file is already configured with working values
```

#### 4. Start the Application

**Terminal 1 - Backend:**

```bash
cd backend
python main.py
# Backend runs on http://localhost:8000
```

**Terminal 2 - Frontend:**

```bash
cd frontend
npm run dev
# Frontend runs on http://localhost:3000
```

#### 5. Access the Application

Open [http://localhost:3000](http://localhost:3000) in your browser!

## 🎨 User Experience Flow

### 1. **Landing Page**

- Modern hero section with gradient animations
- Feature showcase with interactive elements
- Clear call-to-action buttons
- Responsive design for all devices

### 2. **Design Studio**

- **Left Sidebar**: Design history and saved plans
- **Main Canvas**: Real-time floor plan visualization
- **Right Sidebar**: Input controls and settings
- **Responsive**: Collapsible sidebars on mobile

### 3. **Input Controls**

- **Dimensions**: Width and length with unit conversion (m²/ft²)
- **Rooms**: Bedroom, bathroom, kitchen, living room counters
- **Real-time Updates**: Instant visual feedback
- **Validation**: Input constraints and error handling

### 4. **AI Generation Process**

1. User submits requirements
2. Frontend validates and converts units
3. API call to FastAPI backend
4. Backend calls Gradio AI service
5. AI generates floor plan layout (JSON)
6. Backend creates architectural image
7. Image uploaded to Cloudinary
8. Results returned with base64 + cloud URLs

### 5. **Results & Management**

- **Visual Display**: Professional floor plan image
- **Save Options**: Store designs in personal history
- **Export**: Download images in multiple formats
- **Share**: Generate shareable links

## 🔧 Configuration

### Environment Variables

#### Backend (.env)

```env
# Server Configuration
HOST=0.0.0.0
PORT=8000
DEBUG=false
LOG_LEVEL=INFO

# CORS Configuration
CORS_ORIGINS_STR=http://localhost:3000,http://localhost:3001

# Gradio AI Configuration
GRADIO_URL=https://unwinning-nematological-latoya.ngrok-free.dev/

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

#### Frontend (.env)

```env
# Database
DATABASE_URL=mongodb+srv://...

# Authentication
NEXTAUTH_SECRET=your-secret
NEXTAUTH_URL=http://localhost:3000

# OAuth (Optional)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Cloud Storage
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Backend API
FASTAPI_URL=http://localhost:8000
```

## 📚 Documentation

### 📖 Backend Documentation

Located in `backend/README.md` - covers:

- FastAPI application architecture
- API endpoints and data models
- Docker deployment instructions
- Development and testing guides

### 🎨 Frontend Documentation

Located in `frontend/README.md` - covers:

- Next.js application structure
- Component architecture and data flow
- Authentication system details
- UI/UX design system and patterns

### 🔍 Additional Resources

- **API Documentation**: Auto-generated at `/docs` when backend is running
- **Database Schema**: Prisma schema in `frontend/prisma/schema.prisma`
- **Component Library**: UI components in `frontend/src/components/ui/`

## 🛠️ Development

### Available Scripts

**Backend:**

```bash
cd backend
python main.py              # Start development server
docker-compose up --build   # Start with Docker
```

**Frontend:**

```bash
cd frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run generate     # Generate Prisma client
```

### Development Workflow

1. **Backend Changes**: Restart the FastAPI server
2. **Frontend Changes**: Hot reload with Next.js
3. **Database Changes**: Run `npx prisma db push` and `npm run generate`
4. **Environment Changes**: Restart both servers

### Testing

```bash
# Backend health check
curl http://localhost:8000/health

# Frontend build test
cd frontend && npm run build

# Database connection test
cd frontend && npx prisma studio
```

## 🚀 Deployment

### Production Checklist

- [ ] Configure production environment variables
- [ ] Set up MongoDB Atlas database
- [ ] Configure Cloudinary credentials
- [ ] Update NEXTAUTH_URL for production domain
- [ ] Build and deploy frontend to Vercel/Netlify
- [ ] Deploy backend to Railway/Render/AWS
- [ ] Update CORS origins for production URLs
- [ ] Enable HTTPS and security headers

### Recommended Deployment

**Frontend:** Vercel, Netlify, or any static hosting
**Backend:** Railway, Render, or AWS EC2 with Docker
**Database:** MongoDB Atlas
**Storage:** Cloudinary

### Docker Deployment

```bash
# Backend only
cd backend
docker-compose up --build -d

# Full stack (if you set up docker-compose for both)
docker-compose -f docker-compose.full.yml up --build -d
```

## 🐛 Troubleshooting

### Common Issues

**Backend Connection Refused:**

```bash
# Check if backend is running
curl http://localhost:8000/health
# Should return: {"status": "healthy"}
```

**Database Connection Failed:**

```bash
# Test database connection
cd frontend && npx prisma db push
```

**Authentication Issues:**

- Verify NEXTAUTH_SECRET and NEXTAUTH_URL
- Check Google OAuth credentials
- Ensure JWT_SECRET is set

**Image Generation Failed:**

- Check Gradio API URL in backend .env
- Verify Cloudinary credentials
- Check matplotlib installation

### Debug Mode

Enable debug logging:

```bash
# Backend
DEBUG=true python main.py

# Frontend - check browser console
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript and ESLint rules
- Write comprehensive commit messages
- Test both frontend and backend changes
- Update documentation for API changes
- Follow existing code patterns and architecture

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Gradio AI** for providing the floor plan generation models
- **Cloudinary** for reliable image storage and CDN
- **MongoDB** for flexible document database
- **Next.js** and **FastAPI** communities for excellent frameworks

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/MobeenBaig/AIHOUSEPLANNEXTJS/issues)
- **Discussions**: [GitHub Discussions](https://github.com/MobeenBaig/AIHOUSEPLANNEXTJS/discussions)
- **Email**: Contact the maintainers

---

<div align="center">

**Built with ❤️ using Next.js, React, FastAPI, and modern AI technologies**

⭐ Star this repo if you find it helpful!

[⬆️ Back to Top](#ai-house-plans---complete-floor-plan-generation-system)

</div>
