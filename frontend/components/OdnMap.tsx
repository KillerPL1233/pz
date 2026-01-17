"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

// Ten import jest po to, żeby TypeScript widział typy Leaflet (Marker/Popup)
import type { LatLngExpression } from "leaflet";

export type ODN = {
  id: number;
  name: string;
  city: string;
  address?: string;
  phone?: string;
  email?: string;
  website?: string;
  latitude?: number | string | null;
  longitude?: number | string | null;
};

// Fix ikonek Leaflet w Next (brak lokalnych assetów z node_modules)
const DefaultIcon = L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown };
if (DefaultIcon._getIconUrl) {
  // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
  delete (L.Icon.Default.prototype as any)._getIconUrl;

  L.Icon.Default.mergeOptions({
    iconRetinaUrl:
      "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  });
}

function toNum(v: unknown): number | null {
  if (v === null || v === undefined) return null;
  const n = typeof v === "string" ? Number(v) : (v as number);
  return Number.isFinite(n) ? n : null;
}

export default function OdnMap({ items }: { items: ODN[] }) {
  const points = items
    .map((x) => ({
      ...x,
      lat: toNum(x.latitude),
      lng: toNum(x.longitude),
    }))
    .filter((x) => x.lat !== null && x.lng !== null) as Array<
    ODN & { lat: number; lng: number }
  >;

  const defaultCenter: LatLngExpression = [52.069, 19.48]; // PL

  const center: LatLngExpression =
    points.length > 0
      ? ([
          points.reduce((a, p) => a + p.lat, 0) / points.length,
          points.reduce((a, p) => a + p.lng, 0) / points.length,
        ] as LatLngExpression)
      : defaultCenter;

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:p-6">
      <header className="mb-3">
        <h2 className="text-sm font-semibold text-slate-900">Mapa ODN</h2>
        <p className="text-xs text-slate-500">
          Pinezki generowane są z tych samych danych co lista.
        </p>
      </header>

      <div className="h-[520px] w-full overflow-hidden rounded-xl border border-slate-200">
        <MapContainer
          center={center}
          zoom={6}
          scrollWheelZoom
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution="&copy; OpenStreetMap"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {points.map((odn) => (
            <Marker key={odn.id} position={[odn.lat, odn.lng]}>
              <Popup>
                <div style={{ display: "grid", gap: 4 }}>
                  <div style={{ fontWeight: 600 }}>{odn.name}</div>
                  <div style={{ fontSize: 12 }}>
                    {odn.city}
                    {odn.address ? `, ${odn.address}` : ""}
                  </div>
                  {odn.website ? (
                    <a
                      href={odn.website}
                      target="_blank"
                      rel="noreferrer"
                      style={{ fontSize: 12 }}
                    >
                      Strona WWW
                    </a>
                  ) : null}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {points.length === 0 ? (
        <p className="mt-3 text-xs text-slate-500">
          Brak współrzędnych (latitude/longitude) w danych ODN — dodaj je w bazie,
          aby zobaczyć pinezki.
        </p>
      ) : null}
    </section>
  );
}
