import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Polygon, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';

// Fix Leaflet marker icons by using CDN or local paths if needed
// For now, we'll use the default Leaflet behavior but handle the icon assignment carefully
import 'leaflet/dist/leaflet.css';

// We'll define the icon manually to avoid import issues
const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function MapView() {
  const [zones, setZones] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [zonesRes, eventsRes] = await Promise.all([
          fetch('/api/v1/public/zones'),
          fetch('/api/v1/public/events')
        ]);
        const zonesData = await zonesRes.json();
        const eventsData = await eventsRes.json();
        setZones(zonesData);
        setEvents(eventsData);
      } catch (error) {
        console.error('Error fetching map data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="h-[600px] flex items-center justify-center bg-white rounded-2xl shadow-sm border border-slate-100">جاري تحميل الخريطة...</div>;

  return (
    <div className="h-[calc(100vh-180px)] w-full bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden relative">
      <MapContainer 
        center={[31.4, 34.4]} 
        zoom={11} 
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {zones.map((zone) => (
          <Polygon
            key={zone.id}
            positions={zone.geometry.coordinates[0].map((coord: any) => [coord[1], coord[0]])}
            pathOptions={{ 
              color: zone.color || '#ef4444', 
              fillColor: zone.color || '#ef4444', 
              fillOpacity: 0.3 
            }}
          >
            <Popup>
              <div className="text-right font-sans">
                <h3 className="font-bold text-lg">{zone.name}</h3>
                <p className="text-sm text-slate-600">المساحة: {zone.area} كم²</p>
                <div className={`mt-2 inline-block px-2 py-1 rounded text-xs text-white ${
                  zone.type === 'occupied' ? 'bg-red-500' : 
                  zone.type === 'safe' ? 'bg-green-500' : 'bg-amber-500'
                }`}>
                  {zone.type === 'occupied' ? 'منطقة سيطرة' : 
                   zone.type === 'safe' ? 'منطقة آمنة' : 'منطقة اشتباك'}
                </div>
              </div>
            </Popup>
          </Polygon>
        ))}

        {events.map((event) => (
          <Marker 
            key={event.id} 
            position={[event.location.coordinates[1], event.location.coordinates[0]]}
          >
            <Popup>
              <div className="text-right font-sans">
                <h3 className="font-bold">{event.title}</h3>
                <p className="text-xs text-slate-500">{event.timestamp}</p>
                <p className="mt-1 text-sm">{event.description}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Legend */}
      <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur p-4 rounded-xl shadow-lg border border-slate-200 z-[1000] space-y-2">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">دليل الخريطة</h4>
        <div className="flex items-center gap-2 text-sm">
          <div className="w-3 h-3 rounded-full bg-red-500 opacity-50" />
          <span>مناطق سيطرة</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <div className="w-3 h-3 rounded-full bg-green-500 opacity-50" />
          <span>مناطق آمنة</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <div className="w-3 h-3 rounded-full bg-amber-500 opacity-50" />
          <span>مناطق اشتباك</span>
        </div>
      </div>
    </div>
  );
}
