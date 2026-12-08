
import {
    MapContainer,
    TileLayer,
    CircleMarker,
    Popup
} from "react-leaflet";

function PropertyMap({ latitude, longitude, title, location }) {

    const lat = Number(latitude);
    const lng = Number(longitude);

    if (
        latitude == null ||
        longitude == null ||
        !Number.isFinite(lat) ||
        !Number.isFinite(lng) ||
        lat < -90 ||
        lat > 90 ||
        lng < -180 ||
        lng > 180
    ) {
        return (
            <p className="map-unavailable">
                Map location is not available for this property.
            </p>
        );
    }

    return (
        <div className="property-map-wrapper">

            <h2>Property Location</h2>

            <MapContainer
                center={[lat, lng]}
                zoom={14}
                scrollWheelZoom={false}
                className="property-map"
            >

                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <CircleMarker
                    center={[lat, lng]}
                    radius={10}
                    pathOptions={{
                        color: "#984C36",
                        fillColor: "#B7654A",
                        fillOpacity: 0.9
                    }}
                >
                    <Popup>
                        <strong>{title}</strong>
                        <br />
                        {location}
                    </Popup>
                </CircleMarker>

            </MapContainer>

        </div>
    );
}

export default PropertyMap;