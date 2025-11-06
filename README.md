# Satellite Address Viewer

A web application that allows you to view satellite imagery of any address worldwide. Built with Leaflet.js and OpenStreetMap services.

## Features

- **Address Search**: Enter any address and view it on satellite imagery
- **Dual Map Views**: Toggle between satellite and street map views
- **Interactive Map**: Zoom, pan, and explore locations
- **Location Details**: View detailed information about searched locations
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **High-Resolution Imagery**: Powered by ESRI World Imagery satellite tiles

## Technologies Used

- **Leaflet.js**: Open-source JavaScript library for interactive maps
- **OpenStreetMap Nominatim**: Free geocoding service for address-to-coordinate conversion
- **ESRI World Imagery**: High-quality satellite imagery tiles
- **Vanilla JavaScript**: No framework dependencies for lightweight performance

## Setup Instructions

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional but recommended for best experience)

### Quick Start

1. **Clone or download the repository**
   ```bash
   git clone <repository-url>
   cd claude_test
   ```

2. **Open the application**

   **Option A: Direct File Opening**
   - Simply open `index.html` in your web browser
   - Double-click the file or right-click and select "Open with" your browser

   **Option B: Using Python's built-in server (Recommended)**
   ```bash
   # Python 3
   python -m http.server 8000

   # Python 2
   python -m SimpleHTTPServer 8000
   ```
   Then navigate to `http://localhost:8000` in your browser

   **Option C: Using Node.js http-server**
   ```bash
   npx http-server -p 8000
   ```
   Then navigate to `http://localhost:8000` in your browser

3. **Start exploring!**
   - Enter any address in the search box
   - Click "Search" or press Enter
   - View the satellite imagery and location details

## Usage Guide

### Searching for Locations

1. Enter an address in the search box. Examples:
   - `1600 Amphitheatre Parkway, Mountain View, CA`
   - `Eiffel Tower, Paris, France`
   - `Times Square, New York, USA`
   - `Big Ben, London, UK`

2. Click the "Search" button or press Enter

3. The map will automatically zoom to the location and display a marker

### Map Controls

- **Satellite Toggle**: Check/uncheck to switch between satellite and street views
- **Zoom Controls**: Use the + and - buttons to zoom in and out
- **Mouse/Touch Controls**:
  - Click and drag to pan the map
  - Scroll wheel to zoom (desktop)
  - Pinch to zoom (mobile)

### Location Information

After searching, view detailed information including:
- Full address
- Latitude and longitude coordinates
- Location type
- Importance score

## API Services

This application uses free, public API services:

- **Nominatim (OpenStreetMap)**: For geocoding addresses to coordinates
  - Usage Policy: https://operations.osmfoundation.org/policies/nominatim/
  - Please use responsibly and consider hosting your own instance for heavy usage

- **ESRI World Imagery**: For satellite tile imagery
  - Free to use with attribution

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Project Structure

```
claude_test/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling
├── app.js             # JavaScript functionality
└── README.md          # This file
```

## Features Explanation

### Geocoding
The app uses OpenStreetMap's Nominatim service to convert addresses into geographic coordinates (latitude/longitude).

### Satellite Imagery
High-resolution satellite imagery is provided by ESRI World Imagery, which aggregates data from multiple sources including commercial satellites and aerial photography.

### Map Interactivity
Leaflet.js provides smooth map interactions including:
- Multi-touch gestures
- Smooth zoom animations
- Responsive marker popups
- Layer switching

## Limitations

- **Rate Limiting**: Nominatim has usage limits. For production use, consider:
  - Implementing caching
  - Using a commercial geocoding service
  - Hosting your own Nominatim instance

- **Imagery Resolution**: Satellite imagery resolution varies by location
  - Urban areas typically have higher resolution
  - Remote areas may have lower resolution or older imagery

## Troubleshooting

**Address not found?**
- Try being more specific (include city, state, country)
- Use well-known landmarks
- Check spelling

**Map not loading?**
- Ensure you have an active internet connection
- Check browser console for errors (F12)
- Try refreshing the page

**Slow performance?**
- Use a local web server instead of opening files directly
- Check your internet connection speed
- Clear browser cache

## Future Enhancements

Potential features to add:
- Save favorite locations
- Measure distances between points
- Compare historical imagery
- Export location data
- Offline map caching
- Drawing and annotation tools
- Integration with other map providers (Google Maps, Mapbox)

## License

This project is open source and available for educational and personal use.

## Credits

- **Leaflet.js**: https://leafletjs.com/
- **OpenStreetMap**: https://www.openstreetmap.org/
- **ESRI**: https://www.esri.com/

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review browser console for errors
3. Ensure internet connectivity
4. Verify address format

---

**Enjoy exploring the world from above!**
