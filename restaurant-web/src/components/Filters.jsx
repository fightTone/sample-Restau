import { useMemo } from 'react'

function Filters({
  restaurants,
  selectedLocation,
  setSelectedLocation,
  selectedCuisine,
  setSelectedCuisine,
  minRating,
  setMinRating,
  resetFilters
}) {
  // Extract unique locations and cuisines
  const locations = useMemo(() => {
    const locs = new Set()
    restaurants.forEach(r => {
      if (r.address) {
        // Extract city from address
        const parts = r.address.split(',')
        if (parts.length > 0) {
          locs.add(parts[parts.length - 1].trim())
        }
      }
    })
    return Array.from(locs).sort()
  }, [restaurants])

  const cuisines = useMemo(() => {
    const cuis = new Set()
    restaurants.forEach(r => {
      if (r.cuisine) {
        cuis.add(r.cuisine)
      }
    })
    return Array.from(cuis).sort()
  }, [restaurants])

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl mb-8 border border-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Location
          </label>
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-300 focus:border-orange-400 transition-all bg-gray-50 hover:bg-white"
          >
            <option value="all">All Locations</option>
            {locations.map(loc => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Cuisine
          </label>
          <select
            value={selectedCuisine}
            onChange={(e) => setSelectedCuisine(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-300 focus:border-orange-400 transition-all bg-gray-50 hover:bg-white"
          >
            <option value="all">All Cuisines</option>
            {cuisines.map(cuisine => (
              <option key={cuisine} value={cuisine}>{cuisine}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Rating
          </label>
          <select
            value={minRating}
            onChange={(e) => setMinRating(parseFloat(e.target.value))}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-300 focus:border-orange-400 transition-all bg-gray-50 hover:bg-white"
          >
            <option value="0">Any Rating</option>
            <option value="3">3+ Stars</option>
            <option value="3.5">3.5+ Stars</option>
            <option value="4">4+ Stars</option>
            <option value="4.5">4.5+ Stars</option>
          </select>
        </div>

        <div className="flex items-end">
          <button
            onClick={resetFilters}
            className="w-full px-4 py-3 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 rounded-xl hover:from-gray-200 hover:to-gray-300 transition-all font-medium shadow-md hover:shadow-lg"
          >
            Reset Filters
          </button>
        </div>
      </div>
    </div>
  )
}

export default Filters
