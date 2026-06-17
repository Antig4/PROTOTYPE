import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { SuperAdminPortal } from './components/SuperAdminPortal';
import { CitizenPortal } from './components/CitizenPortal';
import { BCPOPortal } from './components/BCPOPortal';

export interface CitizenReport {
  id: string;
  reporter: string;
  contact: string;
  category: string;
  desc: string;
  location: string;
  coords: string;
  status: string;
  priority: string;
  date: string;
  time: string;
  station: string;
  zone: string;
  x: number;
  y: number;
  isNew: boolean;
}

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<string>('sa_monitoring');

  // Initial mock reports matching the prompt's specifications
  const [citizenReports, setCitizenReports] = useState<CitizenReport[]>([
    {
      id: 'BCR-2026-1082',
      reporter: 'Maria Santos',
      contact: '0915-111-2222',
      category: 'Theft/Robbery',
      desc: 'Bicycle stolen from Rosales Ave sidewalk.',
      location: 'J. Rosales Ave',
      coords: '8.9475, 125.5432',
      status: 'Under Validation',
      priority: 'High',
      date: '2026-06-17',
      time: '13:45',
      station: 'BCPO Main Station',
      zone: 'Zone 1',
      x: 260,
      y: 175,
      isNew: false
    },
    {
      id: 'BCR-2026-1081',
      reporter: 'Juan dela Cruz',
      contact: '0916-222-3333',
      category: 'Physical Violence',
      desc: 'Altercation between two delivery riders.',
      location: 'Robinsons Place',
      coords: '8.9410, 125.5312',
      status: 'Verified',
      priority: 'High',
      date: '2026-06-17',
      time: '13:10',
      station: 'PS-1 Libertad Station',
      zone: 'Libertad',
      x: 140,
      y: 280,
      isNew: false
    },
    {
      id: 'BCR-2026-1080',
      reporter: 'Ana Reyes',
      contact: '0917-333-4444',
      category: 'Suspicious Activities',
      desc: 'Unattended backpack left near the fence.',
      location: 'Butuan City National HS',
      coords: '8.9485, 125.5420',
      status: 'Submitted',
      priority: 'Medium',
      date: '2026-06-17',
      time: '12:50',
      station: 'BCPO Main Station',
      zone: 'Zone 2',
      x: 320,
      y: 220,
      isNew: false
    },
    {
      id: 'BCR-2026-1079',
      reporter: 'Pedro Lim',
      contact: '0918-444-5555',
      category: 'Vehicular',
      desc: 'Two-car collision blocking the lane.',
      location: 'Agusan River Bridge',
      coords: '8.9550, 125.5580',
      status: 'Dispatched',
      priority: 'High',
      date: '2026-06-17',
      time: '12:15',
      station: 'PS-2 Baan Station',
      zone: 'Baan',
      x: 440,
      y: 200,
      isNew: false
    },
    {
      id: 'BCR-2026-1078',
      reporter: 'Rosa Cruz',
      contact: '0919-555-6666',
      category: 'Missing Persons',
      desc: 'Elderly lady with dementia went missing.',
      location: 'Pamilihang Bayan',
      coords: '8.9350, 125.5480',
      status: 'Verified',
      priority: 'Critical',
      date: '2026-06-17',
      time: '11:40',
      station: 'PS-3 Mahogany Station',
      zone: 'Mahogany',
      x: 380,
      y: 360,
      isNew: false
    },
    {
      id: 'BCR-2026-1077',
      reporter: 'Carlos Tan',
      contact: '0920-666-7777',
      category: 'Illegal',
      desc: 'Street vendor selling prohibited items.',
      location: 'San Jose St',
      coords: '8.9425, 125.5350',
      status: 'Resolved',
      priority: 'High',
      date: '2026-06-17',
      time: '10:30',
      station: 'PS-1 Libertad Station',
      zone: 'Libertad',
      x: 320,
      y: 220,
      isNew: false
    },
    {
      id: 'BCR-2026-1076',
      reporter: 'Luisa Beltran',
      contact: '0921-777-8888',
      category: 'Disturbances',
      desc: 'Loud party in residential zone after hours.',
      location: 'Purok 7 Baan',
      coords: '8.9580, 125.5610',
      status: 'Closed',
      priority: 'Low',
      date: '2026-06-17',
      time: '09:15',
      station: 'PS-2 Baan Station',
      zone: 'Baan',
      x: 480,
      y: 220,
      isNew: false
    }
  ]);

  // Handle citizen submits a new report via CitizenPortal mockup
  const handleReportSubmitted = (newReport: CitizenReport) => {
    setCitizenReports(prev => [newReport, ...prev]);
  };

  // Mark citizen report as seen
  const handleMarkSeen = (id: string) => {
    setCitizenReports(prev => prev.map(r => r.id === id ? { ...r, isNew: false } : r));
  };

  // Update report details (e.g. status change, priority change)
  const handleUpdateReport = (id: string, updatedFields: Partial<CitizenReport>) => {
    setCitizenReports(prev => prev.map(r => r.id === id ? { ...r, ...updatedFields } : r));
  };

  // Delete/Purge report
  const handleDeleteReport = (id: string) => {
    setCitizenReports(prev => prev.filter(r => r.id !== id));
  };

  // Calculate new citizen reports count for Sidebar notification badges
  const newCitizenReportsCount = citizenReports.filter(r => r.isNew).length;

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar Navigation */}
      <Sidebar 
        activeView={activeView} 
        onViewChange={(view) => setActiveView(view)} 
        newCitizenReportsCount={newCitizenReportsCount}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {activeView.startsWith('sa_') && (
          <SuperAdminPortal 
            initialModule={activeView}
            onModuleChange={(tabId) => setActiveView(tabId)}
            citizenReports={citizenReports}
          />
        )}
        {activeView === 'citizen_portal' && (
          <CitizenPortal 
            onReportSubmitted={handleReportSubmitted}
          />
        )}
        {activeView === 'bcpo_portal' && (
          <BCPOPortal 
            citizenReports={citizenReports}
            onMarkSeen={handleMarkSeen}
            onUpdateReport={handleUpdateReport}
            onDeleteReport={handleDeleteReport}
          />
        )}
      </main>
    </div>
  );
};

export default App;
