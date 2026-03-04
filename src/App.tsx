import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout.tsx';
import AdminLayout from './layouts/AdminLayout.tsx';

// Public Pages
import Home from './pages/Home.tsx';
import InteractiveMap from './pages/InteractiveMap.tsx';
import MartyrsRegistry from './pages/MartyrsRegistry.tsx';
import DetailedStats from './pages/DetailedStats.tsx';
import EventsTracker from './pages/EventsTracker.tsx';
import Donations from './pages/Donations.tsx';
import Impact from './pages/Impact.tsx';
import About from './pages/About.tsx';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard.tsx';
import ManageMartyrs from './pages/admin/ManageMartyrs.tsx';
import ManageZones from './pages/admin/ManageZones.tsx';
import ManageEvents from './pages/admin/ManageEvents.tsx';
import ManageDonations from './pages/admin/ManageDonations.tsx';
import ManageFeedback from './pages/admin/ManageFeedback.tsx';
import Settings from './pages/admin/Settings.tsx';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
        <Route path="/map" element={<PublicLayout><InteractiveMap /></PublicLayout>} />
        <Route path="/martyrs" element={<PublicLayout><MartyrsRegistry /></PublicLayout>} />
        <Route path="/stats" element={<PublicLayout><DetailedStats /></PublicLayout>} />
        <Route path="/events" element={<PublicLayout><EventsTracker /></PublicLayout>} />
        <Route path="/donations" element={<PublicLayout><Donations /></PublicLayout>} />
        <Route path="/impact" element={<PublicLayout><Impact /></PublicLayout>} />
        <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout><AdminDashboard /></AdminLayout>} />
        <Route path="/admin/martyrs" element={<AdminLayout><ManageMartyrs /></AdminLayout>} />
        <Route path="/admin/zones" element={<AdminLayout><ManageZones /></AdminLayout>} />
        <Route path="/admin/events" element={<AdminLayout><ManageEvents /></AdminLayout>} />
        <Route path="/admin/donations" element={<AdminLayout><ManageDonations /></AdminLayout>} />
        <Route path="/admin/feedback" element={<AdminLayout><ManageFeedback /></AdminLayout>} />
        <Route path="/admin/settings" element={<AdminLayout><Settings /></AdminLayout>} />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
