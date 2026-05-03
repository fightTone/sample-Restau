# Restaurant Web - Frontend

React-based web application for discovering restaurants in Mindanao, Philippines.

## Features

- 🗺️ **Interactive Map View** - View restaurants on an interactive map using Leaflet
- 📋 **List View** - Browse restaurants in a card-based layout
- 🔍 **Search** - Search by restaurant name, location, or cuisine
- 🎯 **Filters** - Filter by location, cuisine type, and minimum rating
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile devices
- 📄 **Detail Pages** - View detailed information including menus
- 🎨 **Modern UI** - Built with Tailwind CSS

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **React Leaflet** - Map integration
- **Tailwind CSS** - Styling
- **PapaParse** - CSV parsing

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

The app will open at `http://localhost:5173`

## Data Loading

The app loads restaurant data from `/public/data/restaurants.csv`. To update the data:

1. Run the data scraper (see `../data-scraper/README.md`)
2. Copy the generated CSV to `public/data/restaurants.csv`
3. Refresh the app

## Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready to deploy to any static hosting service.

## Deployment Options

- **Vercel**: `vercel deploy`
- **Netlify**: Drag and drop the `dist/` folder
- **GitHub Pages**: Push `dist/` to `gh-pages` branch
- **AWS S3**: Upload `dist/` contents to S3 bucket

## Project Structure

```
src/
├── components/
│   ├── Header.jsx           # App header
│   ├── SearchBar.jsx        # Search input
│   ├── Filters.jsx          # Filter controls
│   ├── RestaurantList.jsx   # List view
│   ├── RestaurantCard.jsx   # Restaurant card component
│   ├── MapView.jsx          # Map view with markers
│   └── RestaurantDetail.jsx # Detail page
├── App.jsx                  # Main app component
├── main.jsx                 # Entry point
└── index.css                # Global styles
```

## Customization

### Changing Colors

Edit `tailwind.config.js` to customize the color scheme:

```js
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom colors
      }
    }
  }
}
```

### Adding New Filters

1. Add state in `App.jsx`
2. Add filter UI in `Filters.jsx`
3. Update `applyFilters()` function in `App.jsx`

### Changing Map Provider

The app uses OpenStreetMap by default. To use Google Maps:

1. Install Google Maps React library
2. Replace `MapView.jsx` implementation
3. Add Google Maps API key

## CSV Format

The app expects CSV with these columns:

- `name` - Restaurant name (required)
- `lat` - Latitude (required)
- `lng` - Longitude (required)
- `address` - Full address (required)
- `rating` - Rating 0-5 (optional)
- `cuisine` - Cuisine type (optional)
- `menu` - JSON array or text (optional)

## License

MIT
