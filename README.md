# Mindanao Restaurant Discovery Platform

A production-ready restaurant discovery platform focused on Mindanao, Philippines, starting with Iligan City.

## 🏗️ Project Structure

```
├── data-scraper/          # Python-based data collection system
│   ├── src/
│   ├── output/
│   ├── config/
│   └── requirements.txt
│
└── restaurant-web/        # React frontend application
    ├── src/
    ├── public/
    └── package.json
```

## 🚀 Quick Start

### 1. Data Scraper Setup

```bash
cd data-scraper
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cp config/.env.example config/.env
# Edit config/.env with your API keys (optional)
python src/main.py
```

### 2. Frontend Setup

```bash
cd restaurant-web
npm install
npm run dev
```

Visit `http://localhost:5173` to view the application.

## 📊 Data Collection

The scraper uses:
- **OpenStreetMap Overpass API** (primary, no API key needed)
- **Google Places API** (optional, requires API key)

Data is saved to `data-scraper/output/restaurants.csv`

## 🎯 Features

### Data Scraper
- ✅ Multi-source data collection (OSM, Google Places)
- ✅ Rate limiting and error handling
- ✅ Configurable locations and search parameters
- ✅ CSV output with structured data
- ✅ Logging and progress tracking

### Frontend
- ✅ Interactive map view with restaurant markers
- ✅ Restaurant cards with ratings and details
- ✅ Search functionality
- ✅ Filters (location, rating, cuisine)
- ✅ Restaurant detail pages with menu display
- ✅ Responsive design with Tailwind CSS
- ✅ CSV data loading and parsing

## 🔧 Configuration

### Scraper Configuration
Edit `data-scraper/config/.env`:
```
GOOGLE_PLACES_API_KEY=your_key_here
RATE_LIMIT_DELAY=1.0
LOG_LEVEL=INFO
```

### Frontend Configuration
The app automatically loads data from `/data/restaurants.csv`

## 📝 CSV Format

```csv
name,lat,lng,address,rating,cuisine,menu
Restaurant Name,8.2280,124.2452,"123 Main St, Iligan City",4.5,Filipino,"[{\"name\":\"Dish\",\"price\":150}]"
```

## 🛠️ Technology Stack

### Backend (Scraper)
- Python 3.8+
- requests
- python-dotenv
- OpenStreetMap Overpass API

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Leaflet (maps)
- React Router (navigation)
- PapaParse (CSV parsing)

## 📦 Deployment

### Scraper
Run periodically via cron job or scheduled task to update restaurant data.

### Frontend
```bash
cd restaurant-web
npm run build
# Deploy dist/ folder to your hosting service
```

## 🔮 Future Enhancements

- Backend API for real-time data
- User reviews and ratings
- Restaurant owner dashboard
- Mobile app (React Native)
- Advanced search with filters
- Social features and recommendations

## 📄 License

MIT License - feel free to use for your projects!
