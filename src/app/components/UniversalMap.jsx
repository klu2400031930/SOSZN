import { MapContainer, TileLayer, Marker, Popup, useMap, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useState } from 'react';
import L from 'leaflet';

// Fix Leaflet Default Icon Issue
// Moved inside component to avoid build/runtime crashes


// Sub-component to handle map center updates
function MapUpdater({ center }) {
    const map = useMap();
    useEffect(() => {
        if (center) map.flyTo(center, map.getZoom());
    }, [center, map]);
    return null;
}

export default function UniversalMap({ center, zoom = 13, markers = [], showUserLocation = false, className }) {
    const [userLoc, setUserLoc] = useState(null);

    useEffect(() => {
        // Safe Icon Fix
        try {
            delete L.Icon.Default.prototype._getIconUrl;
            L.Icon.Default.mergeOptions({
                iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
                iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
                shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
            });
        } catch (e) {
            console.warn("Leaflet icon fix failed", e);
        }

        if (showUserLocation && navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const { latitude, longitude } = pos.coords;
                    setUserLoc([latitude, longitude]);
                },
                (err) => console.error("Location access denied", err)
            );
        }
    }, [showUserLocation]);

    const activeCenter = userLoc || center || [51.505, -0.09]; // Default to London if nothing

    return (
        <MapContainer
            center={activeCenter}
            zoom={zoom}
            scrollWheelZoom={true}
            className={`w-full h-full rounded-xl z-0 ${className}`}
            style={{ height: '100%', minHeight: '400px' }}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            />

            <MapUpdater center={activeCenter} />

            {userLoc && (
                <>
                    <Marker position={userLoc}>
                        <Popup>You are here</Popup>
                    </Marker>
                    <Circle center={userLoc} radius={500} pathOptions={{ fillColor: 'blue', fillOpacity: 0.1, color: 'blue' }} />
                </>
            )}

            {markers.map((marker, idx) => (
                <Marker key={idx} position={marker.position}>
                    <Popup>
                        <div className="font-semibold">{marker.title}</div>
                        <div className="text-sm">{marker.description}</div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
}
