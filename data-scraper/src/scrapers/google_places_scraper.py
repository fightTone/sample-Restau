"""
Google Places API scraper (optional).
Requires a Google Places API key.
"""
import time
import requests
import json
from typing import List, Dict, Any, Optional
from .base_scraper import BaseScraper
from ..utils.logger import setup_logger

logger = setup_logger(__name__)

class GooglePlacesScraper(BaseScraper):
    """Scraper for Google Places API."""
    
    PLACES_SEARCH_URL = "https://maps.googleapis.com/maps/api/place/nearbysearch/json"
    PLACE_DETAILS_URL = "https://maps.googleapis.com/maps/api/place/details/json"
    
    def __init__(self, api_key: str, rate_limit_delay: float = 1.0):
        """
        Initialize Google Places scraper.
        
        Args:
            api_key: Google Places API key
            rate_limit_delay: Delay between requests in seconds
        """
        self.api_key = api_key
        self.rate_limit_delay = rate_limit_delay
    
    def scrape_location(self, location: Dict[str, Any]) -> List[Dict[str, Any]]:
        """
        Scrape restaurant data from Google Places for a location.
        
        Args:
            location: Location dictionary with lat, lng, radius
        
        Returns:
            List of restaurant dictionaries
        """
        if not self.api_key:
            logger.warning("Google Places API key not provided, skipping")
            return []
        
        logger.info(f"Scraping Google Places data for {location['name']}")
        
        restaurants = []
        
        try:
            # Search for restaurants
            places = self._search_places(location)
            logger.info(f"Found {len(places)} places in {location['name']}")
            
            # Get details for each place (including menu if available)
            for place in places:
                try:
                    details = self._get_place_details(place['place_id'])
                    restaurant = self._parse_place_data(place, details, location['name'])
                    restaurants.append(restaurant)
                    time.sleep(self.rate_limit_delay)
                except Exception as e:
                    logger.error(f"Error getting details for {place.get('name')}: {e}")
            
        except Exception as e:
            logger.error(f"Error scraping Google Places: {e}")
        
        return restaurants

    def _search_places(self, location: Dict[str, Any]) -> List[Dict[str, Any]]:
        """
        Search for restaurants using Google Places Nearby Search.
        
        Args:
            location: Location dictionary
        
        Returns:
            List of place results
        """
        params = {
            'location': f"{location['lat']},{location['lng']}",
            'radius': location['radius'],
            'type': 'restaurant',
            'key': self.api_key
        }
        
        all_results = []
        
        while True:
            response = requests.get(self.PLACES_SEARCH_URL, params=params, timeout=30)
            response.raise_for_status()
            data = response.json()
            
            if data.get('status') != 'OK' and data.get('status') != 'ZERO_RESULTS':
                logger.warning(f"Google Places API returned status: {data.get('status')}")
                break
            
            all_results.extend(data.get('results', []))
            
            # Check for next page
            next_page_token = data.get('next_page_token')
            if not next_page_token:
                break
            
            # Wait before requesting next page (required by Google)
            time.sleep(2)
            params = {'pagetoken': next_page_token, 'key': self.api_key}
        
        return all_results
    
    def _get_place_details(self, place_id: str) -> Dict[str, Any]:
        """
        Get detailed information for a place.
        
        Args:
            place_id: Google Place ID
        
        Returns:
            Place details dictionary
        """
        params = {
            'place_id': place_id,
            'fields': 'name,formatted_address,rating,editorial_summary,website,url',
            'key': self.api_key
        }
        
        response = requests.get(self.PLACE_DETAILS_URL, params=params, timeout=30)
        response.raise_for_status()
        data = response.json()
        
        if data.get('status') == 'OK':
            return data.get('result', {})
        
        return {}
    
    def _parse_place_data(
        self, 
        place: Dict[str, Any], 
        details: Dict[str, Any],
        location_name: str
    ) -> Dict[str, Any]:
        """
        Parse Google Places data into restaurant dictionary.
        
        Args:
            place: Basic place data from search
            details: Detailed place data
            location_name: Name of the location
        
        Returns:
            Normalized restaurant dictionary
        """
        location = place.get('geometry', {}).get('location', {})
        
        # Try to extract cuisine from types
        cuisine = ''
        types = place.get('types', [])
        cuisine_types = [t for t in types if t not in ['restaurant', 'food', 'point_of_interest', 'establishment']]
        if cuisine_types:
            cuisine = cuisine_types[0].replace('_', ' ').title()
        
        restaurant = {
            'name': place.get('name', ''),
            'lat': location.get('lat', 0.0),
            'lng': location.get('lng', 0.0),
            'address': place.get('vicinity', location_name),
            'rating': place.get('rating', ''),
            'cuisine': cuisine,
            'menu': '',  # Menu data not directly available from Places API
        }
        
        return self.normalize_restaurant(restaurant)
