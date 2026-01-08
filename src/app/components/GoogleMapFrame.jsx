import { useEffect, useState } from 'react';

export default function GoogleMapFrame({ center = [12.9716, 77.5946], zoom = 14, showUserLocation = false, className }) {
    const [activeCenter, setActiveCenter] = useState(center);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (showUserLocation && navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    setActiveCenter([pos.coords.latitude, pos.coords.longitude]);
                    setLoading(false);
                },
                (err) => {
                    console.error("Location access denied", err);
                    setLoading(false);
                }
            );
        } else {
            setLoading(false);
        }
    }, [showUserLocation]);

    // Construct Google Maps Embed URL
    // q=lat,lng places a marker at that spot
    const mapUrl = `https://maps.google.com/maps?q=${activeCenter[0]},${activeCenter[1]}&z=${zoom}&output=embed`;

    return (
        <div className={`relative w-full h-full bg-slate-100 overflow-hidden rounded-xl ${className}`}>
            {loading && (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-100 z-10 text-slate-500">
                    Loading Google Maps...
                </div>
            )}
            <iframe
                width="100%"
                height="100%"
                frameBorder="0"
                scrolling="no"
                marginHeight="0"
                marginWidth="0"
                src={mapUrl}
                title="Google Maps Live"
                className="w-full h-full"
                allowFullScreen
            ></iframe>
        </div>
    );
}
