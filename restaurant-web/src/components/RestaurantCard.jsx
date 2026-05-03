import { Link } from 'react-router-dom'

function RestaurantCard({ restaurant }) {
  // Generate a food image based on cuisine type
  const getImageUrl = (cuisine, name) => {
    const cuisineImages = {
      'Fast Food': 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=800&q=80',
      'Fried Chicken': 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800&q=80',
      'Filipino': 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80',
      'Cafe': 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80',
      'Pizza': 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80',
    }
    
    return cuisineImages[cuisine] || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80'
  }

  const renderStars = (rating) => {
    if (!rating) return <span className="text-gray-400 text-sm">No rating</span>
    
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 >= 0.5
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={`full-${i}`} className="text-yellow-400 text-lg">★</span>)
    }
    
    if (hasHalfStar) {
      stars.push(<span key="half" className="text-yellow-400 text-lg">⯨</span>)
    }
    
    const emptyStars = 5 - Math.ceil(rating)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="text-gray-300 text-lg">★</span>)
    }
    
    return (
      <div className="flex items-center gap-1">
        {stars}
        <span className="ml-2 text-sm font-semibold text-gray-700">({rating.toFixed(1)})</span>
      </div>
    )
  }

  return (
    <Link to={`/restaurant/${restaurant.id}`}>
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden h-full cursor-pointer group transform hover:-translate-y-1">
        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <img 
            src={getImageUrl(restaurant.cuisine, restaurant.name)}
            alt={restaurant.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {restaurant.cuisine && (
            <div className="absolute top-4 right-4">
              <span className="px-4 py-2 bg-white/95 backdrop-blur-sm text-gray-800 text-sm font-semibold rounded-full shadow-lg">
                {restaurant.cuisine}
              </span>
            </div>
          )}
          {restaurant.menu && (
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1.5 bg-orange-500 text-white text-xs font-bold rounded-full shadow-lg flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Menu
              </span>
            </div>
          )}
        </div>
        
        {/* Content */}
        <div className="p-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-orange-600 transition-colors line-clamp-1">
            {restaurant.name}
          </h3>
          
          <div className="mb-4">
            {renderStars(restaurant.rating)}
          </div>
          
          <div className="flex items-start text-gray-600 mb-4">
            <svg className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="text-sm line-clamp-2">{restaurant.address}</span>
          </div>
          
          {restaurant.hours && (
            <div className="flex items-start text-gray-600 mb-4">
              <svg className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm line-clamp-1">{restaurant.hours}</span>
            </div>
          )}
          
          <div className="pt-4 border-t border-gray-100">
            <span className="text-orange-600 font-semibold text-sm group-hover:text-orange-700 flex items-center gap-2">
              View Details
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default RestaurantCard
