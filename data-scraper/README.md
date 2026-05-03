# Restaurant Data Scraper

Python-based data collection system for restaurant information in Mindanao, Philippines.

## Features

- **Multi-source data collection**: OpenStreetMap (primary) and Google Places API (optional)
- **Rate limiting**: Respects API rate limits
- **Error handling**: Robust error handling and retry logic
- **Logging**: Detailed logging for debugging
- **Configurable**: Easy configuration via environment variables

## Setup

1. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Configure environment:
```bash
cp config/.env.example config/.env
# Edit config/.env with your settings
```

## Usage

Run the scraper:
```bash
python src/main.py
```

Output will be saved to `output/restaurants.csv`

## Data Sources

### OpenStreetMap (Overpass API)
- No API key required
- Free and open data
- Good coverage for major establishments
- May have incomplete data for some restaurants

### Google Places API (Optional)
- Requires API key (free tier available)
- More comprehensive data
- Better ratings and reviews
- Menu data may be available

## Configuration

Edit `config/.env`:

- `GOOGLE_PLACES_API_KEY`: Your Google Places API key (optional)
- `RATE_LIMIT_DELAY`: Delay between requests in seconds (default: 1.0)
- `LOG_LEVEL`: Logging verbosity (DEBUG, INFO, WARNING, ERROR)
- `OUTPUT_DIR`: Output directory for CSV files
- `OUTPUT_FILENAME`: Name of the output CSV file

## Output Format

CSV with the following columns:
- `name`: Restaurant name
- `lat`: Latitude
- `lng`: Longitude
- `address`: Full address
- `rating`: Rating (0-5 scale)
- `cuisine`: Cuisine type
- `menu`: Menu items in JSON format (if available)

## Extending

To add new locations, edit `src/config.py` and add to the `LOCATIONS` list.

To add new data sources, create a new scraper class in `src/scrapers/` following the base scraper interface.
