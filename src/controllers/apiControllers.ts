import db from '../db/schema.ts';

export const PublicController = {
  getZones: (req: any, res: any) => {
    try {
      const zones = db.prepare('SELECT * FROM zones').all();
      res.json(zones.map((z: any) => ({ ...z, geometry: JSON.parse(z.geometry) })));
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch zones' });
    }
  },

  getMartyrs: (req: any, res: any) => {
    const { search } = req.query;
    try {
      let query = 'SELECT * FROM martyrs';
      const params = [];
      if (search) {
        query += ' WHERE name LIKE ? OR region LIKE ?';
        params.push(`%${search}%`, `%${search}%`);
      }
      const martyrs = db.prepare(query).all(...params);
      res.json(martyrs);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch martyrs' });
    }
  },

  getEvents: (req: any, res: any) => {
    try {
      const events = db.prepare('SELECT * FROM events').all();
      res.json(events.map((e: any) => ({ ...e, location: JSON.parse(e.location) })));
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch events' });
    }
  },

  getStats: (req: any, res: any) => {
    try {
      const totalMartyrs = db.prepare('SELECT count(*) as count FROM martyrs').get() as any;
      const children = db.prepare('SELECT count(*) as count FROM martyrs WHERE age < 18').get() as any;
      const women = db.prepare('SELECT count(*) as count FROM martyrs WHERE gender = "female"').get() as any;
      const regions = db.prepare('SELECT region, count(*) as count FROM martyrs GROUP BY region').all();
      
      // New stats for charts
      const eventsByType = db.prepare('SELECT type as name, count(*) as value FROM events GROUP BY type').all();
      const martyrsByDate = db.prepare('SELECT death_date as date, count(*) as count FROM martyrs GROUP BY death_date ORDER BY death_date ASC LIMIT 30').all();

      res.json({
        total: totalMartyrs.count,
        children: children.count,
        women: women.count,
        regions,
        eventsByType,
        martyrsByDate
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch stats' });
    }
  },

  getDonationStats: (req: any, res: any) => {
    try {
      const stats = db.prepare('SELECT SUM(amount) as totalAmount, COUNT(*) as totalCount FROM donations WHERE status = "completed"').get() as any;
      res.json({
        totalAmount: stats.totalAmount || 0,
        totalCount: stats.totalCount || 0
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch donation stats' });
    }
  },

  createDonation: (req: any, res: any) => {
    const { donor_name, amount, message } = req.body;
    try {
      const info = db.prepare('INSERT INTO donations (donor_name, amount, message) VALUES (?, ?, ?)')
        .run(donor_name, amount, message);
      res.status(201).json({ id: info.lastInsertRowid });
    } catch (error) {
      res.status(500).json({ error: 'Failed to process donation' });
    }
  }
};

export const AdminController = {
  getDonations: (req: any, res: any) => {
    try {
      const donations = db.prepare('SELECT * FROM donations ORDER BY created_at DESC').all();
      res.json(donations);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch donations' });
    }
  },
  
  updateDonationStatus: (req: any, res: any) => {
    const { id } = req.params;
    const { status } = req.body;
    try {
      db.prepare('UPDATE donations SET status = ? WHERE id = ?').run(status, id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: 'Failed to update donation' });
    }
  },
  createZone: (req: any, res: any) => {
    const { name, type, geometry, area, color } = req.body;
    try {
      const info = db.prepare('INSERT INTO zones (name, type, geometry, area, color) VALUES (?, ?, ?, ?, ?)')
        .run(name, type, JSON.stringify(geometry), area, color);
      res.status(201).json({ id: info.lastInsertRowid });
    } catch (error) {
      res.status(500).json({ error: 'Failed to create zone' });
    }
  },

  createMartyr: (req: any, res: any) => {
    const { name, age, gender, region, death_date, details } = req.body;
    try {
      const info = db.prepare('INSERT INTO martyrs (name, age, gender, region, death_date, details) VALUES (?, ?, ?, ?, ?, ?)')
        .run(name, age, gender, region, death_date, details);
      res.status(201).json({ id: info.lastInsertRowid });
    } catch (error) {
      res.status(500).json({ error: 'Failed to create martyr' });
    }
  },

  createEvent: (req: any, res: any) => {
    const { title, type, location, timestamp, description } = req.body;
    try {
      const info = db.prepare('INSERT INTO events (title, type, location, timestamp, description) VALUES (?, ?, ?, ?, ?)')
        .run(title, type, JSON.stringify(location), timestamp, description);
      res.status(201).json({ id: info.lastInsertRowid });
    } catch (error) {
      res.status(500).json({ error: 'Failed to create event' });
    }
  }
};
