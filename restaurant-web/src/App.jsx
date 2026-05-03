import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Papa from 'papaparse'
import LandingPage from './components/LandingPage'
import Header from './components/Header'
import RestaurantList from './components/RestaurantList'
import MapView from './components/MapView'
import RestaurantDetail from './components/RestaurantDetail'
import SearchBar from './components/SearchBar'
import Filters from './components/Filters'

function App() {
  const [restaurants, setRestaurants] = useState([])
  const [filteredRestaurants, setFilteredRestaurants] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [viewMode, setViewMode] = useState('list') // 'list' or 'map'
  
  // Filter states
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedLocation, setSelectedLocation] = useState('all')
  const [selectedCuisine, setSelectedCuisine] = useState('all')
  const [minRating, setMinRating] = useState(0)

  // Load CSV data on mount
  useEffect(() => {
    loadRestaurantData()
  }, [])

  // Apply filters whenever they change
  useEffect(() => {
    applyFilters()
  }, [restaurants, searchQuery, selectedLocation, selectedCuisine, minRating])

  const loadRestaurantData = async () => {
    try {
      setLoading(true)
      
      // Try to load from data folder (production) or sample data
      const csvPath = '/data/restaurants.csv'
      
      const response = await fetch(csvPath)
      
      if (!response.ok) {
        throw new Error('Failed to load restaurant data')
      }
      
      const csvText = await response.text()
      
      Papa.parse(csvText, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          const parsedData = results.data.map((row, index) => ({
            id: index + 1,
            name: row.name || '',
            lat: parseFloat(row.lat) || 0,
            lng: parseFloat(row.lng) || 0,
            address: row.address || '',
            rating: row.rating ? parseFloat(row.rating) : null,
            cuisine: row.cuisine || '',
            menu: parseMenu(row.menu),
            hours: row.hours || ''
          }))
          
          setRestaurants(parsedData)
          setFilteredRestaurants(parsedData)
          setLoading(false)
        },
        error: (error) => {
          console.error('CSV parsing error:', error)
          setError('Error parsing restaurant data')
          setLoading(false)
        }
      })
    } catch (err) {
      console.error('Error loading data:', err)
      setError(err.message)
      setLoading(false)
    }
  }

  const parseMenu = (menuString) => {
    if (!menuString || menuString.trim() === '') return null
    
    try {
      return JSON.parse(menuString)
    } catch {
      return menuString // Return as plain text if not JSON
    }
  }

  const applyFilters = () => {
    let filtered = [...restaurants]

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(r => 
        r.name.toLowerCase().includes(query) ||
        r.address.toLowerCase().includes(query) ||
        r.cuisine.toLowerCase().includes(query)
      )
    }

    // Location filter
    if (selectedLocation !== 'all') {
      filtered = filtered.filter(r => 
        r.address.toLowerCase().includes(selectedLocation.toLowerCase())
      )
    }

    // Cuisine filter
    if (selectedCuisine !== 'all') {
      filtered = filtered.filter(r => 
        r.cuisine.toLowerCase().includes(selectedCuisine.toLowerCase())
      )
    }

    // Rating filter
    if (minRating > 0) {
      filtered = filtered.filter(r => r.rating && r.rating >= minRating)
    }

    setFilteredRestaurants(filtered)
  }

  const resetFilters = () => {
    setSearchQuery('')
    setSelectedLocation('all')
    setSelectedCuisine('all')
    setMinRating(0)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-red-50">
        <div className="text-center">
          <div className="relative">
            <div className="animate-spin rounded-full h-20 w-20 border-4 border-orange-200 border-t-orange-600 mx-auto"></div>
          </div>
          <p className="mt-6 text-gray-700 text-lg font-medium">Loading restaurants...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-red-50">
        <div className="text-center bg-white p-8 rounded-2xl shadow-xl max-w-md">
          <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-red-600 text-xl mb-6 font-semibold">Oops! {error}</p>
          <button 
            onClick={loadRestaurantData}
            className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl hover:shadow-lg transition-all font-semibold"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/explore" element={
          <>
            <Header />
            <main className="container mx-auto px-4 py-10 bg-gradient-to-br from-orange-50 via-white to-red-50 min-h-screen">
            <SearchBar 
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
            
            <Filters
              restaurants={restaurants}
              selectedLocation={selectedLocation}
              setSelectedLocation={setSelectedLocation}
              selectedCuisine={selectedCuisine}
              setSelectedCuisine={setSelectedCuisine}
              minRating={minRating}
              setMinRating={setMinRating}
              resetFilters={resetFilters}
            />

            <div className="mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
              <div>
                <p className="text-gray-700 text-lg font-medium">
                  <span className="text-orange-600 font-bold">{filteredRestaurants.length}</span> of {restaurants.length} restaurants
                </p>
                <p className="text-gray-500 text-sm">Find your next favorite meal</p>
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all shadow-md ${
                    viewMode === 'list' 
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg scale-105' 
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                    </svg>
                    List
                  </span>
                </button>
                <button
                  onClick={() => setViewMode('map')}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all shadow-md ${
                    viewMode === 'map' 
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg scale-105' 
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                    Map
                  </span>
                </button>
              </div>
            </div>

            {viewMode === 'list' ? (
              <RestaurantList restaurants={filteredRestaurants} />
            ) : (
              <MapView restaurants={filteredRestaurants} />
            )}
            </main>
          </>
        } />
        
        <Route path="/restaurant/:id" element={
          <RestaurantDetail restaurants={restaurants} />
        } />
      </Routes>
    </div>
  )
}

export default App
