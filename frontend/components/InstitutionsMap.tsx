"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { LatLngExpression } from "leaflet";
import L from "leaflet";

const markerIcon = new L.Icon({
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});


const kuratoriaCoordinates: Record<string, [number, number]> = {
    "Białystok": [53.1325, 23.1688],
    "Bydgoszcz": [53.1235, 18.0084],
    "Gdańsk": [54.3520, 18.6466],
    "Gorzów Wielkopolski": [52.7368, 15.2288],
    "Katowice": [50.2649, 19.0238],
    "Kielce": [50.8661, 20.6286],
    "Kraków": [50.0647, 19.9450],
    "Lublin": [51.2465, 22.5684],
    "Łódź": [51.7592, 19.4560],
    "Olsztyn": [53.7784, 20.4801],
    "Opole": [50.6751, 17.9213],
    "Poznań": [52.4064, 16.9252],
    "Rzeszów": [50.0412, 21.9991],
    "Szczecin": [53.4285, 14.5528],
    "Toruń": [53.0138, 18.5984],
    "Warszawa": [52.2370, 21.0175],
    "Wrocław": [51.1079, 17.0385],
    "Zielona Góra": [51.9356, 15.5062],
};

export default function InstitutionsMap() {
  return (
    <div style={{ height: "500px", width: "100%" }}>
      <MapContainer
        center={[52.237049, 21.017532] as LatLngExpression} // Warszawa
        zoom={6}
        scrollWheelZoom={true}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
/>

{Object.entries(kuratoriaCoordinates).map(([city, coords]) => (
    <Marker
        key={city}
        position={coords}
        icon={markerIcon}
    >
        <Popup>
            <strong>Kuratorium Oświaty</strong>
            <br />
            {city}
        </Popup>
    </Marker>
))}


      </MapContainer>
    </div>
  );
}
