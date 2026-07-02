"use client";

import { GoogleMap, MarkerF, CircleF, useJsApiLoader } from "@react-google-maps/api";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { serviceAreas } from "@/lib/data";

const center = { lat: 33.78, lng: -117.95 };

export function ServiceAreaMap() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const { isLoaded } = useJsApiLoader({
    id: "autofix-google-map",
    googleMapsApiKey: apiKey || "missing",
  });

  if (!apiKey || !isLoaded) {
    return <MapFallback />;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="h-[440px] overflow-hidden rounded-[8px] border border-slate-200 shadow-xl">
        <GoogleMap
          center={center}
          zoom={9}
          mapContainerClassName="h-full w-full"
          options={{
            disableDefaultUI: true,
            zoomControl: true,
            styles: [
              { featureType: "poi", stylers: [{ visibility: "off" }] },
              { featureType: "water", stylers: [{ color: "#dbeafe" }] },
              { featureType: "road", stylers: [{ color: "#ffffff" }] },
            ],
          }}
        >
          <CircleF
            center={center}
            radius={76000}
            options={{
              fillColor: "#1570ef",
              fillOpacity: 0.12,
              strokeColor: "#1570ef",
              strokeOpacity: 0.5,
              strokeWeight: 2,
            }}
          />
          {serviceAreas.map((area) => (
            <MarkerF key={area.slug} position={area.coords} title={area.name} />
          ))}
        </GoogleMap>
      </div>
      <AreaList />
    </div>
  );
}

function MapFallback() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="relative min-h-[440px] overflow-hidden rounded-[8px] border border-blue-100 bg-[radial-gradient(circle_at_35%_35%,#dbeafe,transparent_14rem),linear-gradient(135deg,#ffffff,#eef4ff)] shadow-xl">
        <div className="absolute left-[32%] top-[30%] h-48 w-64 rounded-[48%] border-2 border-blue-500/45 bg-blue-500/10" />
        <div className="absolute left-[42%] top-[48%] h-36 w-52 rounded-[48%] border-2 border-red-500/35 bg-red-500/10" />
        {serviceAreas.map((area, index) => (
          <div
            key={area.slug}
            className="absolute flex items-center gap-1 rounded-full bg-white/90 px-3 py-2 text-xs font-black text-slate-800 shadow"
            style={{ left: `${18 + ((index * 11) % 55)}%`, top: `${18 + ((index * 17) % 58)}%` }}
          >
            <MapPin size={14} className="text-blue-700" />
            {area.name}
          </div>
        ))}
        <div className="absolute bottom-5 left-5 right-5 rounded-[8px] bg-white/90 p-4 text-sm font-semibold text-slate-700 shadow-lg backdrop-blur">
          Mobile and shop repair coverage is available across Orange County, Los Angeles County, select Inland Empire areas, and nearby Southern California communities.
        </div>
      </div>
      <AreaList />
    </div>
  );
}

function AreaList() {
  return (
    <div className="mesh-card p-5">
      <h3 className="text-2xl font-black text-slate-950">Southern California coverage</h3>
      <p className="mt-2 text-slate-600">Mobile repair dispatch across core Orange County and nearby markets.</p>
      <div className="mt-5 grid gap-2">
        {serviceAreas.map((area) => (
          <Link key={area.slug} href={`/service-areas/${area.slug}`} className="flex items-center justify-between rounded-[8px] border border-slate-100 bg-white px-4 py-3 font-bold text-slate-800 transition hover:border-blue-200 hover:text-blue-700">
            {area.name}
            <span aria-hidden="true">-&gt;</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
