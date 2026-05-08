"use client"

import React, { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || '';

interface MapViewProps {
  center: [number, number];
  zoom?: number;
  markers?: Array<{ lat: number; lon: number; type: 'user' | 'partner' | 'store' }>;
}

export default function MapView({ center, zoom = 12, markers = [] }: MapViewProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (map.current) return;
    if (mapContainer.current) {
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/light-v11',
        center: center,
        zoom: zoom,
      });
    }
  }, [center, zoom]);

  useEffect(() => {
    if (!map.current) return;

    // Clear existing markers if any (simplified for now)
    markers.forEach(m => {
      const el = document.createElement('div');
      el.className = `w-6 h-6 rounded-full border-2 border-white shadow-md ${
        m.type === 'user' ? 'bg-blue-500' : m.type === 'partner' ? 'bg-green-500' : 'bg-red-500'
      }`;

      new mapboxgl.Marker(el)
        .setLngLat([m.lon, m.lat])
        .addTo(map.current!);
    });
  }, [markers]);

  return <div ref={mapContainer} className="w-full h-full rounded-3xl overflow-hidden" />;
}
