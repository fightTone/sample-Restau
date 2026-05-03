"""
CSV writer for restaurant data.
"""
import csv
from pathlib import Path
from typing import List, Dict, Any
from .utils.logger import setup_logger

logger = setup_logger(__name__)

class RestaurantCSVWriter:
    """Handles writing restaurant data to CSV files."""
    
    def __init__(self, output_path: Path, headers: List[str]):
        """
        Initialize CSV writer.
        
        Args:
            output_path: Path to output CSV file
            headers: List of CSV column headers
        """
        self.output_path = output_path
        self.headers = headers
    
    def write(self, restaurants: List[Dict[str, Any]], mode: str = 'w') -> None:
        """
        Write restaurant data to CSV file.
        
        Args:
            restaurants: List of restaurant dictionaries
            mode: File write mode ('w' for write, 'a' for append)
        """
        try:
            # Ensure output directory exists
            self.output_path.parent.mkdir(parents=True, exist_ok=True)
            
            with open(self.output_path, mode, newline='', encoding='utf-8') as csvfile:
                writer = csv.DictWriter(csvfile, fieldnames=self.headers)
                
                if mode == 'w':
                    writer.writeheader()
                
                writer.writerows(restaurants)
            
            logger.info(f"Successfully wrote {len(restaurants)} restaurants to {self.output_path}")
        
        except Exception as e:
            logger.error(f"Error writing CSV: {e}")
            raise
    
    def deduplicate_and_write(self, restaurants: List[Dict[str, Any]]) -> None:
        """
        Remove duplicates and write to CSV.
        
        Args:
            restaurants: List of restaurant dictionaries
        """
        # Deduplicate by name and coordinates
        seen = set()
        unique_restaurants = []
        
        for restaurant in restaurants:
            key = (
                restaurant['name'].lower().strip(),
                round(float(restaurant['lat']), 5),
                round(float(restaurant['lng']), 5)
            )
            
            if key not in seen:
                seen.add(key)
                unique_restaurants.append(restaurant)
        
        duplicates_removed = len(restaurants) - len(unique_restaurants)
        if duplicates_removed > 0:
            logger.info(f"Removed {duplicates_removed} duplicate entries")
        
        self.write(unique_restaurants)
