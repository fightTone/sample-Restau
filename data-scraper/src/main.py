"""
Main entry point for the restaurant data scraper.
"""
import sys
from pathlib import Path

# Add src to path
sys.path.insert(0, str(Path(__file__).parent))

from config import (
    LOCATIONS,
    OUTPUT_PATH,
    CSV_HEADERS,
    GOOGLE_PLACES_API_KEY,
    RATE_LIMIT_DELAY,
    LOG_LEVEL
)
from scrapers import OSMScraper, GooglePlacesScraper
from csv_writer import RestaurantCSVWriter
from utils.logger import setup_logger

logger = setup_logger(__name__, LOG_LEVEL)

def main():
    """Main scraper execution."""
    logger.info("=" * 60)
    logger.info("Starting Restaurant Data Scraper")
    logger.info("=" * 60)
    
    all_restaurants = []
    
    # Initialize scrapers
    osm_scraper = OSMScraper(rate_limit_delay=RATE_LIMIT_DELAY)
    google_scraper = GooglePlacesScraper(
        api_key=GOOGLE_PLACES_API_KEY,
        rate_limit_delay=RATE_LIMIT_DELAY
    ) if GOOGLE_PLACES_API_KEY else None
    
    # Scrape each location
    for location in LOCATIONS:
        logger.info(f"\nProcessing location: {location['name']}")
        logger.info("-" * 60)
        
        # Scrape from OpenStreetMap
        try:
            osm_restaurants = osm_scraper.scrape_location(location)
            all_restaurants.extend(osm_restaurants)
            logger.info(f"Collected {len(osm_restaurants)} restaurants from OSM")
        except Exception as e:
            logger.error(f"Error scraping OSM for {location['name']}: {e}")
        
        # Scrape from Google Places (if API key provided)
        if google_scraper:
            try:
                google_restaurants = google_scraper.scrape_location(location)
                all_restaurants.extend(google_restaurants)
                logger.info(f"Collected {len(google_restaurants)} restaurants from Google Places")
            except Exception as e:
                logger.error(f"Error scraping Google Places for {location['name']}: {e}")
    
    # Write to CSV
    logger.info("\n" + "=" * 60)
    logger.info(f"Total restaurants collected: {len(all_restaurants)}")
    
    if all_restaurants:
        csv_writer = RestaurantCSVWriter(OUTPUT_PATH, CSV_HEADERS)
        csv_writer.deduplicate_and_write(all_restaurants)
        logger.info(f"Data saved to: {OUTPUT_PATH}")
    else:
        logger.warning("No restaurant data collected!")
    
    logger.info("=" * 60)
    logger.info("Scraping completed!")
    logger.info("=" * 60)

if __name__ == '__main__':
    main()
