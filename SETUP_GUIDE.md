# Setup Guide - Mindanao Restaurant Discovery Platform

Complete step-by-step guide to get the project running.

## Prerequisites

- **Python 3.8+** (for data scraper)
- **Node.js 16+** and npm (for frontend)
- **Git** (optional, for version control)

## Part 1: Data Scraper Setup

### Step 1: Navigate to Scraper Directory

```bash
cd data-scraper
```

### Step 2: Create Python Virtual Environment

**On macOS/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

**On Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

### Step 3: Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 4: Configure Environment (Optional)

```bash
cp config/.env.example config/.env
```

Edit `config/.env` if you want to:
- Add Google Places API key (optional)
- Adjust rate limiting
- Change output settings

### Step 5: Run the Scraper

```bash
python src/main.py
```

This will:
- Query OpenStreetMap for restaurants in Iligan City
- Optionally query Google Places (if API key provided)
- Save results to `output/restaurants.csv`
- Display progress and statistics

**Expected Output:**
```
============================================================
Starting Restaurant Data Scraper
============================================================

Processing location: Iligan City
------------------------------------------------------------
Found 15 restaurants in Iligan City
Found 8 cafes in Iligan City
...
Total restaurants collected: 45
Removed 5 duplicate entries
Data saved to: output/restaurants.csv
============================================================
Scraping completed!
============================================================
```

### Step 6: Verify Output

```bash
cat output/restaurants.csv
```

You should see a CSV file with restaurant data.

## Part 2: Frontend Setup

### Step 1: Navigate to Frontend Directory

```bash
cd ../restaurant-web
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- React and React DOM
- Vite (build tool)
- React Router (routing)
- React Leaflet (maps)
- Tailwind CSS (styling)
- PapaParse (CSV parsing)

### Step 3: Copy Restaurant Data

**Option A: Use Sample Data (Quick Start)**

The sample data is already in `public/data/restaurants.csv`

**Option B: Use Scraped Data**

```bash
cp ../data-scraper/output/restaurants.csv public/data/restaurants.csv
```

### Step 4: Start Development Server

```bash
npm run dev
```

The app will open automatically at `http://localhost:5173`

**Expected Output:**
```
  VITE v5.0.8  ready in 523 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

### Step 5: Explore the App

Open your browser and navigate to `http://localhost:5173`

You should see:
- Header with app title
- Search bar
- Filters (location, cuisine, rating)
- Restaurant cards in list view
- Toggle to switch to map view
- Click any restaurant to see details

## Part 3: Production Build

### Build the Frontend

```bash
cd restaurant-web
npm run build
```

This creates an optimized production build in `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

### Deploy

Upload the `dist/` folder to any static hosting service:

- **Vercel**: `npm i -g vercel && vercel`
- **Netlify**: Drag `dist/` folder to netlify.com/drop
- **GitHub Pages**: Push to `gh-pages` branch
- **AWS S3**: Upload to S3 bucket with static hosting enabled

## Troubleshooting

### Scraper Issues

**Problem: "No module named 'requests'"**
```bash
pip install -r requirements.txt
```

**Problem: "No restaurants found"**
- Check your internet connection
- OpenStreetMap might be temporarily unavailable
- Try adding a Google Places API key

**Problem: Rate limiting errors**
- Increase `RATE_LIMIT_DELAY` in `config/.env`
- Wait a few minutes and try again

### Frontend Issues

**Problem: "Cannot find module"**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Problem: "Failed to load restaurant data"**
- Ensure `public/data/restaurants.csv` exists
- Check CSV format is correct
- Check browser console for errors

**Problem: Map not displaying**
- Check internet connection (map tiles load from internet)
- Check browser console for errors
- Ensure Leaflet CSS is loaded

**Problem: Blank page**
- Check browser console for errors
- Ensure you're using Node.js 16+
- Try clearing browser cache

## Adding More Locations

### Edit Scraper Configuration

Edit `data-scraper/src/config.py`:

```python
LOCATIONS = [
    {
        'name': 'Iligan City',
        'region': 'Mindanao',
        'lat': 8.2280,
        'lng': 124.2452,
        'radius': 10000,
    },
    {
        'name': 'Cagayan de Oro',
        'region': 'Mindanao',
        'lat': 8.4542,
        'lng': 124.6319,
        'radius': 15000,
    },
    # Add more locations here
]
```

### Re-run Scraper

```bash
cd data-scraper
python src/main.py
```

### Update Frontend Data

```bash
cp output/restaurants.csv ../restaurant-web/public/data/restaurants.csv
```

## Using Google Places API (Optional)

### Get API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable "Places API"
4. Create credentials (API Key)
5. Restrict key to Places API

### Add to Configuration

Edit `data-scraper/config/.env`:

```
GOOGLE_PLACES_API_KEY=your_api_key_here
```

### Run Scraper

The scraper will now use both OpenStreetMap and Google Places.

## Next Steps

- Customize the UI colors in `restaurant-web/tailwind.config.js`
- Add more locations to scrape
- Set up automated scraping (cron job)
- Deploy to production
- Add user reviews feature
- Integrate with a backend API

## Support

For issues or questions:
1. Check the README files in each directory
2. Review the code comments
3. Check the logs in `data-scraper/logs/scraper.log`
4. Check browser console for frontend errors

## License

MIT License - Free to use and modify for your projects!
