# Floor Plan Generator Backend

A FastAPI backend service that generates architectural floor plans using AI, creates professional images, and manages cloud storage. Built with modern Python practices and container-ready deployment.

## Features

- **AI-Powered Generation**: Integrates with Gradio AI for intelligent floor plan layout generation
- **Professional Visualization**: Creates architectural-quality floor plan images using matplotlib and shapely
- **Cloud Storage**: Automatic image upload to Cloudinary with fallback handling
- **Robust Error Handling**: Graceful degradation with sample data when AI service is unavailable
- **CORS Support**: Configurable cross-origin resource sharing for web applications
- **Container Ready**: Docker and docker-compose support for easy deployment
- **Environment-Based Configuration**: Secure configuration management with environment variables

## Architecture

```
Frontend Request → FastAPI → Gradio AI → Floor Plan Data
                                      ↓
Visualization Engine → Matplotlib → Image Generation
                                      ↓
Cloudinary Upload → URL Response → Frontend
```

## Quick Start

### Prerequisites

- Python 3.8+
- pip package manager

### Installation

1. **Navigate to backend directory:**

```bash
cd backend
```

2. **Install dependencies:**

```bash
pip install -r requirements.txt
```

3. **Configure environment:**

```bash
# The .env file is already configured with working values
# Edit .env if you need to change any settings
```

4. **Start the server:**

```bash
# Development mode
python main.py

# Or use the startup scripts
./start.sh    # Linux/Mac
start.bat     # Windows
```

The API will be available at `http://localhost:8000`

## Environment Configuration

The backend uses the following environment variables (configured in `.env`):

### Server Configuration

- `HOST`: Server bind address (default: `0.0.0.0`)
- `PORT`: Server port (default: `8000`)
- `DEBUG`: Debug mode flag
- `LOG_LEVEL`: Logging level (default: `INFO`)

### CORS Configuration

- `CORS_ORIGINS_STR`: Comma-separated list of allowed origins
  - Default: `http://localhost:3000,http://localhost:3001,http://127.0.0.1:3000,http://127.0.0.1:3001`

### AI Service Configuration

- `GRADIO_URL`: Gradio AI API endpoint URL
  - Current: `https://unwinning-nematological-latoya.ngrok-free.dev/`

### Cloud Storage Configuration

- `CLOUDINARY_CLOUD_NAME`: Your Cloudinary cloud name
- `CLOUDINARY_API_KEY`: Your Cloudinary API key
- `CLOUDINARY_API_SECRET`: Your Cloudinary API secret

## API Endpoints

### POST `/generate-floor-plan`

Generate a complete floor plan with AI layout, image, and cloud storage.

**Request Body:**

```json
{
	"width": 10.0,
	"length": 8.0,
	"bedrooms": 2,
	"bathrooms": 1,
	"kitchens": 1,
	"livingRooms": 1
}
```

**Response:**

```json
{
  "width": 10.0,
  "length": 8.0,
  "bedrooms": 2,
  "bathrooms": 1,
  "kitchens": 1,
  "livingRooms": 1,
  "totalArea": 80.0,
  "generatedAt": "2025-11-30T12:00:00Z",
  "message": "Complete floor plan generated successfully for 80.00 sq m area",
  "floorPlanLayout": {
    "rooms": [...],
    "total_rooms": 4,
    "room_types": ["Bedroom", "Bathroom", "Kitchen", "LivingRoom"],
    "total_area": 80.0,
    "house_width": 10.0,
    "house_height": 8.0
  },
  "floorPlanImageUrl": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...",
  "floorPlanImageCloudinaryUrl": "https://res.cloudinary.com/.../floorplans/floorplan_20251130_120000.png"
}
```

**Error Response:**

```json
{
	"detail": "Failed to generate floor plan: [error message]"
}
```

### GET `/`

API information and status endpoint.

**Response:**

```json
{
	"message": "Floor Plan Generator API",
	"status": "running",
	"endpoints": {
		"POST /generate-floor-plan": "Generate complete floor plan with image"
	}
}
```

### GET `/health`

Health check endpoint for monitoring and load balancers.

**Response:**

```json
{
	"status": "healthy"
}
```

## Processing Flow

1. **Input Validation**: Pydantic models validate request data
2. **AI Generation**: Calls Gradio AI service with room specifications
3. **Fallback Handling**: Uses sample floor plan data if AI service fails
4. **Image Generation**: Creates architectural visualization using matplotlib
5. **Cloud Upload**: Uploads image to Cloudinary with unique filename
6. **Response Assembly**: Returns complete data with both local and cloud URLs

## Docker Deployment

### Using Docker Compose

```bash
# Build and start the service
docker-compose up --build

# Run in background
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop the service
docker-compose down
```

### Manual Docker Build

```bash
# Build the image
docker build -t floor-plan-api .

# Run the container
docker run -p 8000:8000 --env-file .env floor-plan-api
```

## Development

### Project Structure

```
backend/
├── main.py                 # FastAPI application entry point
├── routes/
│   └── gradio.py          # Floor plan generation endpoints
├── utils/
│   ├── visualization.py   # Image generation utilities
│   └── cloudinary.py      # Cloud storage utilities
├── requirements.txt       # Python dependencies
├── pyproject.toml         # Python packaging configuration
├── Dockerfile            # Container build configuration
├── docker-compose.yml    # Container orchestration
├── .env                  # Environment configuration
├── start.sh/start.bat    # Development startup scripts
└── README.md            # This documentation
```

### Key Components

- **FastAPI**: Modern async web framework
- **Pydantic**: Data validation and serialization
- **Gradio Client**: AI service integration
- **Matplotlib/Shapely**: Image generation and geometry
- **Cloudinary**: Cloud image storage
- **python-dotenv**: Environment variable management

## Dependencies

Core dependencies defined in `requirements.txt`:

- `fastapi>=0.104.0` - Web framework
- `uvicorn[standard]>=0.24.0` - ASGI server
- `pydantic>=2.0.0` - Data validation
- `matplotlib>=3.6.0` - Image generation
- `shapely>=2.0.0` - Geometric operations
- `pillow>=9.0.0` - Image processing
- `gradio-client>=0.8.0` - AI service client
- `cloudinary>=1.36.0` - Cloud storage
- `python-dotenv>=1.0.0` - Environment management
- `python-multipart>=0.0.6` - File upload support

## Error Handling

The API implements comprehensive error handling:

- **AI Service Failures**: Automatic fallback to sample data
- **Image Generation Errors**: Continues without image (non-blocking)
- **Cloud Upload Failures**: Continues with local base64 image
- **Validation Errors**: Clear error messages for invalid requests
- **Network Issues**: Proper timeout and retry logic

## Monitoring

- Health check endpoint at `/health`
- Structured logging with configurable levels
- Docker health checks for container monitoring
- Request/response logging for debugging

## Security

- Environment-based configuration (no hardcoded secrets)
- CORS protection with configurable origins
- Input validation with Pydantic models
- Secure cloud storage integration
- Non-root container execution

## Contributing

1. Follow the existing code structure
2. Add type hints for all functions
3. Include comprehensive error handling
4. Update documentation for API changes
5. Test with both success and failure scenarios

## License

MIT License - see project root for details.
