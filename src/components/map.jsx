import GoogleMapReact from "google-map-react";
import LocationMarker from "./locationMarker.jsx";

const Map = ({ 
    eventData, 
    center = { lat: 42.3265, lng: -122.8756 }, 
    zoom = 6 
}) => {
    // Safety check: if eventData is undefined, return null to prevent mapping error
    if (!eventData) return null;

    const markers = eventData.map(ev => {
        // ID 8 is for Wildfires
        // Safety check: ensure geometries array exists and has at least one coordinate
        if (ev.categories[0].id === 8 && ev.geometries && ev.geometries.length > 0) {
            return (
                <LocationMarker 
                    key={ev.id} 
                    lat={ev.geometries[0].coordinates[1]} 
                    lng={ev.geometries[0].coordinates[0]} 
                />
            );
        }
        return null;
    });

    return (
        <div className="map">
            <GoogleMapReact
                bootstrapURLKeys={{ key: import.meta.env.VITE_GOOGLE_MAPS_API_KEY }}
                defaultCenter={center}
                defaultZoom={zoom}
            >
                {markers}
            </GoogleMapReact>
        </div>
    );
};

export default Map;