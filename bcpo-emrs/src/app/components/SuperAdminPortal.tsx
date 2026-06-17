import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, LineChart, Line
} from 'recharts';
import { 
  Activity, Users, Archive, BarChart3, History, 
  TrendingUp, TrendingDown, Eye, Lock, Unlock, Trash2, 
  Search, Plus, Shield, Download, 
  CheckCircle, AlertTriangle, 
  RefreshCw, Sparkles, X
} from 'lucide-react';

interface SuperAdminPortalProps {
  initialModule: string;
  onModuleChange: (module: string) => void;
  citizenReports: any[];
}

export const SuperAdminPortal: React.FC<SuperAdminPortalProps> = ({
  initialModule,
  onModuleChange,
  citizenReports
}) => {
  // Sync the local tab view state with initialModule prop from App.tsx
  const [activeTab, setActiveTab] = useState(initialModule);
  
  useEffect(() => {
    setActiveTab(initialModule);
  }, [initialModule]);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    onModuleChange(tabId);
  };

  // --- MODULE 1: SYSTEM MONITORING STATE ---
  const [liveCounter, setLiveCounter] = useState(1342);
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveCounter(prev => prev + 1);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Static reports for system monitoring
  const staticMockReports = [
    { id: 'BCR-2026-1076', reporter: 'Maria Santos', category: 'Theft/Robbery', station: 'BCPO Main Station', zone: 'Zone 1', priority: 'High', status: 'Under Validation', time: '13:45', isCitizen: false },
    { id: 'BCR-2026-1077', reporter: 'Juan dela Cruz', category: 'Physical Violence', station: 'PS-1 Libertad Station', zone: 'Libertad', priority: 'High', status: 'Verified', time: '13:10', isCitizen: false },
    { id: 'BCR-2026-1078', reporter: 'Ana Reyes', category: 'Suspicious Activities', station: 'BCPO Main Station', zone: 'Zone 2', priority: 'Medium', status: 'Submitted', time: '12:50', isCitizen: false },
    { id: 'BCR-2026-1079', reporter: 'Pedro Lim', category: 'Vehicular Accidents', station: 'PS-2 Baan Station', zone: 'Baan', priority: 'High', status: 'Dispatched', time: '12:15', isCitizen: false },
    { id: 'BCR-2026-1080', reporter: 'Rosa Cruz', category: 'Missing Persons', station: 'PS-3 Mahogany Station', zone: 'Mahogany', priority: 'Critical', status: 'Verified', time: '11:40', isCitizen: false },
    { id: 'BCR-2026-1081', reporter: 'Carlos Tan', category: 'Illegal Activities', station: 'PS-1 Libertad Station', zone: 'Libertad', priority: 'High', status: 'Resolved', time: '10:30', isCitizen: false },
    { id: 'BCR-2026-1082', reporter: 'Luisa Beltran', category: 'Public Disturbances', station: 'PS-2 Baan Station', zone: 'Baan', priority: 'Low', status: 'Closed', time: '09:15', isCitizen: false }
  ];

  // Merge citizen reports + mock reports
  const mergedReportsList = [
    ...citizenReports.map(r => ({ ...r, isCitizen: true })),
    ...staticMockReports
  ];

  // --- MODULE 2: USERS & STATIONS STATE ---
  const [usersSubTab, setUsersSubTab] = useState<'users' | 'stations'>('users');
  
  // Real users state
  const [usersList, setUsersList] = useState([
    { id: 'u-1', name: 'P/Col. Ramos', email: 'ramos@bcpo.gov.ph', role: 'Commander', station: 'BCPO Main Station', access: 'Full', status: 'Active', lastLogin: '10 mins ago' },
    { id: 'u-2', name: 'PO1 Reyes', email: 'reyes.dispatch@bcpo.gov.ph', role: 'Dispatcher', station: 'BCPO Main Station', access: 'Dispatch/Report', status: 'Active', lastLogin: '1 hour ago' },
    { id: 'u-3', name: 'PO2 Garcia', email: 'garcia.field@bcpo.gov.ph', role: 'Field Officer', station: 'PS-1 Libertad Station', access: 'Dispatch/Report', status: 'Active', lastLogin: '2 hours ago' },
    { id: 'u-4', name: 'PO3 Cruz', email: 'cruz.archive@bcpo.gov.ph', role: 'Archivist', station: 'PS-2 Baan Station', access: 'Dispatch/Report', status: 'Inactive', lastLogin: '3 days ago' },
    { id: 'u-5', name: 'Admin Dela Rosa', email: 'delarosa.it@bcpo.gov.ph', role: 'IT Manager', station: 'BCPO Main Station', access: 'Full', status: 'Active', lastLogin: '15 mins ago' },
    { id: 'u-6', name: 'PO4 Lim', email: 'lim.suspended@bcpo.gov.ph', role: 'Field Officer', station: 'PS-3 Mahogany Station', access: 'None', status: 'Suspended', lastLogin: '1 week ago' },
  ]);

  const [selectedUserId, setSelectedUserId] = useState<string | null>('u-1');
  const [userSearch, setUserSearch] = useState('');
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);

  // Add user form
  const [addName, setAddName] = useState('');
  const [addEmail, setAddEmail] = useState('');
  const [addRole, setAddRole] = useState('Field Officer');
  const [addStation, setAddStation] = useState('BCPO Main Station');
  const [addAccess, setAddAccess] = useState('Dispatch/Report');

  // User access toggles
  const [userAccessControl, setUserAccessControl] = useState<Record<string, boolean>>({
    view: true, validate: true, dispatch: true, userMgmt: true, export: false
  });

  const handleToggleUserLock = (id: string) => {
    setUsersList(prev => prev.map(u => {
      if (u.id === id) {
        const nextStatus = u.status === 'Active' ? 'Inactive' : 'Active';
        return { ...u, status: nextStatus };
      }
      return u;
    }));
  };

  const handleDeleteUser = (id: string) => {
    if (confirm('Decommission account of this officer?')) {
      setUsersList(prev => prev.filter(u => u.id !== id));
      if (selectedUserId === id) setSelectedUserId(null);
    }
  };

  const handleAddUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser = {
      id: `u-${Date.now()}`,
      name: addName,
      email: addEmail,
      role: addRole,
      station: addStation,
      access: addAccess,
      status: 'Active',
      lastLogin: 'Never'
    };
    setUsersList(prev => [...prev, newUser]);
    setIsAddUserModalOpen(false);
    setSelectedUserId(newUser.id);
    setAddName('');
    setAddEmail('');
  };

  const selectedUser = usersList.find(u => u.id === selectedUserId);

  // Stations details
  const [selectedStationId, setSelectedStationId] = useState<string | null>('st-1');
  const [stationsList, setStationsList] = useState([
    { id: 'st-1', name: 'BCPO Main Station', cmd: 'P/Col. Ramos', status: 'Operational', personnel: 48, units: '12 / 15', coverage: 'Zone 1, Zone 2, Downtown', phone: '085-342-5216', rate: 94 },
    { id: 'st-2', name: 'PS-1 Libertad Station', cmd: 'Maj. Villanueva', status: 'Operational', personnel: 32, units: '8 / 10', coverage: 'Libertad, Robinsons, Highway West', phone: '085-342-1234', rate: 89 },
    { id: 'st-3', name: 'PS-2 Baan Station', cmd: 'Capt. Torralba', status: 'Limited', personnel: 24, units: '5 / 8', coverage: 'Baan, Agusan River Bridge, Highway East', phone: '085-342-5678', rate: 82 },
    { id: 'st-4', name: 'PS-3 Mahogany Station', cmd: 'Capt. Alcantara', status: 'Operational', personnel: 20, units: '4 / 6', coverage: 'Mahogany, Riverside, Forest South', phone: '085-342-9012', rate: 91 },
  ]);
  const selectedStation = stationsList.find(s => s.id === selectedStationId);

  // --- MODAL / DIALOG & TOAST STATE ---
  const [viewingArchiveCase, setViewingArchiveCase] = useState<any | null>(null);
  const [viewingRosterStation, setViewingRosterStation] = useState<any | null>(null);
  const [editingStation, setEditingStation] = useState<any | null>(null);
  const [downloadingArchiveCase, setDownloadingArchiveCase] = useState<any | null>(null);
  const [exportProgress, setExportProgress] = useState<number | null>(null);
  const [exportTitle, setExportTitle] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showReportPDFModal, setShowReportPDFModal] = useState<any | null>(null);

  // Roster database with state to support full interactivity
  const [rosters, setRosters] = useState<Record<string, Array<{ name: string; rank: string; badge: string; status: string; shift: string }>>>({
    'st-1': [
      { name: 'Sgt. Dela Cruz', rank: 'Police Sergeant', badge: 'PB-2024-8841', status: 'Active Duty', shift: 'Day Shift (06:00 - 14:00)' },
      { name: 'PO3 Alcantara', rank: 'Police Officer III', badge: 'PB-2023-1192', status: 'On Patrol', shift: 'Day Shift (06:00 - 14:00)' },
      { name: 'PO2 Garcia', rank: 'Police Officer II', badge: 'PB-2025-4401', status: 'On Patrol', shift: 'Night Shift (22:00 - 06:00)' },
      { name: 'PO1 Reyes', rank: 'Police Officer I', badge: 'PB-2026-0082', status: 'Active Duty', shift: 'Day Shift (06:00 - 14:00)' },
      { name: 'PO1 Santos', rank: 'Police Officer I', badge: 'PB-2026-1090', status: 'On Leave', shift: 'None' },
    ],
    'st-2': [
      { name: 'Sgt. Villanueva', rank: 'Police Sergeant', badge: 'PB-2022-9012', status: 'Active Duty', shift: 'Day Shift (06:00 - 14:00)' },
      { name: 'PO2 Torralba', rank: 'Police Officer II', badge: 'PB-2024-5541', status: 'On Patrol', shift: 'Swing Shift (14:00 - 22:00)' },
      { name: 'PO1 Lim', rank: 'Police Officer I', badge: 'PB-2026-9041', status: 'Active Duty', shift: 'Swing Shift (14:00 - 22:00)' },
    ],
    'st-3': [
      { name: 'Sgt. Torralba', rank: 'Police Sergeant', badge: 'PB-2021-0021', status: 'Active Duty', shift: 'Day Shift (06:00 - 14:00)' },
      { name: 'PO3 Cruz', rank: 'Police Officer III', badge: 'PB-2023-8822', status: 'On Leave', shift: 'None' },
      { name: 'PO1 Tan', rank: 'Police Officer I', badge: 'PB-2026-1044', status: 'On Patrol', shift: 'Night Shift (22:00 - 06:00)' },
    ],
    'st-4': [
      { name: 'Sgt. Alcantara', rank: 'Police Sergeant', badge: 'PB-2022-1082', status: 'Active Duty', shift: 'Day Shift (06:00 - 14:00)' },
      { name: 'PO2 Ramos', rank: 'Police Officer II', badge: 'PB-2024-0019', status: 'On Patrol', shift: 'Day Shift (06:00 - 14:00)' },
      { name: 'PO1 Beltran', rank: 'Police Officer I', badge: 'PB-2026-3844', status: 'Active Duty', shift: 'Night Shift (22:00 - 06:00)' },
    ]
  });

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const triggerExport = (title: string) => {
    setExportTitle(title);
    setExportProgress(0);
    const interval = setInterval(() => {
      setExportProgress(prev => {
        if (prev === null) return null;
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setExportProgress(null), 1000);
          triggerToast(`${title} exported successfully.`);
          return 100;
        }
        return prev + 20;
      });
    }, 150);
  };

  // --- MODULE 3: INCIDENT ARCHIVE ---
  const [archiveSearch, setArchiveSearch] = useState('');
  const [archiveYear, setArchiveYear] = useState('All');
  const [archiveList, setArchiveList] = useState([
    { id: 'BCR-2026-0998', cat: 'Theft/Robbery', date: '2026-05-12', station: 'BCPO Main Station', res: 'Resolved', retention: '2031-05-12' },
    { id: 'BCR-2026-0854', cat: 'Physical Violence', date: '2026-04-19', station: 'PS-1 Libertad Station', res: 'Resolved', retention: '2031-04-19' },
    { id: 'BCR-2026-0741', cat: 'Vehicular Accidents', date: '2026-03-05', station: 'PS-2 Baan Station', res: 'Resolved', retention: '2031-03-05' },
    { id: 'BCR-2025-4601', cat: 'Suspicious Activities', date: '2025-11-20', station: 'BCPO Main Station', res: 'Closed', retention: '2030-11-20' },
    { id: 'BCR-2025-3920', cat: 'Missing Persons', date: '2025-08-14', station: 'PS-3 Mahogany Station', res: 'Closed', retention: '2030-08-14' },
    { id: 'BCR-2025-2810', cat: 'Illegal Activities', date: '2025-05-30', station: 'PS-1 Libertad Station', res: 'Resolved', retention: '2030-05-30' },
  ]);

  const handleExportArchive = () => {
    triggerExport('Incident Archive Database CSV');
  };

  const handleDeleteArchive = (id: string) => {
    if (confirm('Permanently purge case file ' + id + ' from archive?')) {
      setArchiveList(prev => prev.filter(a => a.id !== id));
    }
  };

  const getArchiveNarrative = (id: string, cat: string) => {
    switch (cat) {
      case 'Theft/Robbery':
        return `Reported pocket-picking and sneak theft at commercial premises. Suspect identified through local street telemetry and apprehended within 10 minutes. Stolen property recovered. Case reference ${id}.`;
      case 'Physical Violence':
        return `Reported domestic dispute and physical altercation in public zone. Immediate tactical unit dispatch. Responders defused the conflict; minor injuries attended to by emergency medical services. Case reference ${id}.`;
      case 'Vehicular Accidents':
        return `Multi-vehicle rear-end collision reported on main highway. Traffic grid locked. Dispatched PS-2 units for traffic routing and tow dispatch. Resolved without fatalities. Case reference ${id}.`;
      case 'Suspicious Activities':
        return `Citizen reports of unidentified group monitoring residential properties. Assigned sector patrol for deterrence. Area declared clear. Case reference ${id}.`;
      case 'Missing Persons':
        return `Report of elderly individual missing from residential area. Located by Station 3 search team at the local park. Reunited safely. Case reference ${id}.`;
      default:
        return `Standard emergency report filed. Validated by dispatch command and handled by sector personnel. Resolution outcome certified. Case reference ${id}.`;
    }
  };

  const filteredArchive = archiveList.filter(a => {
    const matchesSearch = a.id.toLowerCase().includes(archiveSearch.toLowerCase()) || 
                          a.cat.toLowerCase().includes(archiveSearch.toLowerCase()) ||
                          a.station.toLowerCase().includes(archiveSearch.toLowerCase());
    const matchesYear = archiveYear === 'All' || a.date.startsWith(archiveYear);
    return matchesSearch && matchesYear;
  });

  // --- MODULE 4: ANALYTICS & REPORTS STATE ---
  const [reportType, setReportType] = useState('Incident Summary');
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [generatedReportDetails, setGeneratedReportDetails] = useState<{ id: string } | null>(null);

  const handleGenerateReportSubmit = () => {
    setIsGeneratingReport(true);
    setGeneratedReportDetails(null);
    setTimeout(() => {
      setIsGeneratingReport(false);
      setGeneratedReportDetails({ id: `RPT-2026-${Math.floor(100000 + Math.random() * 900000)}` });
    }, 1500);
  };

  // Charts Mock Data
  const monthlyTrendsData = [
    { month: 'Jan', Theft: 15, Violence: 8, Vehicular: 12, Other: 5 },
    { month: 'Feb', Theft: 18, Violence: 10, Vehicular: 15, Other: 7 },
    { month: 'Mar', Theft: 22, Violence: 14, Vehicular: 18, Other: 9 },
    { month: 'Apr', Theft: 25, Violence: 12, Vehicular: 10, Other: 11 },
    { month: 'May', Theft: 30, Violence: 16, Vehicular: 14, Other: 10 },
    { month: 'Jun', Theft: 28, Violence: 15, Vehicular: 13, Other: 8 }
  ];

  const categoryDistributionData = [
    { name: 'Theft/Robbery', value: 35 },
    { name: 'Physical Violence', value: 20 },
    { name: 'Vehicular', value: 25 },
    { name: 'Suspicious', value: 12 },
    { name: 'Other', value: 8 }
  ];
  const COLORS = ['#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6', '#10b981'];

  const dailyIncidentVolumeData = [
    { time: '00:00', count: 4 },
    { time: '04:00', count: 2 },
    { time: '08:00', count: 8 },
    { time: '12:00', count: 15 },
    { time: '16:00', count: 21 },
    { time: '20:00', count: 18 }
  ];

  const validationSuccessData = [
    { date: '06/11', Success: 88, False: 12 },
    { date: '06/12', Success: 92, False: 8 },
    { date: '06/13', Success: 85, False: 15 },
    { date: '06/14', Success: 90, False: 10 },
    { date: '06/15', Success: 94, False: 6 },
    { date: '06/16', Success: 91, False: 9 }
  ];

  const responseTimeData = [
    { name: 'BCPO Main', time: 4.2, target: 5.0 },
    { name: 'PS-1 Libertad', time: 5.8, target: 5.0 },
    { name: 'PS-2 Baan', time: 8.5, target: 5.0 },
    { name: 'PS-3 Mahogany', time: 12.1, target: 10.0 }
  ];



  // --- MODULE 6: AUDIT TRAIL STATE ---
  const [auditFilter, setAuditFilter] = useState('All');
  const [auditSearch, setAuditSearch] = useState('');
  
  const auditLogs = [
    { id: 'l-1', type: 'validation', user: 'PO1 Reyes', action: 'Authorized incident status dispatch route', module: 'BCPO Portal', date: '2026-06-17 13:42:05', ip: '192.168.1.102' },
    { id: 'l-2', type: 'modification', user: 'Admin Dela Rosa', action: 'Modified system telemetry priority map configurations', module: 'System Admin', date: '2026-06-17 13:10:14', ip: '192.168.1.5' },
    { id: 'l-3', type: 'dispatch', user: 'PO1 Reyes', action: 'Dispatched emergency mobile unit for vehicle collision', module: 'BCPO Portal', date: '2026-06-17 12:45:00', ip: '192.168.1.102' },
    { id: 'l-4', type: 'export', user: 'Admin Dela Rosa', action: 'Exported monthly security audit archives log', module: 'System Admin', date: '2026-06-17 11:30:19', ip: '192.168.1.5' },
    { id: 'l-5', type: 'admin', user: 'P/Col. Ramos', action: 'Activated account profile credentials for PO5 Santos', module: 'Users Module', date: '2026-06-17 10:15:32', ip: '192.168.1.10' },
    { id: 'l-6', type: 'system', user: 'System Sync', action: 'Completed background cloud GIS coordinates map reload', module: 'Database Core', date: '2026-06-17 09:00:00', ip: '127.0.0.1' },
    { id: 'l-7', type: 'validation', user: 'PO2 Garcia', action: 'Began reporter callback log checks validation', module: 'BCPO Portal', date: '2026-06-17 08:42:12', ip: '192.168.1.103' },
    { id: 'l-8', type: 'modification', user: 'Admin Dela Rosa', action: 'Modified station coverage boundary coordinates map', module: 'System Admin', date: '2026-06-17 08:10:55', ip: '192.168.1.5' },
    { id: 'l-9', type: 'admin', user: 'P/Col. Ramos', action: 'Deactivated account profile credentials for PO3 Cruz', module: 'Users Module', date: '2026-06-16 17:30:00', ip: '192.168.1.10' },
    { id: 'l-10', type: 'export', user: 'PO1 Reyes', action: 'Exported call queue verification telemetry log', module: 'BCPO Portal', date: '2026-06-16 16:15:22', ip: '192.168.1.102' }
  ];

  const filteredAudits = auditLogs.filter(log => {
    const matchesFilter = auditFilter === 'All' || log.type === auditFilter;
    const matchesSearch = log.user.toLowerCase().includes(auditSearch.toLowerCase()) ||
                          log.action.toLowerCase().includes(auditSearch.toLowerCase()) ||
                          log.module.toLowerCase().includes(auditSearch.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden bg-background text-foreground">
      {/* INTERNAL TOP TAB BAR */}
      <div className="bg-[#111827] border-b border-border px-6 flex justify-between items-center shrink-0">
        <nav className="flex gap-1 py-3">
          {[
            { id: 'sa_monitoring', label: 'System Monitoring', icon: Activity },
            { id: 'sa_users_stations', label: 'Users & Stations', icon: Users },
            { id: 'sa_archive', label: 'Incident Archive', icon: Archive },
            { id: 'sa_analytics', label: 'Analytics & Reports', icon: BarChart3 },
            { id: 'sa_audit_trail', label: 'Audit Trail', icon: History }
          ].map((tab) => {
            const Icon = tab.icon;
            const isTabActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 border ${
                  isTabActive 
                    ? 'bg-purple-500/10 border-purple-500/30 text-purple-400 shadow-inner' 
                    : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isTabActive ? 'text-purple-400' : 'text-muted-foreground'}`} />
                {tab.label}
              </button>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
          <span className="text-[10px] text-purple-400 font-bold uppercase tracking-widest font-mono">Super Admin Access</span>
        </div>
      </div>

      {/* VIEW PANEL */}
      <div className="flex-1 overflow-y-auto p-6">
        
        {/* MODULE 1: SYSTEM MONITORING */}
        {activeTab === 'sa_monitoring' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center pb-2 border-b border-border">
              <div>
                <h2 className="text-lg font-bold text-white m-0">EMRS Operations Control Center</h2>
                <p className="text-xs text-muted-foreground">Butuan City Police Office Live Security Matrix</p>
              </div>
              <div className="bg-secondary/40 border border-border px-4 py-2 rounded-lg text-right">
                <span className="text-[10px] text-muted-foreground uppercase block font-mono">Tactical Telemetry Count</span>
                <span className="font-mono text-sm text-purple-400 font-bold">TICKS: {liveCounter}</span>
              </div>
            </div>

            {/* KPI Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { title: 'Total Reports Today', val: mergedReportsList.length, sub: '+4 vs yesterday', trend: 'up', icon: Activity, color: 'text-purple-500' },
                { title: 'Pending Validation', val: mergedReportsList.filter(r => r.status === 'Submitted' || r.status === 'Under Validation').length, sub: 'Requires Tactical Verify', trend: 'stable', icon: AlertTriangle, color: 'text-amber-500' },
                { title: 'Stations Online', val: '4 / 4', sub: 'Tactical Sectors Sync', trend: 'up', icon: Shield, color: 'text-emerald-500' },
                { title: 'Active Personnel', val: '124 / 150', sub: 'Force deployment optimal', trend: 'up', icon: Users, color: 'text-blue-500' }
              ].map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i} className="bg-card border border-border p-4 rounded-xl flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block">{stat.title}</span>
                      <span className="text-2xl font-bold font-mono text-slate-100">{stat.val}</span>
                      <div className="flex items-center gap-1">
                        {stat.trend === 'up' ? <TrendingUp className="w-3.5 h-3.5 text-emerald-500" /> : <TrendingDown className="w-3.5 h-3.5 text-red-500" />}
                        <span className="text-[9px] text-muted-foreground">{stat.sub}</span>
                      </div>
                    </div>
                    <div className={`${stat.color} bg-secondary p-3 rounded-xl border border-border/40 shrink-0`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Station status Grid */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Tactical Stations Coverage</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {stationsList.map(station => (
                  <div key={station.id} className="bg-card border border-border p-4 rounded-xl space-y-3">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-xs text-slate-200">{station.name}</h4>
                      <span className={`text-[8px] font-bold px-2 py-0.5 rounded-full uppercase ${
                        station.status === 'Operational' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      }`}>
                        {station.status}
                      </span>
                    </div>

                    <div className="text-[11px] text-muted-foreground space-y-1 font-mono">
                      <div>Commander: {station.cmd}</div>
                      <div>Units Deployment: {station.units}</div>
                      <div>Success Rate: {station.rate}%</div>
                    </div>

                    {/* Progress bar */}
                    <div className="space-y-1">
                      <div className="w-full bg-secondary h-1.5 rounded overflow-hidden">
                        <div className="bg-purple-500 h-full" style={{ width: `${station.rate}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Live Reports Table */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Tac Intel Reports Feed</h3>
              <div className="border border-border rounded-xl overflow-hidden bg-card">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-secondary/60 text-muted-foreground border-b border-border">
                      <th className="p-3">Report ID</th>
                      <th className="p-3">Reporter</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Station</th>
                      <th className="p-3">Zone</th>
                      <th className="p-3">Priority</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mergedReportsList.map((report) => (
                      <tr 
                        key={report.id}
                        className={`border-b border-border/50 transition-colors hover:bg-secondary/25 ${
                          report.isCitizen ? 'bg-red-500/5' : ''
                        }`}
                      >
                        <td className="p-3 font-mono font-bold text-amber-500 flex items-center gap-1.5">
                          {report.isCitizen && (
                            <span className="bg-red-500 text-white text-[8px] px-1 py-0.2 rounded font-sans font-black">CITIZEN</span>
                          )}
                          {report.id}
                        </td>
                        <td className="p-3 font-medium text-slate-200">{report.reporter}</td>
                        <td className="p-3">
                          <span className="bg-secondary border border-border px-2 py-0.5 rounded-full text-[10px] text-slate-300">
                            {report.category}
                          </span>
                        </td>
                        <td className="p-3 text-slate-300">{report.station || 'Unassigned'}</td>
                        <td className="p-3 text-slate-400 font-mono">{report.zone || 'N/A'}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            report.priority === 'Critical' ? 'bg-red-500/10 text-red-500' :
                            report.priority === 'High' ? 'bg-amber-500/10 text-amber-500' :
                            report.priority === 'Medium' ? 'bg-blue-500/10 text-blue-500' :
                            'bg-emerald-500/10 text-emerald-500'
                          }`}>
                            {report.priority}
                          </span>
                        </td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            report.status === 'Resolved' ? 'bg-emerald-500/10 text-emerald-400' :
                            report.status === 'Dispatched' ? 'bg-purple-500/10 text-purple-400' :
                            report.status === 'Verified' ? 'bg-blue-500/10 text-blue-400' :
                            report.status === 'Under Validation' ? 'bg-amber-500/10 text-amber-400' :
                            'bg-slate-500/10 text-slate-400'
                          }`}>
                            {report.status}
                          </span>
                        </td>
                        <td className="p-3 text-muted-foreground font-mono">{report.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* MODULE 2: USERS & STATIONS */}
        {activeTab === 'sa_users_stations' && (
          <div className="space-y-6">
            
            {/* Sub navigation tabs */}
            <div className="flex gap-2 border-b border-border pb-2">
              <button
                onClick={() => setUsersSubTab('users')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
                  usersSubTab === 'users' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Agency Accounts & Roles
              </button>
              <button
                onClick={() => setUsersSubTab('stations')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
                  usersSubTab === 'stations' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Police Station Management
              </button>
            </div>

            {/* USERS SUB TAB */}
            {usersSubTab === 'users' && (
              <div className="flex flex-col lg:flex-row gap-6">
                
                {/* Users List Table */}
                <div className="flex-1 space-y-4">
                  <div className="flex gap-4 items-center justify-between">
                    <div className="relative flex-1 max-w-xs flex items-center">
                      <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-muted-foreground" />
                      <input
                        type="text"
                        placeholder="Search officer accounts..."
                        value={userSearch}
                        onChange={(e) => setUserSearch(e.target.value)}
                        className="bg-card border border-border pl-8 pr-3 py-2 rounded-lg text-xs w-full focus:outline-none focus:ring-1 focus:ring-purple-500"
                      />
                    </div>
                    <button
                      onClick={() => setIsAddUserModalOpen(true)}
                      className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs px-3 py-2 rounded-lg flex items-center gap-1.5 transition"
                    >
                      <Plus className="w-4 h-4" /> Add User
                    </button>
                  </div>

                  <div className="border border-border rounded-xl overflow-hidden bg-card">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-secondary/60 text-muted-foreground border-b border-border">
                          <th className="p-3">Name</th>
                          <th className="p-3">Role</th>
                          <th className="p-3">Station</th>
                          <th className="p-3">Access Level</th>
                          <th className="p-3">Status</th>
                          <th className="p-3">Last Login</th>
                          <th className="p-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {usersList.filter(u => u.name.toLowerCase().includes(userSearch.toLowerCase())).map((user) => (
                          <tr 
                            key={user.id}
                            onClick={() => setSelectedUserId(user.id)}
                            className={`border-b border-border/50 cursor-pointer hover:bg-secondary/25 transition-colors ${
                              selectedUserId === user.id ? 'bg-secondary/80' : ''
                            }`}
                          >
                            <td className="p-3 flex items-center gap-2">
                              <div className="w-7 h-7 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 flex items-center justify-center font-bold text-xs">
                                {user.name.charAt(0)}
                              </div>
                              <span className="font-semibold text-slate-200">{user.name}</span>
                            </td>
                            <td className="p-3">{user.role}</td>
                            <td className="p-3 text-slate-300">{user.station}</td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                user.access === 'Full' ? 'bg-purple-500/15 text-purple-400' :
                                user.access === 'Dispatch/Report' ? 'bg-blue-500/15 text-blue-400' :
                                'bg-red-500/15 text-red-400'
                              }`}>
                                {user.access}
                              </span>
                            </td>
                            <td className="p-3">
                              <span className={`w-2 h-2 rounded-full inline-block mr-1.5 ${
                                user.status === 'Active' ? 'bg-emerald-500' :
                                user.status === 'Suspended' ? 'bg-red-500' : 'bg-slate-500'
                              }`} />
                              <span className="font-semibold">{user.status}</span>
                            </td>
                            <td className="p-3 text-muted-foreground font-mono">{user.lastLogin}</td>
                            <td className="p-3 text-right" onClick={(e) => e.stopPropagation()}>
                              <div className="flex gap-2 justify-end">
                                <button 
                                  onClick={() => handleToggleUserLock(user.id)}
                                  className="p-1 hover:bg-secondary rounded text-slate-300"
                                  title={user.status === 'Active' ? 'Lock User' : 'Unlock User'}
                                >
                                  {user.status === 'Active' ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                                </button>
                                <button 
                                  onClick={() => handleDeleteUser(user.id)}
                                  className="p-1 hover:bg-secondary rounded text-red-400"
                                  title="Decommission Account"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Right detail panel */}
                <div className="w-full lg:w-80 bg-card border border-border rounded-xl p-5 space-y-5 shadow-sm">
                  {selectedUser ? (
                    <>
                      <div className="text-center pb-4 border-b border-border">
                        <div className="w-16 h-16 rounded-full bg-purple-500/10 border-2 border-purple-500/30 text-purple-400 flex items-center justify-center font-bold text-lg mx-auto mb-3">
                          {selectedUser.name.charAt(0)}
                        </div>
                        <h3 className="font-bold text-slate-100">{selectedUser.name}</h3>
                        <span className="text-[10px] text-purple-400 font-mono font-semibold block mt-0.5">{selectedUser.role}</span>
                      </div>

                      <div className="space-y-3 text-xs">
                        <div>
                          <span className="text-muted-foreground block text-[9px] uppercase">Official Email</span>
                          <span className="font-semibold text-slate-200">{selectedUser.email}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground block text-[9px] uppercase">Assigned Sector Station</span>
                          <span className="font-semibold text-slate-200">{selectedUser.station}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground block text-[9px] uppercase">Access Credentials Matrix</span>
                          <span className="font-semibold text-slate-200">{selectedUser.access} Security Clearance</span>
                        </div>
                      </div>

                      {/* Access Controls check list */}
                      <div className="pt-4 border-t border-border space-y-2.5">
                        <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider block">Access Control Matrix</span>
                        {[
                          { key: 'view', label: 'View Incident Reports' },
                          { key: 'validate', label: 'Validate Distress Reports' },
                          { key: 'dispatch', label: 'Dispatch Mobile Teams' },
                          { key: 'userMgmt', label: 'User Role Admin Control' },
                          { key: 'export', label: 'Export Archival Data' }
                        ].map((ac) => (
                          <label key={ac.key} className="flex items-center gap-2 text-xs select-none cursor-pointer">
                            <input
                              type="checkbox"
                              checked={userAccessControl[ac.key] || false}
                              onChange={(e) => setUserAccessControl({ ...userAccessControl, [ac.key]: e.target.checked })}
                              className="accent-purple-500 rounded border-border"
                            />
                            <span className="text-slate-300">{ac.label}</span>
                          </label>
                        ))}
                      </div>

                      <div className="pt-4 border-t border-border flex flex-col gap-2">
                        <button 
                          onClick={() => triggerToast('Access credentials updated in EMRS active directory.')}
                          className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 rounded-lg text-xs transition"
                        >
                          Save Credentials
                        </button>
                        <button 
                          onClick={() => handleToggleUserLock(selectedUser.id)}
                          className="border border-border hover:bg-secondary/40 text-slate-300 font-bold py-2 rounded-lg text-xs transition"
                        >
                          {selectedUser.status === 'Active' ? 'Deactivate Profile' : 'Activate Profile'}
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="h-full flex items-center justify-center text-center text-muted-foreground italic">
                      Select an agency officer to check active directory controls.
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* STATIONS SUB TAB */}
            {usersSubTab === 'stations' && (
              <div className="flex flex-col lg:flex-row gap-6">
                
                {/* Stations List Grid */}
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {stationsList.map((station) => (
                    <div 
                      key={station.id}
                      onClick={() => setSelectedStationId(station.id)}
                      className={`bg-card border rounded-xl p-4 cursor-pointer hover:bg-secondary/25 transition-all space-y-4 ${
                        selectedStationId === station.id ? 'border-purple-500 shadow-lg' : 'border-border'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex gap-2.5 items-center">
                          <div className="bg-purple-500/10 p-1.5 rounded-lg text-purple-400">
                            <Shield className="w-5 h-5" />
                          </div>
                          <h4 className="font-bold text-xs text-slate-200">{station.name}</h4>
                        </div>
                        <span className={`text-[8px] font-bold px-2 py-0.5 rounded-full uppercase ${
                          station.status === 'Operational' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                        }`}>
                          {station.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono text-slate-300">
                        <div className="bg-secondary/40 border p-1 rounded">
                          <span className="text-muted-foreground text-[8px] block uppercase">Personnel</span>
                          {station.personnel}
                        </div>
                        <div className="bg-secondary/40 border p-1 rounded">
                          <span className="text-muted-foreground text-[8px] block uppercase">Units Active</span>
                          {station.units}
                        </div>
                        <div className="bg-secondary/40 border p-1 rounded">
                          <span className="text-muted-foreground text-[8px] block uppercase">Resolution</span>
                          {station.rate}%
                        </div>
                      </div>

                      <div className="text-[10px] text-muted-foreground font-mono space-y-1">
                        <div>Commander: {station.cmd}</div>
                        <div>Zones: {station.coverage}</div>
                        <div>Hotline: {station.phone}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Right detail panel */}
                <div className="w-full lg:w-80 bg-card border border-border rounded-xl p-5 space-y-5 shadow-sm shrink-0">
                  {selectedStation ? (
                    <>
                      <div className="pb-4 border-b border-border">
                        <span className="text-[9px] text-muted-foreground font-mono block">TACTICAL STATION PROFILE</span>
                        <h3 className="font-bold text-slate-100 mt-1">{selectedStation.name}</h3>
                        <p className="text-[10px] text-purple-400 font-mono mt-0.5 font-semibold">CO: {selectedStation.cmd}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-center">
                        <div className="bg-secondary/50 border border-border p-3 rounded-lg">
                          <span className="text-[8px] text-muted-foreground uppercase block mb-1">Active Officers</span>
                          <span className="font-mono text-lg font-bold text-slate-100">{selectedStation.personnel}</span>
                        </div>
                        <div className="bg-secondary/50 border border-border p-3 rounded-lg">
                          <span className="text-[8px] text-muted-foreground uppercase block mb-1">Resolution Rate</span>
                          <span className="font-mono text-lg font-bold text-emerald-400">{selectedStation.rate}%</span>
                        </div>
                      </div>

                      <div className="space-y-3 text-xs text-slate-300">
                        <div>
                          <span className="text-muted-foreground block text-[9px] uppercase">Radio Patrol Units</span>
                          <span className="font-bold">{selectedStation.units} Deployment Units</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground block text-[9px] uppercase">Hotline Number</span>
                          <span className="font-mono font-bold text-amber-500">{selectedStation.phone}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground block text-[9px] uppercase">Primary Coverage Sectors</span>
                          <p className="text-[11px] text-slate-400 mt-1 font-mono leading-relaxed">{selectedStation.coverage}</p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-border flex flex-col gap-2">
                        <button 
                          onClick={() => setEditingStation(selectedStation)}
                          className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 rounded-lg text-xs transition"
                        >
                          Edit Station Config
                        </button>
                        <button 
                          onClick={() => setViewingRosterStation(selectedStation)}
                          className="border border-border hover:bg-secondary/40 text-slate-300 font-bold py-2 rounded-lg text-xs transition"
                        >
                          View Personnel Roster
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="h-full flex items-center justify-center text-center text-muted-foreground italic">
                      Select a station sector card to view active roster metrics.
                    </div>
                  )}
                </div>

              </div>
            )}

          </div>
        )}

        {/* MODULE 3: INCIDENT ARCHIVE */}
        {activeTab === 'sa_archive' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center pb-2 border-b border-border">
              <div>
                <h2 className="text-lg font-bold text-white m-0">EMRS Permanent Incident Archive</h2>
                <p className="text-xs text-muted-foreground">Historical records stored for legal tracking and auditing</p>
              </div>
              <button
                onClick={handleExportArchive}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition"
              >
                <Download className="w-4 h-4" /> Export Archive Dump
              </button>
            </div>

            {/* Archive stats strip */}
            <div className="grid grid-cols-4 gap-4 bg-[#111827] border border-border p-3 rounded-xl text-center">
              <div>
                <span className="text-muted-foreground text-[8px] block uppercase font-mono">Total Cases Archived</span>
                <span className="font-mono text-base font-bold text-purple-400">12,481 Records</span>
              </div>
              <div>
                <span className="text-muted-foreground text-[8px] block uppercase font-mono">Logged This Year</span>
                <span className="font-mono text-base font-bold text-slate-200">142 Cases</span>
              </div>
              <div>
                <span className="text-muted-foreground text-[8px] block uppercase font-mono">Storage Used</span>
                <span className="font-mono text-base font-bold text-slate-200">1.4 GB / 10 GB</span>
              </div>
              <div>
                <span className="text-muted-foreground text-[8px] block uppercase font-mono">Expiring Soon (Purge)</span>
                <span className="font-mono text-base font-bold text-amber-500">3 Cases</span>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-secondary/40 border border-border p-4 rounded-xl flex gap-4 items-center justify-between">
              <div className="relative flex-1 max-w-xs flex items-center">
                <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search archive by case, category, station..."
                  value={archiveSearch}
                  onChange={(e) => setArchiveSearch(e.target.value)}
                  className="bg-background border border-border pl-8 pr-3 py-2 rounded-lg text-xs w-full focus:outline-none focus:ring-1 focus:ring-purple-500"
                />
              </div>

              <select
                value={archiveYear}
                onChange={(e) => setArchiveYear(e.target.value)}
                className="bg-background border border-border text-xs px-3 py-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-purple-500 text-foreground"
              >
                <option value="All">All Years</option>
                <option value="2026">2026</option>
                <option value="2025">2025</option>
              </select>
            </div>

            {/* Table */}
            <div className="border border-border rounded-xl overflow-hidden bg-card">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-secondary/60 text-muted-foreground border-b border-border">
                    <th className="p-3">Case ID</th>
                    <th className="p-3">Incident Category</th>
                    <th className="p-3">Date Filed</th>
                    <th className="p-3">Station Action Sector</th>
                    <th className="p-3">Resolution Outcome</th>
                    <th className="p-3">Retention Legal Limit</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredArchive.map((caseItem) => (
                    <tr 
                      key={caseItem.id}
                      className="border-b border-border/50 hover:bg-secondary/25 transition-colors"
                    >
                      <td className="p-3 font-mono font-bold text-purple-400">{caseItem.id}</td>
                      <td className="p-3 font-medium text-slate-200">{caseItem.cat}</td>
                      <td className="p-3 text-slate-300 font-mono">{caseItem.date}</td>
                      <td className="p-3 text-slate-400">{caseItem.station}</td>
                      <td className="p-3 text-emerald-400 font-semibold">{caseItem.res}</td>
                      <td className="p-3">
                        <span className="bg-amber-500/10 text-amber-500 font-mono text-[9px] px-2 py-0.5 rounded font-bold border border-amber-500/20">
                          Expires {caseItem.retention}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <div className="flex gap-2 justify-end">
                          <button 
                            onClick={() => setViewingArchiveCase(caseItem)}
                            className="p-1 hover:bg-secondary rounded text-slate-300"
                            title="View Case details"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button 
                            onClick={() => setDownloadingArchiveCase(caseItem)}
                            className="p-1 hover:bg-secondary rounded text-slate-300"
                            title="Download case report file"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                          <button 
                            onClick={() => handleDeleteArchive(caseItem.id)}
                            className="p-1 hover:bg-secondary rounded text-red-400"
                            title="Purge case file"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* MODULE 4: ANALYTICS & REPORTS */}
        {activeTab === 'sa_analytics' && (
          <div className="space-y-6">
            
            {/* Header controls */}
            <div className="bg-secondary/40 border border-border p-4 rounded-xl flex flex-wrap gap-4 items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-400 uppercase font-mono">Report Template</span>
                <select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  className="bg-background border border-border text-xs px-3 py-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-purple-500 text-foreground"
                >
                  <option value="Incident Summary">Incident Summary Analysis</option>
                  <option value="Police Activity">Tactical Police Activity Log</option>
                  <option value="Response Time">Station Response Time Index</option>
                  <option value="Crime Trend">Sector Crime Trend Matrix</option>
                  <option value="GIS Hotspot">GIS Cluster Density Hotspots</option>
                </select>
              </div>

              <button
                onClick={handleGenerateReportSubmit}
                disabled={isGeneratingReport}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs px-4 py-2 rounded-lg flex items-center gap-2 transition disabled:opacity-50"
              >
                {isGeneratingReport ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" /> Compiling Telemetry...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" /> Generate Report PDF
                  </>
                )}
              </button>
            </div>

            {/* Generated Report Success Banner */}
            {generatedReportDetails && (
              <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs">
                  <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                  <div>
                    <span className="font-bold text-emerald-400 block font-mono">REPORT GENERATION SUCCESSFUL</span>
                    <span className="text-slate-400 mt-0.5">EMRS ID: {generatedReportDetails.id} • Compiled and signed digitally</span>
                  </div>
                </div>
                <button
                  onClick={() => alert(`Downloading report PDF: ${generatedReportDetails.id}`)}
                  className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition"
                >
                  <Download className="w-4 h-4" /> Download PDF
                </button>
              </div>
            )}

            {/* Stats strip */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { title: 'Daily Incident Avg', val: '12.4', sub: '-1.2% decline', trend: 'down' },
                { title: 'Monthly Trend Total', val: '372 Cases', sub: '+4.5% seasonal spike', trend: 'up' },
                { title: 'Avg Response Time', val: '6.4 mins', sub: 'Target: 5.0 mins', trend: 'down' },
                { title: 'Validation Success Rate', val: '91.2%', sub: 'False reporting decline', trend: 'up' }
              ].map((stat, i) => (
                <div key={i} className="bg-card border border-border p-4 rounded-xl">
                  <span className="text-muted-foreground text-[10px] font-bold uppercase tracking-wider block">{stat.title}</span>
                  <span className="text-xl font-bold font-mono text-slate-100 block mt-1">{stat.val}</span>
                  <span className={`text-[9px] mt-0.5 block ${stat.trend === 'up' ? 'text-emerald-500' : 'text-red-500'}`}>{stat.sub}</span>
                </div>
              ))}
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Stacked bar chart: Monthly Crime Trends */}
              <div className="bg-card border border-border p-4 rounded-xl space-y-3">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Monthly Incident Trends (Stacked)</span>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyTrendsData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#2a303c" />
                      <XAxis dataKey="month" stroke="#64748b" fontSize={10} />
                      <YAxis stroke="#64748b" fontSize={10} />
                      <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: 'rgba(255,255,255,0.08)' }} />
                      <Legend fontSize={9} />
                      <Bar dataKey="Theft" stackId="a" fill="#f59e0b" />
                      <Bar dataKey="Violence" stackId="a" fill="#ef4444" />
                      <Bar dataKey="Vehicular" stackId="a" fill="#3b82f6" />
                      <Bar dataKey="Other" stackId="a" fill="#10b981" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Pie/Donut Chart: Category Distribution */}
              <div className="bg-card border border-border p-4 rounded-xl space-y-3">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Incident Category Distribution</span>
                <div className="h-64 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryDistributionData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {categoryDistributionData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: 'rgba(255,255,255,0.08)' }} />
                      <Legend layout="vertical" align="right" verticalAlign="middle" fontSize={9} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Area Chart: Daily Incident Volume (hourly) */}
              <div className="bg-card border border-border p-4 rounded-xl space-y-3">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Hourly Incident volume (Daily)</span>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={dailyIncidentVolumeData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#2a303c" />
                      <XAxis dataKey="time" stroke="#64748b" fontSize={10} />
                      <YAxis stroke="#64748b" fontSize={10} />
                      <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: 'rgba(255,255,255,0.08)' }} />
                      <Area type="monotone" dataKey="count" stroke="#8b5cf6" fillOpacity={0.2} fill="#8b5cf6" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Line Chart: Validation Success Rate vs False Reports (%) */}
              <div className="bg-card border border-border p-4 rounded-xl space-y-3">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Validation success vs False Alert Rates</span>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={validationSuccessData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#2a303c" />
                      <XAxis dataKey="date" stroke="#64748b" fontSize={10} />
                      <YAxis stroke="#64748b" fontSize={10} />
                      <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: 'rgba(255,255,255,0.08)' }} />
                      <Legend fontSize={9} />
                      <Line type="monotone" dataKey="Success" stroke="#10b981" strokeWidth={2.5} />
                      <Line type="monotone" dataKey="False" stroke="#ef4444" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Custom Bar for Response times per station */}
              <div className="col-span-full bg-card border border-border p-4 rounded-xl space-y-3">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Command Sector Response times vs Target (mins)</span>
                <div className="space-y-4 pt-2">
                  {responseTimeData.map((station, i) => {
                    const isOverTarget = station.time > station.target;
                    const percent = Math.min(100, (station.time / 15) * 100);
                    return (
                      <div key={i} className="space-y-1 text-xs">
                        <div className="flex justify-between items-center font-mono">
                          <span className="font-semibold text-slate-200">{station.name}</span>
                          <span>
                            Response: <span className={isOverTarget ? 'text-red-500 font-bold' : 'text-emerald-500 font-bold'}>{station.time} mins</span> 
                            <span className="text-muted-foreground ml-2">(Target: {station.target}m)</span>
                          </span>
                        </div>
                        <div className="w-full bg-secondary h-2.5 rounded-full overflow-hidden relative">
                          <div 
                            className={`h-full ${isOverTarget ? 'bg-red-500' : 'bg-emerald-500'}`} 
                            style={{ width: `${percent}%` }} 
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

          </div>
        )}



        {/* MODULE 6: AUDIT TRAIL */}
        {activeTab === 'sa_audit_trail' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center pb-2 border-b border-border">
              <div>
                <h2 className="text-lg font-bold text-white m-0">EMRS Operations Audit Trail</h2>
                <p className="text-xs text-muted-foreground">Chronological log of all database modifications and user access authorizations</p>
              </div>
              <button
                onClick={() => triggerExport('EMRS Operations Audit Trail Log')}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs px-3.5 py-2 rounded-lg transition"
              >
                Export Log Excel
              </button>
            </div>

            {/* Stats strip */}
            <div className="grid grid-cols-5 gap-4 bg-[#111827] border border-border p-3 rounded-xl text-center">
              <div>
                <span className="text-muted-foreground text-[8px] block uppercase font-mono">Total Actions</span>
                <span className="font-mono text-base font-bold text-slate-200">12,481</span>
              </div>
              <div>
                <span className="text-muted-foreground text-[8px] block uppercase font-mono">Validations</span>
                <span className="font-mono text-base font-bold text-emerald-500">847</span>
              </div>
              <div>
                <span className="text-muted-foreground text-[8px] block uppercase font-mono">Admin Actions</span>
                <span className="font-mono text-base font-bold text-purple-400">122</span>
              </div>
              <div>
                <span className="text-muted-foreground text-[8px] block uppercase font-mono">Modifications</span>
                <span className="font-mono text-base font-bold text-amber-500">64</span>
              </div>
              <div>
                <span className="text-muted-foreground text-[8px] block uppercase font-mono">Data Exports</span>
                <span className="font-mono text-base font-bold text-blue-500">19</span>
              </div>
            </div>

            {/* Filter buttons */}
            <div className="bg-secondary/40 border border-border p-4 rounded-xl flex flex-wrap gap-4 items-center justify-between">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'All', label: 'All Logs', color: 'border-slate-700 text-slate-300 hover:bg-slate-700/20' },
                  { id: 'validation', label: 'Validations', color: 'border-emerald-700 text-emerald-400 hover:bg-emerald-700/20' },
                  { id: 'admin', label: 'Admin Actions', color: 'border-purple-700 text-purple-400 hover:bg-purple-700/20' },
                  { id: 'modification', label: 'Modifications', color: 'border-amber-700 text-amber-400 hover:bg-amber-700/20' },
                  { id: 'dispatch', label: 'Dispatches', color: 'border-rose-700 text-rose-400 hover:bg-rose-700/20' },
                  { id: 'export', label: 'Exports', color: 'border-blue-700 text-blue-400 hover:bg-blue-700/20' },
                  { id: 'system', label: 'System Logs', color: 'border-indigo-700 text-indigo-400 hover:bg-indigo-700/20' }
                ].map((btn) => (
                  <button
                    key={btn.id}
                    onClick={() => setAuditFilter(btn.id)}
                    className={`px-3 py-1 rounded-full text-[10px] font-bold border transition ${
                      auditFilter === btn.id 
                        ? btn.color.split(' ')[0].replace('border', 'bg').replace('/20', '/40') + ' ' + btn.color.split(' ')[1] 
                        : 'bg-transparent border-border text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>

              <div className="relative w-48 flex items-center">
                <Search className="absolute left-2 top-2 w-3.5 h-3.5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search log history..."
                  value={auditSearch}
                  onChange={(e) => setAuditSearch(e.target.value)}
                  className="bg-background border border-border pl-7 pr-2.5 py-1.5 rounded-lg text-xs w-full focus:outline-none focus:ring-1 focus:ring-purple-500"
                />
              </div>
            </div>

            {/* Table */}
            <div className="border border-border rounded-xl overflow-hidden bg-card">
              <table className="w-full text-left text-xs border-collapse font-sans">
                <thead>
                  <tr className="bg-secondary/60 text-muted-foreground border-b border-border">
                    <th className="p-3">Log Type</th>
                    <th className="p-3">User Profile</th>
                    <th className="p-3">Action Description</th>
                    <th className="p-3">Audit Module</th>
                    <th className="p-3">Date/Time Logged</th>
                    <th className="p-3">IP Address</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAudits.map((log) => (
                    <tr key={log.id} className="border-b border-border/50 hover:bg-secondary/25 transition-colors">
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                          log.type === 'validation' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                          log.type === 'admin' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                          log.type === 'modification' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                          log.type === 'dispatch' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                          log.type === 'export' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                          'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                        }`}>
                          {log.type}
                        </span>
                      </td>
                      <td className="p-3 flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-secondary text-slate-300 border border-border flex items-center justify-center font-bold text-[10px]">
                          {log.user.charAt(0)}
                        </div>
                        <span className="font-semibold text-slate-200">{log.user}</span>
                      </td>
                      <td className="p-3 text-slate-300">{log.action}</td>
                      <td className="p-3 text-slate-400 font-mono text-[10px]">{log.module}</td>
                      <td className="p-3 text-muted-foreground font-mono">{log.date}</td>
                      <td className="p-3 text-slate-400 font-mono text-[10px]">{log.ip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        )}

      </div>

      {/* ADD USER MODAL */}
      {isAddUserModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-xl w-full max-w-sm shadow-2xl overflow-hidden text-foreground">
            
            <div className="bg-secondary/60 px-5 py-3.5 border-b border-border flex justify-between items-center">
              <h3 className="text-xs font-bold text-slate-200 font-mono flex items-center gap-2">
                <Users className="w-4 h-4 text-purple-500" />
                Register New Agency Officer
              </h3>
              <button 
                onClick={() => setIsAddUserModalOpen(false)}
                className="text-muted-foreground hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddUserSubmit} className="p-5 space-y-4 text-xs">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={addName}
                  onChange={(e) => setAddName(e.target.value)}
                  placeholder="PO1 Juan Dela Cruz"
                  className="w-full bg-[#0b0f19] border border-border rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Government Email</label>
                <input
                  type="email"
                  required
                  value={addEmail}
                  onChange={(e) => setAddEmail(e.target.value)}
                  placeholder="delacruz@bcpo.gov.ph"
                  className="w-full bg-[#0b0f19] border border-border rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Assigned Role</label>
                <select
                  value={addRole}
                  onChange={(e) => setAddRole(e.target.value)}
                  className="w-full bg-[#0b0f19] border border-border rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-purple-500 text-foreground"
                >
                  <option value="Commander">Commander</option>
                  <option value="Dispatcher">Dispatcher</option>
                  <option value="Field Officer">Field Officer</option>
                  <option value="IT Manager">IT Manager</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Station Sector</label>
                <select
                  value={addStation}
                  onChange={(e) => setAddStation(e.target.value)}
                  className="w-full bg-[#0b0f19] border border-border rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-purple-500 text-foreground"
                >
                  <option value="BCPO Main Station">BCPO Main Station</option>
                  <option value="PS-1 Libertad Station">PS-1 Libertad Station</option>
                  <option value="PS-2 Baan Station">PS-2 Baan Station</option>
                  <option value="PS-3 Mahogany Station">PS-3 Mahogany Station</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Security Access level</label>
                <select
                  value={addAccess}
                  onChange={(e) => setAddAccess(e.target.value)}
                  className="w-full bg-[#0b0f19] border border-border rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-purple-500 text-foreground"
                >
                  <option value="Full">Full Access (Admin)</option>
                  <option value="Dispatch/Report">Dispatch/Report Clearance</option>
                  <option value="None">Restricted Clearance (None)</option>
                </select>
              </div>

              <div className="flex gap-2.5 pt-3 border-t border-border">
                <button
                  type="button"
                  onClick={() => setIsAddUserModalOpen(false)}
                  className="bg-secondary border border-border hover:bg-muted text-foreground font-bold px-4 py-2 rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-5 py-2 rounded-lg transition ml-auto"
                >
                  Register Officer
                </button>
              </div>
            </form>

          </div>
        </div>
      )}
      {/* MODAL / OVERLAY DIALOGS */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 bg-emerald-600 border border-emerald-500/30 text-white px-4 py-2.5 rounded-lg text-xs font-mono shadow-2xl z-50 flex items-center gap-2 animate-bounce">
          <CheckCircle className="w-4 h-4 text-white" />
          <span>{toastMessage}</span>
        </div>
      )}

      {exportProgress !== null && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-xl w-full max-w-xs p-5 text-white space-y-4 shadow-2xl font-mono text-xs text-center">
            <h3 className="font-bold text-slate-100 uppercase tracking-wider">Compiling Export Data</h3>
            <span className="text-[10px] text-muted-foreground block">{exportTitle}</span>
            <div className="w-full bg-[#1a2236] h-2 rounded-full overflow-hidden">
              <div className="bg-purple-600 h-full transition-all duration-150" style={{ width: `${exportProgress}%` }} />
            </div>
            <span className="font-bold text-slate-300 block">{exportProgress}% Completed</span>
          </div>
        </div>
      )}

      {viewingArchiveCase && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-xl w-full max-w-md shadow-2xl overflow-hidden text-foreground">
            <div className="bg-secondary/60 px-5 py-3.5 border-b border-border flex justify-between items-center">
              <h3 className="text-xs font-bold text-slate-200 font-mono flex items-center gap-2">
                <Archive className="w-4 h-4 text-purple-500" />
                Case History Archive Profile
              </h3>
              <button 
                onClick={() => setViewingArchiveCase(null)}
                className="text-muted-foreground hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-4 text-xs font-mono">
              <div className="grid grid-cols-2 gap-3 pb-3 border-b border-border/40">
                <div>
                  <span className="text-muted-foreground text-[9px] block uppercase">Case ID</span>
                  <span className="text-purple-400 font-bold">{viewingArchiveCase.id}</span>
                </div>
                <div>
                  <span className="text-muted-foreground text-[9px] block uppercase">Incident Category</span>
                  <span className="text-slate-200 font-semibold">{viewingArchiveCase.cat}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 pb-3 border-b border-border/40">
                <div>
                  <span className="text-muted-foreground text-[9px] block uppercase">Date Filed</span>
                  <span className="text-slate-200">{viewingArchiveCase.date}</span>
                </div>
                <div>
                  <span className="text-muted-foreground text-[9px] block uppercase">Responding Sector</span>
                  <span className="text-slate-200">{viewingArchiveCase.station}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 pb-3 border-b border-border/40">
                <div>
                  <span className="text-muted-foreground text-[9px] block uppercase">Resolution Outcome</span>
                  <span className="text-emerald-400 font-bold">{viewingArchiveCase.res}</span>
                </div>
                <div>
                  <span className="text-muted-foreground text-[9px] block uppercase">Retention Limit</span>
                  <span className="text-amber-500 font-bold">Expires {viewingArchiveCase.retention}</span>
                </div>
              </div>
              <div>
                <span className="text-muted-foreground text-[9px] block uppercase mb-1">Incident Summary & Narrative</span>
                <p className="text-[11px] text-slate-300 bg-[#0a0e17] border border-border p-3 rounded-lg font-sans leading-relaxed">
                  {getArchiveNarrative(viewingArchiveCase.id, viewingArchiveCase.cat)}
                </p>
              </div>
              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setViewingArchiveCase(null)}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-4 py-2 rounded-lg transition"
                >
                  Close Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {downloadingArchiveCase && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-white text-slate-900 rounded-xl w-full max-w-lg shadow-2xl p-6 font-serif space-y-6">
            <div className="text-center space-y-1 pb-4 border-b-2 border-slate-900">
              <h2 className="text-base font-bold tracking-widest uppercase">Republic of the Philippines</h2>
              <h1 className="text-lg font-black uppercase">Butuan City Police Office</h1>
              <span className="text-[10px] uppercase font-sans tracking-wide block">Emergency Management & Reporting System</span>
              <span className="text-[11px] font-sans font-bold text-slate-500 block">CASE RECORD ARCHIVAL EXTRACT</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-xs font-sans pb-4 border-b border-slate-200">
              <div>
                <span className="font-bold text-[9px] text-slate-400 block uppercase">Document Reference</span>
                <span className="font-bold">{downloadingArchiveCase.id}</span>
              </div>
              <div>
                <span className="font-bold text-[9px] text-slate-400 block uppercase">Classification</span>
                <span className="font-bold text-red-600 uppercase">Archived Police Dossier</span>
              </div>
              <div>
                <span className="font-bold text-[9px] text-slate-400 block uppercase">Sector Station Responding</span>
                <span>{downloadingArchiveCase.station}</span>
              </div>
              <div>
                <span className="font-bold text-[9px] text-slate-400 block uppercase">Date Certified</span>
                <span>{downloadingArchiveCase.date}</span>
              </div>
            </div>

            <div className="text-xs space-y-3 leading-relaxed">
              <p>
                <strong>Incident Classification:</strong> {downloadingArchiveCase.cat}
              </p>
              <p>
                <strong>Narrative Summary:</strong> {getArchiveNarrative(downloadingArchiveCase.id, downloadingArchiveCase.cat)}
              </p>
              <p>
                <strong>Official Action Result:</strong> Case has been declared <strong>{downloadingArchiveCase.res}</strong> by the commanding sector officer. Legal retention expires on <strong>{downloadingArchiveCase.retention}</strong>, after which the database log is flagged for systemic purge.
              </p>
            </div>

            <div className="pt-6 border-t border-slate-200 flex justify-between items-center font-sans text-xs">
              <span className="text-[10px] text-slate-400">EMRS Super Admin Certified Digital Signature</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setDownloadingArchiveCase(null)}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold px-3 py-1.5 rounded transition"
                >
                  Close Preview
                </button>
                <button
                  onClick={() => {
                    setDownloadingArchiveCase(null);
                    triggerToast(`Case PDF report downloaded to device.`);
                  }}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-1.5 rounded transition"
                >
                  Download PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {editingStation && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-xl w-full max-w-sm shadow-2xl overflow-hidden text-foreground">
            <div className="bg-secondary/60 px-5 py-3.5 border-b border-border flex justify-between items-center">
              <h3 className="text-xs font-bold text-slate-200 font-mono flex items-center gap-2">
                <Activity className="w-4 h-4 text-purple-500" />
                Configure Command Sector
              </h3>
              <button 
                onClick={() => setEditingStation(null)}
                className="text-muted-foreground hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const updatedCmd = formData.get('cmd') as string;
                const updatedStatus = formData.get('status') as string;
                const updatedPersonnel = parseInt(formData.get('personnel') as string);
                const updatedUnits = formData.get('units') as string;
                const updatedPhone = formData.get('phone') as string;

                setStationsList(prev => prev.map(s => {
                  if (s.id === editingStation.id) {
                    return {
                      ...s,
                      cmd: updatedCmd,
                      status: updatedStatus,
                      personnel: updatedPersonnel,
                      units: updatedUnits,
                      phone: updatedPhone
                    };
                  }
                  return s;
                }));
                setEditingStation(null);
                triggerToast(`${editingStation.name} configuration updated.`);
              }}
              className="p-5 space-y-4 text-xs font-sans"
            >
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Station Sector Name</label>
                <div className="w-full bg-[#0a0e17] border border-border rounded-lg p-2 text-slate-400 font-bold select-none">
                  {editingStation.name}
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Commander Name</label>
                <input
                  type="text"
                  name="cmd"
                  required
                  defaultValue={editingStation.cmd}
                  className="w-full bg-[#0a0e17] border border-border rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-purple-500 text-slate-200"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Operational Status</label>
                <select
                  name="status"
                  defaultValue={editingStation.status}
                  className="w-full bg-[#0a0e17] border border-border rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-purple-500 text-slate-200"
                >
                  <option value="Operational">Operational</option>
                  <option value="Limited">Limited</option>
                  <option value="Offline">Offline</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Personnel Count</label>
                  <input
                    type="number"
                    name="personnel"
                    required
                    defaultValue={editingStation.personnel}
                    className="w-full bg-[#0a0e17] border border-border rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-purple-500 text-slate-200"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Patrol Units</label>
                  <input
                    type="text"
                    name="units"
                    required
                    defaultValue={editingStation.units}
                    className="w-full bg-[#0a0e17] border border-border rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-purple-500 text-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Hotline Number</label>
                <input
                  type="text"
                  name="phone"
                  required
                  defaultValue={editingStation.phone}
                  className="w-full bg-[#0a0e17] border border-border rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-purple-500 text-slate-200"
                />
              </div>

              <div className="flex gap-2.5 pt-3 border-t border-border">
                <button
                  type="button"
                  onClick={() => setEditingStation(null)}
                  className="bg-secondary border border-border hover:bg-muted text-foreground font-bold px-4 py-2 rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-5 py-2 rounded-lg transition ml-auto"
                >
                  Save Sector Config
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {viewingRosterStation && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-xl w-full max-w-lg shadow-2xl overflow-hidden text-foreground">
            <div className="bg-secondary/60 px-5 py-3.5 border-b border-border flex justify-between items-center">
              <h3 className="text-xs font-bold text-slate-200 font-mono flex items-center gap-2">
                <Users className="w-4 h-4 text-purple-500" />
                Active Tactical Roster: {viewingRosterStation.name}
              </h3>
              <button 
                onClick={() => setViewingRosterStation(null)}
                className="text-muted-foreground hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-5 space-y-4">
              <div className="border border-border rounded-lg overflow-hidden bg-[#0a0e17] text-[11px] font-sans">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-secondary/60 text-muted-foreground border-b border-border font-bold">
                      <th className="p-2.5">Officer Name</th>
                      <th className="p-2.5">Badge ID</th>
                      <th className="p-2.5">Shift</th>
                      <th className="p-2.5">Duty Status</th>
                      <th className="p-2.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(rosters[viewingRosterStation.id] || []).map((officer, index) => (
                      <tr key={index} className="border-b border-border/50 hover:bg-secondary/25 transition">
                        <td className="p-2.5">
                          <span className="font-semibold text-slate-200 block">{officer.name}</span>
                          <span className="text-[9px] text-muted-foreground">{officer.rank}</span>
                        </td>
                        <td className="p-2.5 font-mono text-slate-300">{officer.badge}</td>
                        <td className="p-2.5 text-slate-400">{officer.shift}</td>
                        <td className="p-2.5">
                          <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ${
                            officer.status === 'Active Duty' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                            officer.status === 'On Patrol' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                            'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          }`}>
                            {officer.status}
                          </span>
                        </td>
                        <td className="p-2.5 text-right">
                          <button
                            onClick={() => {
                              const nextStatus = officer.status === 'Active Duty' ? 'On Patrol' : 
                                                 officer.status === 'On Patrol' ? 'On Leave' : 'Active Duty';
                              
                              setRosters(prev => {
                                const list = [...(prev[viewingRosterStation.id] || [])];
                                list[index] = { ...list[index], status: nextStatus };
                                return { ...prev, [viewingRosterStation.id]: list };
                              });
                              triggerToast(`Updated duty status for ${officer.name}.`);
                            }}
                            className="bg-secondary hover:bg-[#1a2236] border border-border text-slate-300 px-2 py-0.5 rounded text-[9px] font-bold transition"
                          >
                            Toggle Status
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setViewingRosterStation(null)}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-4 py-2 rounded-lg text-xs transition"
                >
                  Close Roster
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
