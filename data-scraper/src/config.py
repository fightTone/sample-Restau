"""
Configuration settings for the restaurant data scraper.
"""
import os
from pathlib import Path
from dotenv import load_dotenv

# Load environment variables
config_dir = Path(__file__).parent.parent / 'config'
load_dotenv(config_dir / '.env')

# API Configuration
GOOGLE_PLACES_API_KEY = os.getenv('GOOGLE_PLACES_API_KEY', '')

# Rate limiting
RATE_LIMIT_DELAY = float(os.getenv('RATE_LIMIT_DELAY', '1.0'))

# Logging
LOG_LEVEL = os.getenv('LOG_LEVEL', 'INFO')

# Output settings
OUTPUT_DIR = Path(__file__).parent.parent / os.getenv('OUTPUT_DIR', 'output')
OUTPUT_FILENAME = os.getenv('OUTPUT_FILENAME', 'restaurants.csv')
OUTPUT_PATH = OUTPUT_DIR / OUTPUT_FILENAME

# Ensure output directory exists
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

# Locations to scrape
LOCATIONS = [
    {
        'name': 'Iligan City',
        'region': 'Mindanao',
        'lat': 8.2280,
        'lng': 124.2452,
        'radius': 10000,  # 10km radius
    },
    # Add more locations as needed
    # {
    #     'name': 'Cagayan de Oro',
    #     'region': 'Mindanao',
    #     'lat': 8.4542,
    #     'lng': 124.6319,
    #     'radius': 15000,
    # },
]

# Search parameters
RESTAURANT_TYPES = [
    'restaurant',
    'cafe',
    'fast_food',
    'food_court',
]

# CSV Headers
CSV_HEADERS = ['name', 'lat', 'lng', 'address', 'rating', 'cuisine', 'menu']
