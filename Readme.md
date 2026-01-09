# 🗺️ GeoJSON API

A lightweight Express.js API for serving GeoJSON data for geographic projects. Perfect for mapping applications, GIS visualization, and location-based services.

## ✨ Features

- **RESTful API** - Simple and intuitive endpoints
- **GeoJSON Format** - Standard geographic data format compatible with Leaflet, Mapbox, and other mapping libraries
- **CORS Enabled** - Ready for cross-origin requests from frontend applications
- **Lightweight** - Minimal dependencies, fast startup
- **Health Check** - Built-in endpoint for monitoring

## 📋 Table of Contents

- [Installation](#installation)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)
- [Development](#development)
- [Future Improvements](#future-improvements)
- [Contributing](#contributing)

## 🚀 Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Setup

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd geojson-api
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```

The API will be running at `http://localhost:3000`.

## 📖 Usage

### Basic Example

Fetch GeoJSON data for projects:

```javascript
fetch('http://localhost:3000/api/projects/geojson')
  .then(response => response.json())
  .then(data => {
    console.log(data);
    // Use with Leaflet, Mapbox, etc.
  });
```

### Integration with Leaflet

```javascript
import L from 'leaflet';

fetch('http://localhost:3000/api/projects/geojson')
  .then(response => response.json())
  .then(geojson => {
    L.geoJSON(geojson, {
      onEachFeature: (feature, layer) => {
        layer.bindPopup(`
          <strong>${feature.properties.name}</strong><br>
          Status: ${feature.properties.status}<br>
          Year: ${feature.properties.year}
        `);
      }
    }).addTo(map);
  });
```

## 🔌 API Endpoints

### Base URL
```
http://localhost:3000
```

### Endpoints

| Method | Endpoint | Description | Response |
|--------|----------|-------------|----------|
| `GET` | `/` | Root endpoint | Plain text status message |
| `GET` | `/health` | Health check | JSON with status and timestamp |
| `GET` | `/api/projects/geojson` | Get all projects as GeoJSON | GeoJSON FeatureCollection |

### Response Examples

#### GET `/health`
```json
{
  "status": "ok",
  "time": "2026-01-09T10:30:00.000Z"
}
```

#### GET `/api/projects/geojson`
```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [121.034, 14.5995]
      },
      "properties": {
        "id": 1,
        "name": "Road Improvement Project",
        "status": "Ongoing",
        "year": 2025
      }
    }
  ]
}
```

## 📁 Project Structure

```
geojson-api/
├── index.js                    # Main application entry point
├── package.json                # Project dependencies and scripts
├── controllers/
│   └── projects.controller.js  # Business logic for projects
└── routes/
    └── projects.routes.js      # Route definitions
```

## 🛠️ Development

### Adding New Routes

1. Create a controller in `controllers/`:
```javascript
export const yourController = (req, res) => {
  // Your logic here
};
```

2. Create a route in `routes/`:
```javascript
import { yourController } from '../controllers/your.controller.js';
router.get('/endpoint', yourController);
```

3. Mount the route in `index.js`:
```javascript
app.use('/api/your-resource', yourRoutes);
```

### Environment Variables

Create a `.env` file (optional):
```env
PORT=3000
NODE_ENV=development
```

## 🚀 Future Improvements

### High Priority

- [ ] **Database Integration** - Replace hardcoded data with PostgreSQL/PostGIS or MongoDB
- [ ] **Environment Configuration** - Add dotenv for environment variables
- [ ] **Error Handling** - Implement centralized error handling middleware
- [ ] **Logging** - Add Winston or Morgan for request/error logging
- [ ] **Input Validation** - Add express-validator for request validation

### API Enhancements

- [ ] **Filtering & Pagination** - Add query parameters (`?status=Ongoing&limit=10&offset=0`)
- [ ] **CRUD Operations** - Implement POST, PUT, DELETE endpoints
- [ ] **Spatial Queries** - Add radius search, bounding box queries
- [ ] **Authentication** - JWT-based authentication for protected routes
- [ ] **Rate Limiting** - Prevent API abuse with express-rate-limit

### Data & Features

- [ ] **Multiple Geometry Types** - Support Polygons, LineStrings, MultiPoint
- [ ] **File Upload** - Accept GeoJSON/Shapefile uploads
- [ ] **Data Export** - Export to KML, Shapefile, CSV
- [ ] **Real-time Updates** - WebSocket support for live data
- [ ] **Caching** - Redis caching for frequently accessed data

### DevOps & Testing

- [ ] **Unit Tests** - Jest or Mocha test suite
- [ ] **API Documentation** - Swagger/OpenAPI documentation
- [ ] **Docker** - Containerize the application
- [ ] **CI/CD** - GitHub Actions for automated testing and deployment
- [ ] **Monitoring** - Application performance monitoring (APM)

### Code Quality

- [ ] **TypeScript** - Migrate to TypeScript for type safety
- [ ] **ESLint & Prettier** - Code formatting and linting
- [ ] **Git Hooks** - Husky for pre-commit checks
- [ ] **API Versioning** - Version your API (`/api/v1/projects`)

## 📚 Resources

- [GeoJSON Specification](https://geojson.org/)
- [Express.js Documentation](https://expressjs.com/)
- [Leaflet GeoJSON Tutorial](https://leafletjs.com/examples/geojson/)
- [PostGIS for Spatial Data](https://postgis.net/)

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

ISC

## 👥 Authors

Your Name - Initial work

## 🙏 Acknowledgments

- Built with Express.js
- GeoJSON format specification by IETF
- Inspired by the need for simple geographic data APIs

---

**Made with ❤️ for the GIS community**