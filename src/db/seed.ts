import db from './schema.ts';

export function seed() {
  const checkZones = db.prepare('SELECT count(*) as count FROM zones').get() as { count: number };
  
  if (checkZones.count === 0) {
    // Seed Zones (Simplified GeoJSON for testing)
    const zones = [
      {
        name: 'شمال غزة',
        type: 'occupied',
        geometry: JSON.stringify({
          type: 'Polygon',
          coordinates: [[[34.45, 31.55], [34.55, 31.55], [34.55, 31.65], [34.45, 31.65], [34.45, 31.55]]]
        }),
        area: 50.5,
        color: '#ef4444'
      },
      {
        name: 'المنطقة الوسطى',
        type: 'safe',
        geometry: JSON.stringify({
          type: 'Polygon',
          coordinates: [[[34.35, 31.35], [34.45, 31.35], [34.45, 31.45], [34.35, 31.45], [34.35, 31.35]]]
        }),
        area: 30.2,
        color: '#22c55e'
      },
      {
        name: 'حارة حريك - الضاحية',
        type: 'contested',
        geometry: JSON.stringify({
          type: 'Polygon',
          coordinates: [[[35.48, 33.85], [35.52, 33.85], [35.52, 33.88], [35.48, 33.88], [35.48, 33.85]]]
        }),
        area: 5.1,
        color: '#f59e0b'
      }
    ];

    const insertZone = db.prepare('INSERT INTO zones (name, type, geometry, area, color) VALUES (?, ?, ?, ?, ?)');
    zones.forEach(z => insertZone.run(z.name, z.type, z.geometry, z.area, z.color));

    // Seed Martyrs
    const martyrs = [
      { name: 'محمد أحمد', age: 25, gender: 'male', region: 'غزة', death_date: '2024-03-01', details: 'استهداف في حي الرمال' },
      { name: 'فاطمة علي', age: 12, gender: 'female', region: 'خان يونس', death_date: '2024-03-02', details: 'قصف منزل' },
      { name: 'حسن محمود', age: 45, gender: 'male', region: 'الضاحية الجنوبية', death_date: '2024-03-03', details: 'غارة جوية' }
    ];

    const insertMartyr = db.prepare('INSERT INTO martyrs (name, age, gender, region, death_date, details) VALUES (?, ?, ?, ?, ?, ?)');
    martyrs.forEach(m => insertMartyr.run(m.name, m.age, m.gender, m.region, m.death_date, m.details));

    // Seed Events
    const events = [
      { title: 'قصف برج سكني', type: 'bombing', location: JSON.stringify({ type: 'Point', coordinates: [34.45, 31.52] }), timestamp: '2024-03-03 10:00:00', description: 'تدمير كلي للبرج' },
      { title: 'اشتباكات عنيفة', type: 'clash', location: JSON.stringify({ type: 'Point', coordinates: [34.48, 31.55] }), timestamp: '2024-03-03 14:30:00', description: 'اشتباكات في محور الشمال' }
    ];

    const insertEvent = db.prepare('INSERT INTO events (title, type, location, timestamp, description) VALUES (?, ?, ?, ?, ?)');
    events.forEach(e => insertEvent.run(e.title, e.type, e.location, e.timestamp, e.description));

    console.log('Database seeded successfully.');
  }
}
