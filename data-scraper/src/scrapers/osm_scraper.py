"""
OpenStreetMap Overpass API scraper.
Uses the free Overpass API to query restaurant data.
"""
import time
import requests
from typing import List, Dict, Any
from .base_scraper import BaseScraper
from ..utils.logger import setup_logger

logger = setup_logger(__name__)

class OSMScraper(BaseScraper):
    """Scraper for OpenStreetMap data via Overpass API."""
    
    OVERPASS_URL = "https://overpass-api.de/api/interpreter"
    
    def __init__(self, rate_limit_delay: float = 1.0):
        """
        Initialize OSM scraper.
        
        Args:
            rate_limit_delay: Delay between requests in seconds
        """
        self.rate_limit_delay = rate_limit_delay
    
    def scrape_location(self, location: Dict[str, Any]) -> List[Dict[str, Any]]:
        """
        Scrape restaurant data from OpenStreetMap for a location.
        
        Args:
            location: Location dictionary with lat, lng, radius
        
        Returns:
            List of restaurant dictionaries
        """
        logger.info(f"Scraping OSM data for {location['name']}")
        
        restaurants = []
        
        # Query for different amenity types
        amenity_types = ['restaurant', 'cafe', 'fast_food', 'food_court']
        
        for amenity in amenity_types:
            try:
                data = self._query_overpass(location, amenity)
                parsed = self._parse_osm_data(data, location['name'])
                restaurants.extend(parsed)
                logger.info(f"Found {len(parsed)} {amenity}s in {location['name']}")
                time.sleep(self.rate_limit_delay)
            except Exception as e:
                logger.error(f"Error scraping {amenity} from OSM: {e}")
        
        return restaurants

    def _query_overpass(self, location: Dict[str, Any], amenity: str) -> Dict[str, Any]:
        """
        Query Overpass API for restaurants.
        
        Args:
            location: Location dictionary
            amenity: Amenity type (restaurant, cafe, etc.)
        
        Returns:
            Raw JSON response from Overpass API
        """
        lat = location['lat']
        lng = location['lng']
        radius = location['radius']
        
        # Overpass QL query
        query = f"""
        [out:json][timeout:25];
        (
          node["amenity"="{amenity}"](around:{radius},{lat},{lng});
          way["amenity"="{amenity}"](around:{radius},{lat},{lng});
          relation["amenity"="{amenity}"](around:{radius},{lat},{lng});
        );
        out body;
        >;
        out skel qt;
        """
        
        response = requests.post(
            self.OVERPASS_URL,
            data={'data': query},
            timeout=30
        )
        response.raise_for_status()
        return response.json()
    
    def _parse_osm_data(self, data: Dict[str, Any], location_name: str) -> List[Dict[str, Any]]:
        """
        Parse Overpass API response into restaurant dictionaries.
        
        Args:
            data: Raw Overpass API response
            location_name: Name of the location being scraped
        
        Returns:
            List of normalized restaurant dictionaries
        """
        restaurants = []
        
        for element in data.get('elements', []):
            if element.get('type') not in ['node', 'way']:
                continue
            
            tags = element.get('tags', {})
            name = tags.get('name')
            
            if not name:
                continue
            
            # Get coordinates
            lat = element.get('lat')
            lng = element.get('lon')
            
            # For ways, use center coordinates if available
            if not lat and element.get('type') == 'way':
                if 'center' in element:
                    lat = element['center'].get('lat')
                    lng = element['center'].get('lon')
            
            if not lat or not lng:
                continue
            
            # Build address
            address_parts = []
            if tags.get('addr:street'):
                address_parts.append(tags['addr:street'])
            if tags.get('addr:city'):
                address_parts.append(tags['addr:city'])
            else:
                address_parts.append(location_name)
            
            address = ', '.join(address_parts) if address_parts else location_name
            
            restaurant = {
                'name': name,
                'lat': float(lat),
                'lng': float(lng),
                'address': address,
                'rating': '',  # OSM doesn't have ratings
                'cuisine': tags.get('cuisine', ''),
                'menu': '',  # Menu not available in OSM
            }
            
            restaurants.append(self.normalize_restaurant(restaurant))
        
        return restaurants
