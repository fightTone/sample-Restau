"""
Base scraper class defining the interface for all scrapers.
"""
from abc import ABC, abstractmethod
from typing import List, Dict, Any

class BaseScraper(ABC):
    """Abstract base class for restaurant data scrapers."""
    
    @abstractmethod
    def scrape_location(self, location: Dict[str, Any]) -> List[Dict[str, Any]]:
        """
        Scrape restaurant data for a given location.
        
        Args:
            location: Dictionary containing location details
                     (name, lat, lng, radius, etc.)
        
        Returns:
            List of restaurant dictionaries with standardized fields
        """
        pass
    
    def normalize_restaurant(self, raw_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Normalize raw restaurant data to standard format.
        
        Args:
            raw_data: Raw data from the scraper
        
        Returns:
            Normalized restaurant dictionary
        """
        return {
            'name': raw_data.get('name', ''),
            'lat': raw_data.get('lat', 0.0),
            'lng': raw_data.get('lng', 0.0),
            'address': raw_data.get('address', ''),
            'rating': raw_data.get('rating', ''),
            'cuisine': raw_data.get('cuisine', ''),
            'menu': raw_data.get('menu', ''),
        }
