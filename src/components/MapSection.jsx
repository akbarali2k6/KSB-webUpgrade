import { useEffect, useRef, useState, useMemo } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './MapSection.css';

// 16 KS Bakers outlets in Hyderabad with exact coordinates
const initialOutlets = [
  {
    id: 'gachibowli',
    name: 'Gachibowli Outlet',
    address: 'Plot No. 18, Gachibowli Road, Vinayak Nagar, Gachibowli, Hyderabad, 500032',
    lat: 17.4401,
    lng: 78.3489,
    phone: '+91 90101 11144',
    landmark: 'Near Gachibowli Flyover',
    timing: '9:00 AM - 11:00 PM'
  },
  {
    id: 'ameerpet',
    name: 'Ameerpet Outlet',
    address: 'Shop No 7, Elephant House, Ameerpet Road, Hyderabad, 500073',
    lat: 17.4374,
    lng: 78.4482,
    phone: '+91 90101 11144',
    landmark: 'Opposite Image Hospital',
    timing: '9:00 AM - 11:00 PM'
  },
  {
    id: 'kondapur',
    name: 'Kondapur Outlet',
    address: 'Main Road, Block-A, Kondapur, Hyderabad, 500084',
    lat: 17.4699,
    lng: 78.3578,
    phone: '+91 90101 11144',
    landmark: 'Opposite Botanical Garden',
    timing: '9:00 AM - 11:00 PM'
  },
  {
    id: 'kukatpally',
    name: 'Kukatpally Outlet',
    address: 'Phase 1, KPHB Colony, Kukatpally, Hyderabad, 500072',
    lat: 17.4834,
    lng: 78.3871,
    phone: '+91 90101 11144',
    landmark: 'Near JNTU Metro Station',
    timing: '9:00 AM - 11:00 PM'
  },
  {
    id: 'miyapur',
    name: 'Miyapur Outlet',
    address: 'Miyapur Main Road, Near Metro Station, Miyapur, Hyderabad, 500049',
    lat: 17.4966,
    lng: 78.3615,
    phone: '+91 90101 11144',
    landmark: 'Next to Miyapur Metro Station',
    timing: '9:00 AM - 11:00 PM'
  },
  {
    id: 'chandanagar',
    name: 'Chandanagar Outlet',
    address: 'Chandanagar Main Road, Hyderabad, 500050',
    lat: 17.4984,
    lng: 78.3371,
    phone: '+91 90101 11144',
    landmark: 'Near Chandanagar Railway Station',
    timing: '9:00 AM - 11:00 PM'
  },
  {
    id: 'manikonda',
    name: 'Manikonda Outlet',
    address: 'Main Road, OU Colony, Manikonda, Hyderabad, 500089',
    lat: 17.3986,
    lng: 78.3831,
    phone: '+91 90101 11144',
    landmark: 'Near Manikonda X Roads',
    timing: '9:00 AM - 11:00 PM'
  },
  {
    id: 'attapur',
    name: 'Attapur Outlet',
    address: 'Attapur Main Road, Mushk Mahal, Hyderabad, 500048',
    lat: 17.3730,
    lng: 78.4281,
    phone: '+91 90101 11144',
    landmark: 'Opposite Pillar No. 120',
    timing: '9:00 AM - 11:00 PM'
  },
  {
    id: 'lbnagar',
    name: 'LB Nagar Outlet',
    address: 'Inner Ring Road, Near LB Nagar Metro Station, Hyderabad, 500074',
    lat: 17.3457,
    lng: 78.5522,
    phone: '+91 90101 11144',
    landmark: 'Beside LB Nagar Metro Station',
    timing: '9:00 AM - 11:00 PM'
  },
  {
    id: 'uppal',
    name: 'Uppal Outlet',
    address: 'Uppal Ring Road, Near Metro Station, Hyderabad, 500039',
    lat: 17.4022,
    lng: 78.5606,
    phone: '+91 90101 11144',
    landmark: 'Near Uppal Metro Station',
    timing: '9:00 AM - 11:00 PM'
  },
  {
    id: 'asraonagar',
    name: 'AS Rao Nagar Outlet',
    address: 'Main Road, opposite Radhika Theatre, AS Rao Nagar, Hyderabad, 500062',
    lat: 17.4770,
    lng: 78.5583,
    phone: '+91 90101 11144',
    landmark: 'Opposite Radhika Theatre',
    timing: '9:00 AM - 11:00 PM'
  },
  {
    id: 'nacharam',
    name: 'Nacharam Outlet',
    address: 'Nacharam Main Road, Industrial Development Area, Hyderabad, 500076',
    lat: 17.4258,
    lng: 78.5544,
    phone: '+91 90101 11144',
    landmark: 'Near Nacharam Police Station',
    timing: '9:00 AM - 11:00 PM'
  },
  {
    id: 'bachupally',
    name: 'Bachupally Outlet',
    address: 'Bachupally X Roads, Bachupally, Hyderabad, 500090',
    lat: 17.5348,
    lng: 78.3697,
    phone: '+91 90101 11144',
    landmark: 'Near Bachupally X Roads',
    timing: '9:00 AM - 11:00 PM'
  },
  {
    id: 'bnreddy',
    name: 'BN Reddy Nagar Outlet',
    address: 'Sagar Highway, BN Reddy Nagar, Hyderabad, 500070',
    lat: 17.3278,
    lng: 78.5702,
    phone: '+91 90101 11144',
    landmark: 'Near BN Reddy Nagar Bus Stop',
    timing: '9:00 AM - 11:00 PM'
  },
  {
    id: 'rcpuram',
    name: 'RC Puram Outlet',
    address: 'Main Road, RC Puram, Hyderabad, 502032',
    lat: 17.5028,
    lng: 78.3039,
    phone: '+91 90101 11144',
    landmark: 'Near BHEL Township',
    timing: '9:00 AM - 11:00 PM'
  },
  {
    id: 'medchal',
    name: 'Medchal Outlet',
    address: 'Medchal Main Road, near Medchal Checkpost, Hyderabad, 501401',
    lat: 17.6294,
    lng: 78.4814,
    phone: '+91 90101 11144',
    landmark: 'Opposite Medchal Bus Station',
    timing: '9:00 AM - 11:00 PM'
  }
];

// Haversine formula to compute distance in km
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Telangana state bounding box (expanded to allow smooth panning around state borders)
const telanganaBounds = L.latLngBounds(
  [14.0, 75.0], // Southwest corner
  [21.5, 83.5]  // Northeast corner
);

// Check if user coordinates fall within Telangana limits
const isWithinTelangana = (lat, lng) => {
  return lat >= 14.0 && lat <= 21.5 && lng >= 75.0 && lng <= 83.5;
};


export default function MapSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOutletId, setSelectedOutletId] = useState(null);
  const [userCoords, setUserCoords] = useState(null);
  const [distanceLoading, setDistanceLoading] = useState(false);
  const [hasLocationPermission, setHasLocationPermission] = useState(null);

  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef({});

  // Memoized filtered & sorted outlets list
  const filteredAndSortedOutlets = useMemo(() => {
    let list = initialOutlets.map((outlet) => {
      if (userCoords) {
        const dist = calculateDistance(
          userCoords.latitude,
          userCoords.longitude,
          outlet.lat,
          outlet.lng
        );
        return { ...outlet, distance: dist };
      }
      return { ...outlet, distance: null };
    });

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (o) =>
          o.name.toLowerCase().includes(q) ||
          o.address.toLowerCase().includes(q) ||
          o.landmark.toLowerCase().includes(q)
      );
    }

    if (userCoords) {
      list.sort((a, b) => a.distance - b.distance);
    }

    return list;
  }, [userCoords, searchQuery]);

  // Request browser Geolocation
  const requestUserLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    setDistanceLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setUserCoords({ latitude, longitude });
        setDistanceLoading(false);
        setHasLocationPermission(true);

        if (mapRef.current) {
          // Fit map views only if user location is inside Telangana bounds to prevent conflicts with maxBounds
          if (isWithinTelangana(latitude, longitude)) {
            // Sort items locally to get closest immediately
            const list = initialOutlets.map((outlet) => {
              const dist = calculateDistance(latitude, longitude, outlet.lat, outlet.lng);
              return { ...outlet, distance: dist };
            }).sort((a, b) => a.distance - b.distance);

            const closest = list[0];
            if (closest) {
              const bounds = L.latLngBounds([
                [latitude, longitude],
                [closest.lat, closest.lng],
              ]);
              mapRef.current.fitBounds(bounds, { padding: [60, 60] });
            }
          } else {
            // Show location notice if user is outside Telangana
            alert(
              'We found your location, but since you are outside Telangana, we are keeping the map focused on our local Telangana branches.'
            );
            // Re-center map to Hyderabad
            mapRef.current.setView([17.4374, 78.41], 12);
          }
        }
      },
      (error) => {
        console.error('Error obtaining location:', error);
        setDistanceLoading(false);
        setHasLocationPermission(false);
        alert(
          'Could not retrieve your location. Please check if your browser location access is blocked.'
        );
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 }
    );
  };

  // Initialize Map
  useEffect(() => {
    if (mapRef.current) return;

    // Center in Hyderabad, limit view limits strictly to Telangana state boundaries with soft bounce
    const map = L.map('map-leaflet-element', {
      zoomControl: false,
      maxBounds: telanganaBounds,
      maxBoundsViscosity: 0.1, // Elastic bounce instead of rigid sticky wall
      minZoom: 8,              // Prevent zooming out beyond Telangana
      maxZoom: 18,
      scrollWheelZoom: false,  // Disable scrolling zoom to prevent web page scroll captures
    }).setView([17.4374, 78.41], 12);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 20,
    }).addTo(map);

    L.control
      .zoom({
        position: 'bottomright',
      })
      .addTo(map);

    mapRef.current = map;

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Update Markers when outlets or coordinates change
  useEffect(() => {
    if (!mapRef.current) return;

    // Clear old markers
    Object.values(markersRef.current).forEach((marker) => marker.remove());
    markersRef.current = {};

    // Add user marker if available and inside Telangana state boundaries
    if (userCoords && isWithinTelangana(userCoords.latitude, userCoords.longitude)) {
      const userIcon = L.divIcon({
        html: `<div class="user-location-pin"></div>`,
        className: 'user-pin-container',
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });

      const userMarker = L.marker([userCoords.latitude, userCoords.longitude], {
        icon: userIcon,
        zIndexOffset: 1000,
      })
        .addTo(mapRef.current)
        .bindPopup(
          `<div class="map-popup-content user-popup">
            <h4>Your Location</h4>
            <p>Closest outlets sorted for you!</p>
          </div>`
        );

      markersRef.current['user'] = userMarker;
    }

    // Add outlet markers
    filteredAndSortedOutlets.forEach((outlet) => {
      const isActive = selectedOutletId === outlet.id;

      const pinIcon = L.divIcon({
        html: `
          <div class="custom-map-pin ${isActive ? 'active' : ''}">
            <div class="pin-dot"></div>
          </div>
        `,
        className: `custom-pin-container ${isActive ? 'active' : ''}`,
        iconSize: [30, 30],
        iconAnchor: [15, 30],
        popupAnchor: [0, -30],
      });

      const marker = L.marker([outlet.lat, outlet.lng], { icon: pinIcon })
        .addTo(mapRef.current)
        .bindPopup(
          `<div class="map-popup-content">
            <h4>${outlet.name}</h4>
            <p class="popup-landmark">📍 ${outlet.landmark}</p>
            <p class="popup-address">${outlet.address}</p>
            ${
              outlet.distance !== null
                ? `<p class="popup-distance">🛵 <strong>${outlet.distance.toFixed(
                    1
                  )} km</strong> away</p>`
                : ''
            }
            <div class="popup-actions">
              <a href="https://www.google.com/maps/search/?api=1&query=${outlet.lat},${
            outlet.lng
          }" target="_blank" rel="noopener noreferrer" class="popup-btn popup-btn-directions">Directions</a>
              <a href="https://ksbakersprivatelimited.dotpe.in/" target="_blank" rel="noopener noreferrer" class="popup-btn popup-btn-order">Order Now</a>
            </div>
          </div>`
        );

      marker.on('click', () => {
        setSelectedOutletId(outlet.id);
        const cardElement = document.getElementById(`outlet-card-${outlet.id}`);
        if (cardElement) {
          cardElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });

      markersRef.current[outlet.id] = marker;

      // Auto-open popup if selected via card click
      if (isActive) {
        marker.openPopup();
      }
    });
  }, [filteredAndSortedOutlets, selectedOutletId, userCoords]);

  const handleCardClick = (outlet) => {
    setSelectedOutletId(outlet.id);
    if (mapRef.current) {
      mapRef.current.flyTo([outlet.lat, outlet.lng], 15, {
        duration: 1.2,
      });
    }
  };

  const getWhatsAppLink = (outletName) => {
    const text = `Hi KS Bakers, I would like to place an order from your ${outletName} branch.`;
    return `https://wa.me/919010111144?text=${encodeURIComponent(text)}`;
  };

  return (
    <section className="map-section" id="outlets">
      <div className="map-section-header container">
        <h2 className="map-section-title">Our Outlets</h2>
        <p className="map-section-subtitle">
          Find your nearest KS Bakers location in Hyderabad, check delivery distances, and order fresh delights!
        </p>
      </div>

      <div className="map-dashboard-container">
        {/* Left Sidebar Pane */}
        <aside className="map-sidebar">
          <div className="map-sidebar-controls">
            <div className="map-search-input-wrapper">
              <svg
                className="map-search-icon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input
                type="text"
                className="map-search-input"
                placeholder="Search by area or landmark..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <button
              onClick={requestUserLocation}
              disabled={distanceLoading}
              className={`map-location-btn ${distanceLoading ? 'loading' : ''}`}
            >
              <span>📍</span>
              {distanceLoading ? 'Locating...' : 'Find Nearest Outlet'}
            </button>
          </div>

          <div className="map-outlets-list">
            {filteredAndSortedOutlets.length === 0 ? (
              <div className="map-no-results">
                <p>No outlets found matching "{searchQuery}"</p>
              </div>
            ) : (
              filteredAndSortedOutlets.map((outlet) => {
                const isSelected = selectedOutletId === outlet.id;
                return (
                  <div
                    key={outlet.id}
                    id={`outlet-card-${outlet.id}`}
                    className={`outlet-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => handleCardClick(outlet)}
                  >
                    <div className="outlet-card-header">
                      <h3 className="outlet-card-title">{outlet.name}</h3>
                      {outlet.distance !== null ? (
                        <span className="outlet-card-distance">
                          🛵 {outlet.distance.toFixed(1)} km
                        </span>
                      ) : (
                        <span
                          className="outlet-card-distance calc-cta"
                          title="Click Find Nearest to show distance"
                          onClick={(e) => {
                            e.stopPropagation();
                            requestUserLocation();
                          }}
                        >
                          Calculate Distance
                        </span>
                      )}
                    </div>

                    <p className="outlet-card-landmark">📍 Landmark: {outlet.landmark}</p>
                    <p className="outlet-card-address">{outlet.address}</p>

                    <div className="outlet-card-info-row">
                      <div className="outlet-card-info-item">
                        <span>⏰</span> {outlet.timing}
                      </div>
                      <div className="outlet-card-info-item">
                        <span>📞</span> {outlet.phone}
                      </div>
                    </div>

                    {/* Accordion actions that open on hover or selection */}
                    <div className="outlet-card-actions">
                      <a
                        href="https://ksbakersprivatelimited.dotpe.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="outlet-btn outlet-btn-primary"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Order Online
                      </a>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${outlet.lat},${outlet.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="outlet-btn outlet-btn-secondary"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Directions
                      </a>
                      <a
                        href={getWhatsAppLink(outlet.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="outlet-btn outlet-btn-third"
                        onClick={(e) => e.stopPropagation()}
                      >
                        💬 Order via WhatsApp
                      </a>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </aside>

        {/* Right Map Pane */}
        <div className="map-leaflet-wrapper">
          <div id="map-leaflet-element" className="map-leaflet-element"></div>
        </div>
      </div>

      {/* Bottom Separator Wave */}
      <div className="map-wave-separator">
        <svg
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="80"
          viewBox="0 0 1600 167"
          className="map-wave-svg"
        >
          <path
            fill="var(--white)"
            d="M-3,167V37.992c179.806,29.856,459.764,49.4,775.849,50.474-0.023.017-.048,0.032-0.071,0.049a3.194,3.194,0,0,1,.518-0.048h0.3c1.793,0.051,6.348,1,11.71,8.4,3.966,5.471,13.639,22.5,15.031,35.068,1.612-12.431,11.482-33.163,17.536-38.408,0,0,1.74-3.94,10.021-5.01,0.106-.014.2-0.031,0.288-0.05,314.97-1.085,594.02-20.509,773.82-50.2V167H-3Z"
          />
        </svg>
      </div>
    </section>
  );
}
