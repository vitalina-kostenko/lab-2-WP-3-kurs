import React, { useState } from "react";
import {
    MapContainer,
    TileLayer,
    useMapEvents,
    Marker,
    Popup,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L, { LatLng, LeafletMouseEvent } from "leaflet";
import Typography from '@mui/material/Typography';

import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

interface Coordinates {
    lat: number;
    lng: number;
}

interface LocationTrackerProps {
    setCoords: React.Dispatch<React.SetStateAction<Coordinates>>;
}

function LocationTracker({ setCoords }: LocationTrackerProps) {
    useMapEvents({
        mousemove(e: LeafletMouseEvent) {
            setCoords(e.latlng);
        },
    });
    return null;
}

export default function Exercise1() {
    const [coords, setCoords] = useState<Coordinates>({ lat: 50.45, lng: 30.52 });

    return (
        <Typography>
            <h3>
                Координати: {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}
            </h3>

            <MapContainer
                center={[50.45, 30.52]} // Ця помилка зникне після npm i @types/leaflet
                zoom={13}
                style={{ height: "500px", width: "100%" }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>' //
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <LocationTracker setCoords={setCoords} />

                <Marker position={[coords.lat, coords.lng]}>
                    <Popup>
                        {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}
                    </Popup>
                </Marker>
            </MapContainer>
        </Typography>
    );
}