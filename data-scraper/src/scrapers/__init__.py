"""Scraper modules for different data sources."""
from .osm_scraper import OSMScraper
from .google_places_scraper import GooglePlacesScraper

__all__ = ['OSMScraper', 'GooglePlacesScraper']
