// Initialize the map
let map;
let marker;
let satelliteLayer;
let streetLayer;
let currentLayer = 'satellite';

// Initialize map on page load
document.addEventListener('DOMContentLoaded', function() {
    initMap();

    // Allow Enter key to trigger search
    document.getElementById('addressInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchAddress();
        }
    });
});

function initMap() {
    // Create map centered on a default location
    map = L.map('map').setView([37.7749, -122.4194], 13);

    // Satellite layer (ESRI World Imagery)
    satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
        maxZoom: 19
    });

    // Street layer (OpenStreetMap)
    streetLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
    });

    // Add satellite layer by default
    satelliteLayer.addTo(map);

    // Add attribution control
    L.control.scale().addTo(map);
}

async function searchAddress() {
    const addressInput = document.getElementById('addressInput');
    const address = addressInput.value.trim();
    const statusMessage = document.getElementById('statusMessage');
    const searchBtn = document.getElementById('searchBtn');
    const btnText = searchBtn.querySelector('.btn-text');
    const btnLoading = searchBtn.querySelector('.btn-loading');

    if (!address) {
        showStatus('Please enter an address', 'error');
        return;
    }

    // Show loading state
    searchBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline';
    statusMessage.style.display = 'none';

    try {
        // Use Nominatim geocoding service
        const response = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1`
        );

        if (!response.ok) {
            throw new Error('Geocoding service error');
        }

        const data = await response.json();

        if (data.length === 0) {
            showStatus('Address not found. Please try a different search.', 'error');
            return;
        }

        const location = data[0];
        const lat = parseFloat(location.lat);
        const lon = parseFloat(location.lon);

        // Update map view
        map.setView([lat, lon], 18);

        // Remove old marker if exists
        if (marker) {
            map.removeLayer(marker);
        }

        // Add new marker
        marker = L.marker([lat, lon]).addTo(map);
        marker.bindPopup(`<strong>${location.display_name}</strong>`).openPopup();

        // Show location information
        displayLocationInfo(location);

        showStatus('Location found successfully!', 'success');

    } catch (error) {
        console.error('Error:', error);
        showStatus('Error finding location. Please try again.', 'error');
    } finally {
        // Reset button state
        searchBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
    }
}

function toggleMapLayer() {
    const toggle = document.getElementById('satelliteToggle');

    if (toggle.checked) {
        // Switch to satellite
        map.removeLayer(streetLayer);
        satelliteLayer.addTo(map);
        currentLayer = 'satellite';
    } else {
        // Switch to street
        map.removeLayer(satelliteLayer);
        streetLayer.addTo(map);
        currentLayer = 'street';
    }
}

function adjustZoom(delta) {
    const currentZoom = map.getZoom();
    map.setZoom(currentZoom + delta);
}

function displayLocationInfo(location) {
    const infoPanel = document.getElementById('infoPanel');
    const locationInfo = document.getElementById('locationInfo');

    const info = {
        'Address': location.display_name,
        'Latitude': location.lat,
        'Longitude': location.lon,
        'Type': location.type || 'N/A',
        'Importance': location.importance ? (location.importance * 100).toFixed(1) + '%' : 'N/A'
    };

    let infoHTML = '';
    for (const [key, value] of Object.entries(info)) {
        infoHTML += `
            <div class="info-item">
                <strong>${key}:</strong>
                <span>${value}</span>
            </div>
        `;
    }

    locationInfo.innerHTML = infoHTML;
    infoPanel.style.display = 'block';
}

function showStatus(message, type) {
    const statusMessage = document.getElementById('statusMessage');
    statusMessage.textContent = message;
    statusMessage.className = `status-message ${type}`;
    statusMessage.style.display = 'block';

    // Auto-hide success messages after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            statusMessage.style.display = 'none';
        }, 5000);
    }
}

// Example addresses for quick testing
const exampleAddresses = [
    'Eiffel Tower, Paris, France',
    'Times Square, New York, USA',
    'Big Ben, London, UK',
    'Sydney Opera House, Australia',
    'Colosseum, Rome, Italy'
];

// Add some interactivity hints
console.log('Satellite Address Viewer loaded!');
console.log('Try searching for:', exampleAddresses.join(' | '));
