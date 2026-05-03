function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <div className="mb-8">
      <div className="relative max-w-3xl mx-auto">
        <input
          type="text"
          placeholder="Search for restaurants, cuisines, or dishes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-6 py-4 pl-14 text-lg border-2 border-gray-200 rounded-2xl shadow-lg focus:ring-4 focus:ring-orange-200 focus:border-orange-400 transition-all bg-white"
        />
        <svg 
          className="absolute left-5 top-5 h-6 w-6 text-gray-400"
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
          />
        </svg>
      </div>
    </div>
  )
}

export default SearchBar
