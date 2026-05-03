import { useParams, Link, useNavigate } from 'react-router-dom'
import { MapContainer, TileLayer, Marker } from 'react-leaflet'
import L from 'leaflet'

// Fix for default marker icons
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

function RestaurantDetail({ restaurants }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const restaurant = restaurants.find(r => r.id === parseInt(id))

  if (!restaurant) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <svg className="w-20 h-20 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Restaurant not found</h2>
        <Link to="/" className="text-orange-600 hover:text-orange-700 font-semibold">
          Back to restaurants
        </Link>
      </div>
    )
  }

  const getImageUrl = (cuisine) => {
    const cuisineImages = {
      'Fast Food': 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=1200&q=80',
      'Fried Chicken': 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=1200&q=80',
      'Filipino': 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&q=80',
      'Cafe': 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&q=80',
      'Pizza': 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200&q=80',
    }
    
    return cuisineImages[cuisine] || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80'
  }

  const renderStars = (rating) => {
    if (!rating) return <span className="text-gray-400">No rating available</span>
    
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 >= 0.5
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={`full-${i}`} className="text-yellow-400 text-3xl">★</span>)
    }
    
    if (hasHalfStar) {
      stars.push(<span key="half" className="text-yellow-400 text-3xl">⯨</span>)
    }
    
    const emptyStars = 5 - Math.ceil(rating)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="text-gray-300 text-3xl">★</span>)
    }
    
    return (
      <div className="flex items-center gap-2">
        {stars}
        <span className="ml-2 text-2xl font-bold text-gray-700">({rating.toFixed(1)})</span>
      </div>
    )
  }

  const renderMenu = (menu) => {
    if (!menu) {
      return (
        <div className="text-center py-8 bg-gray-50 rounded-xl">
          <p className="text-gray-500 text-lg">Menu information not available</p>
        </div>
      )
    }

    if (Array.isArray(menu)) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {menu.map((item, index) => (
            <div key={index} className="bg-gradient-to-br from-orange-50 to-red-50 p-6 rounded-xl border-2 border-orange-100 hover:shadow-lg transition-all">
              <div className="flex justify-between items-start">
                <h4 className="font-bold text-gray-800 text-lg">{item.name}</h4>
                {item.price && (
                  <span className="text-orange-600 font-bold text-xl">
                    ₱{item.price}
                  </span>
                )}
              </div>
              {item.description && (
                <p className="text-sm text-gray-600 mt-2">{item.description}</p>
              )}
            </div>
          ))}
        </div>
      )
    }

    return <p className="text-gray-700 text-lg">{menu}</p>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      <div className="container mx-auto px-4 py-8">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center text-orange-600 hover:text-orange-700 font-semibold text-lg group"
        >
          <svg className="w-6 h-6 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to restaurants
        </button>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Hero Image */}
          <div className="relative h-96 overflow-hidden">
            <img 
              src={getImageUrl(restaurant.cuisine)}
              alt={restaurant.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <div className="flex items-center gap-3 mb-3">
                {restaurant.cuisine && (
                  <span className="px-4 py-2 bg-white/20 backdrop-blur-md text-white font-semibold rounded-full border border-white/30">
                    {restaurant.cuisine}
                  </span>
                )}
              </div>
              <h1 className="text-5xl font-bold mb-2 drop-shadow-lg">
                {restaurant.name}
              </h1>
            </div>
          </div>

          <div className="p-8 md:p-12">
            <div className="mb-8">
              {renderStars(restaurant.rating)}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-orange-50 to-red-50 p-6 rounded-2xl border-2 border-orange-100">
                  <h3 className="text-2xl font-bold mb-6 flex items-center text-gray-800">
                    <svg className="w-7 h-7 mr-3 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Information
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <svg className="w-6 h-6 mr-4 mt-1 text-orange-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <div>
                        <p className="font-bold text-gray-800 mb-1">Address</p>
                        <p className="text-gray-600">{restaurant.address}</p>
                      </div>
                    </div>

                    {restaurant.hours && (
                      <div className="flex items-start">
                        <svg className="w-6 h-6 mr-4 mt-1 text-orange-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <div>
                          <p className="font-bold text-gray-800 mb-1">Opening Hours</p>
                          <p className="text-gray-600">{restaurant.hours}</p>
                        </div>
                      </div>
                    )}

                    <div className="flex items-start">
                      <svg className="w-6 h-6 mr-4 mt-1 text-orange-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                      </svg>
                      <div>
                        <p className="font-bold text-gray-800 mb-1">Coordinates</p>
                        <p className="text-gray-600 font-mono text-sm">{restaurant.lat.toFixed(4)}, {restaurant.lng.toFixed(4)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="h-96 rounded-2xl overflow-hidden shadow-xl border-4 border-orange-100">
                <MapContainer 
                  center={[restaurant.lat, restaurant.lng]} 
                  zoom={15} 
                  style={{ height: '100%', width: '100%' }}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Marker position={[restaurant.lat, restaurant.lng]} />
                </MapContainer>
              </div>
            </div>

            {restaurant.menu && (
              <div className="border-t-4 border-orange-100 pt-12">
                <h3 className="text-4xl font-bold mb-8 flex items-center text-gray-800">
                  <svg className="w-10 h-10 mr-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Our Menu
                </h3>
                {renderMenu(restaurant.menu)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default RestaurantDetail
