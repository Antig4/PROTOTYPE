import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  AlertTriangle, 
  MapPin, 
  Phone, 
  CheckSquare, 
  Search, 
  Trash2, 
  Compass, 
  ExternalLink,
  Calendar,
  CheckCircle2,
  X,
  TrendingUp,
  UserCheck
} from 'lucide-react';

interface BCPOPortalProps {
  citizenReports: any[];
  onMarkSeen: (id: string) => void;
  onUpdateReport: (id: string, updatedFields: Partial<any>) => void;
  onDeleteReport: (id: string) => void;
}

export const BCPOPortal: React.FC<BCPOPortalProps> = ({
  citizenReports,
  onMarkSeen,
  onUpdateReport,
  onDeleteReport
}) => {
  const [activeTab, setActiveTab] = useState<'reports' | 'validation' | 'gis' | 'dispatch' | 'calls'>('reports');
  
  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');

  // Selected report for side details
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);

  // Validation Wizard Modal state
  const [validatingReportId, setValidatingReportId] = useState<string | null>(null);
  const [validationStep, setValidationStep] = useState(1);
  const [validationPriority, setValidationPriority] = useState('High');
  const [validationNotes, setValidationNotes] = useState<Record<number, string>>({
    1: '', 2: '', 3: '', 4: '', 5: ''
  });
  const [validationCompleted, setValidationCompleted] = useState(false);

  // GIS Map interactive states
  const [gisSelectedIncidentId, setGisSelectedIncidentId] = useState<string | null>(null);
  const [gisFilters, setGisFilters] = useState({ showStations: true, showHotspots: true, showRoads: true });

  // Call state
  const [activeCallId, setActiveCallId] = useState<string | null>(null);
  const [callTimer, setCallTimer] = useState(0);

  // Clock
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Timer for Call active state
  useEffect(() => {
    let interval: any = null;
    if (activeCallId) {
      interval = setInterval(() => {
        setCallTimer((prev) => prev + 1);
      }, 1000);
    } else {
      setCallTimer(0);
    }
    return () => clearInterval(interval);
  }, [activeCallId]);

  const formatCallDuration = (sec: number) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const newReports = citizenReports.filter(r => r.isNew);
  const pendingValidationReports = citizenReports.filter(r => r.status === 'Submitted' || r.status === 'Under Validation');
  const verifiedReports = citizenReports.filter(r => r.status === 'Verified');

  const handleMarkAllSeen = () => {
    newReports.forEach(r => onMarkSeen(r.id));
  };

  const handleRowClick = (id: string) => {
    setSelectedReportId(id);
    const rep = citizenReports.find(r => r.id === id);
    if (rep && rep.isNew) {
      onMarkSeen(id);
    }
  };

  const startValidation = (id: string) => {
    setValidatingReportId(id);
    setValidationStep(1);
    setValidationCompleted(false);
    onUpdateReport(id, { status: 'Under Validation' });
  };

  const handleNextStep = () => {
    if (validationStep < 5) {
      setValidationStep(validationStep + 1);
    } else {
      // Authorize Dispatch
      if (validatingReportId) {
        onUpdateReport(validatingReportId, { 
          status: 'Verified', 
          priority: validationPriority,
          desc: citizenReports.find(r => r.id === validatingReportId)?.desc + `\n[Validation Notes]: ${Object.values(validationNotes).filter(Boolean).join(' | ')}`
        });
      }
      setValidationCompleted(true);
    }
  };

  const handleCloseValidation = () => {
    setValidatingReportId(null);
    setValidationStep(1);
    setValidationCompleted(false);
  };

  const handleCallReporter = (id: string) => {
    if (activeCallId === id) {
      setActiveCallId(null);
    } else {
      setActiveCallId(id);
      setCallTimer(0);
    }
  };

  // Mock static Call Log Data
  const callLogs = [
    { id: 'call-1', name: 'Maria Santos', ref: 'BCR-2026-1082', outcome: 'Confirmed', time: '13:45', duration: '02:14', officer: 'PO1 Reyes', notes: 'Reporter confirmed active theft. Suspect fled on foot heading North.' },
    { id: 'call-2', name: 'Juan dela Cruz', ref: 'BCR-2026-1081', outcome: 'Confirmed', time: '13:10', duration: '03:45', officer: 'PO2 Garcia', notes: 'Physical violence resolved, medical team dispatched.' },
    { id: 'call-3', name: 'Ana Reyes', ref: 'BCR-2026-1080', outcome: 'Pending', time: '12:50', duration: '01:05', officer: 'PO1 Reyes', notes: 'Line cut off during verification. Attempting call back.' }
  ];

  // Filters application
  const filteredReports = citizenReports.filter(report => {
    const matchesSearch = report.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          report.reporter.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          report.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || report.status === statusFilter;
    const matchesPriority = priorityFilter === 'All' || report.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const selectedReport = citizenReports.find(r => r.id === selectedReportId) || citizenReports[0];

  // Map settings
  const stations = [
    { id: 'main', name: 'BCPO Main', x: 250, y: 180, color: 'bg-amber-500' },
    { id: 'ps1', name: 'PS-1 Libertad', x: 120, y: 320, color: 'bg-blue-500' },
    { id: 'ps2', name: 'PS-2 Baan', x: 480, y: 220, color: 'bg-green-500' },
    { id: 'ps3', name: 'PS-3 Mahogany', x: 380, y: 440, color: 'bg-red-500' }
  ];

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden bg-background text-foreground">
      {/* HEADER */}
      <header className="bg-[#0f172a] px-6 py-4 border-b-3 border-amber-500 flex items-center justify-between shrink-0 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="bg-amber-500 p-2 rounded-lg text-slate-950">
            <Shield className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white font-mono flex items-center gap-2 m-0 leading-none">
              BUTUAN CITY POLICE DISTRICT
              <span className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-[10px] px-2 py-0.5 rounded-full font-sans tracking-widest font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> LIVE NODE
              </span>
            </h1>
            <p className="text-xs text-muted-foreground font-mono mt-1">EMRS Tactical Personnel Control Portal</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-right">
            <span className="text-xs text-slate-400 block uppercase font-bold text-[9px] tracking-wider">Tactical Time</span>
            <span className="font-mono text-sm text-amber-500 font-bold">{currentTime}</span>
          </div>

          <div className="flex items-center gap-2">
            {pendingValidationReports.length > 0 && (
              <span className="bg-red-500/20 border border-red-500/30 text-red-500 text-xs font-bold px-3 py-1.5 rounded-lg animate-pulse">
                {pendingValidationReports.length} PENDING VALIDATION
              </span>
            )}
          </div>
        </div>
      </header>

      {/* NEW REPORT ALERTS BAR */}
      {newReports.length > 0 && (
        <div className="bg-red-500 text-white px-6 py-2.5 flex justify-between items-center shrink-0 shadow-md animate-pulse">
          <div className="flex items-center gap-2 text-sm font-bold">
            <AlertTriangle className="w-4 h-4" />
            <span>{newReports.length} new emergency report(s) submitted via mobile app — review and validate now</span>
          </div>
          <button 
            onClick={handleMarkAllSeen}
            className="bg-white text-red-700 hover:bg-slate-50 text-xs font-bold px-3 py-1 rounded transition shadow"
          >
            Mark Seen
          </button>
        </div>
      )}

      {/* SUB TAB NAVIGATION */}
      <div className="bg-[#111827] border-b border-border px-6 flex justify-between items-center shrink-0">
        <nav className="flex gap-1 py-2">
          {[
            { id: 'reports', label: 'Tactical Reports', count: citizenReports.length },
            { id: 'validation', label: 'Validation Queue', count: pendingValidationReports.length },
            { id: 'gis', label: 'GIS Live Map', count: 0 },
            { id: 'dispatch', label: 'Smart Dispatch', count: verifiedReports.length },
            { id: 'calls', label: 'Telemetry Call Log', count: callLogs.length }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 border ${
                activeTab === tab.id 
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-inner' 
                  : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-secondary/50'
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className="bg-emerald-500/25 text-emerald-300 text-[10px] px-1.5 py-0.2 rounded-full font-mono">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* PORTAL BODY CONTAINER */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* TAB 1: REPORTS */}
        {activeTab === 'reports' && (
          <div className="flex-1 flex overflow-hidden">
            {/* Left reports table */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4">
              
              {/* FILTERS */}
              <div className="bg-secondary/40 border border-border p-4 rounded-xl flex flex-wrap gap-4 items-center justify-between">
                <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search by ID, Reporter, Location..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-background border border-border text-xs px-3 py-2 rounded-lg w-full focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
                <div className="flex gap-3">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="bg-background border border-border text-xs px-3 py-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-foreground"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Submitted">Submitted</option>
                    <option value="Under Validation">Under Validation</option>
                    <option value="Verified">Verified</option>
                    <option value="Dispatched">Dispatched</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Closed">Closed</option>
                  </select>

                  <select
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value)}
                    className="bg-background border border-border text-xs px-3 py-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-foreground"
                  >
                    <option value="All">All Priorities</option>
                    <option value="Critical">Critical</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              </div>

              {/* TABLE */}
              <div className="border border-border rounded-xl overflow-hidden bg-card">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-secondary/60 text-muted-foreground border-b border-border">
                      <th className="p-3">Ref ID</th>
                      <th className="p-3">Reporter</th>
                      <th className="p-3">Category</th>
                      <th className="p-3 flex items-center gap-1">Location</th>
                      <th className="p-3">Priority</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredReports.map((report) => (
                      <tr 
                        key={report.id}
                        onClick={() => handleRowClick(report.id)}
                        className={`border-b border-border/50 cursor-pointer hover:bg-secondary/45 transition-colors ${
                          selectedReportId === report.id ? 'bg-secondary/80' : ''
                        } ${report.isNew ? 'bg-red-500/5' : ''}`}
                      >
                        <td className="p-3 font-mono font-bold text-amber-500 flex items-center gap-1.5">
                          {report.isNew && (
                            <span className="bg-red-500 text-white text-[8px] px-1 py-0.2 rounded font-sans animate-pulse font-black">NEW</span>
                          )}
                          {report.id}
                        </td>
                        <td className="p-3 font-medium">{report.reporter}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-muted border border-border">
                            {report.category}
                          </span>
                        </td>
                        <td className="p-3 text-slate-300">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                            {report.location}
                          </span>
                        </td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            report.priority === 'Critical' ? 'bg-red-500/10 border border-red-500/30 text-red-500' :
                            report.priority === 'High' ? 'bg-amber-500/10 border border-amber-500/30 text-amber-500' :
                            report.priority === 'Medium' ? 'bg-blue-500/10 border border-blue-500/30 text-blue-500' :
                            'bg-emerald-500/10 border border-emerald-500/30 text-emerald-500'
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
                    {filteredReports.length === 0 && (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-muted-foreground italic">No matching emergency reports found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right details panel */}
            <div className="w-80 border-l border-border bg-[#0b0f19] p-6 overflow-y-auto space-y-6 shrink-0">
              {selectedReport ? (
                <>
                  <div className="border-b border-border pb-4">
                    <span className="text-[10px] text-muted-foreground font-mono uppercase">Telemetry File</span>
                    <h3 className="text-base font-mono font-bold text-amber-500 mt-1">{selectedReport.id}</h3>
                    <div className="flex gap-2 mt-2">
                      <span className="bg-secondary px-2.5 py-0.5 rounded text-[10px] border border-border">
                        {selectedReport.zone}
                      </span>
                      <span className="bg-secondary px-2.5 py-0.5 rounded text-[10px] border border-border">
                        {selectedReport.station}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4 text-xs">
                    <div>
                      <span className="text-muted-foreground block text-[9px] uppercase">Incident Category</span>
                      <span className="font-bold text-sm block mt-0.5">{selectedReport.category}</span>
                    </div>

                    <div>
                      <span className="text-muted-foreground block text-[9px] uppercase">Reporter Profile</span>
                      <span className="font-bold block text-slate-200">{selectedReport.reporter}</span>
                      <span className="text-muted-foreground text-[10px] font-mono mt-0.5 block">{selectedReport.contact}</span>
                    </div>

                    <div>
                      <span className="text-muted-foreground block text-[9px] uppercase">GPS Coordinates</span>
                      <span className="font-mono text-emerald-400 font-semibold block">{selectedReport.coords}</span>
                    </div>

                    <div>
                      <span className="text-muted-foreground block text-[9px] uppercase">Full Description</span>
                      <p className="bg-secondary/30 border border-border p-3 rounded-lg text-slate-300 mt-1 leading-relaxed italic">
                        "{selectedReport.desc}"
                      </p>
                    </div>

                    <div>
                      <span className="text-muted-foreground block text-[9px] uppercase">Incident Telemetry</span>
                      <div className="grid grid-cols-2 gap-2 mt-1 font-mono text-[10px] bg-black/20 p-2.5 rounded border border-border/30">
                        <div>X Coordinate: {selectedReport.x}</div>
                        <div>Y Coordinate: {selectedReport.y}</div>
                        <div>Logged: {selectedReport.date}</div>
                        <div>Timestamp: {selectedReport.time}</div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border flex flex-col gap-2">
                    {(selectedReport.status === 'Submitted' || selectedReport.status === 'Under Validation') && (
                      <button
                        onClick={() => startValidation(selectedReport.id)}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded-lg transition text-xs flex items-center justify-center gap-1.5"
                      >
                        <CheckSquare className="w-4 h-4" /> Begin Validation
                      </button>
                    )}
                    <button
                      onClick={() => handleCallReporter(selectedReport.id)}
                      className={`font-bold py-2 rounded-lg transition text-xs flex items-center justify-center gap-1.5 ${
                        activeCallId === selectedReport.id 
                          ? 'bg-red-600 hover:bg-red-700 text-white' 
                          : 'bg-secondary hover:bg-muted border border-border text-foreground'
                      }`}
                    >
                      <Phone className="w-4 h-4" /> 
                      {activeCallId === selectedReport.id ? 'End Verification Call' : 'Call Reporter'}
                    </button>
                    <button
                      onClick={() => { setSelectedReportId(selectedReport.id); setActiveTab('gis'); }}
                      className="border border-border hover:bg-secondary/40 text-slate-300 font-bold py-2 rounded-lg transition text-xs flex items-center justify-center gap-1.5"
                    >
                      <MapPin className="w-4 h-4" /> View on GIS Map
                    </button>
                    <button
                      onClick={() => {
                        if(confirm('Are you sure you want to delete this incident log?')) {
                          onDeleteReport(selectedReport.id);
                          setSelectedReportId(null);
                        }
                      }}
                      className="border border-red-500/30 text-red-500 hover:bg-red-500/10 font-bold py-2 rounded-lg transition text-xs flex items-center justify-center gap-1.5"
                    >
                      <Trash2 className="w-4 h-4" /> Delete Incident Log
                    </button>
                  </div>
                </>
              ) : (
                <div className="h-full flex items-center justify-center text-center text-muted-foreground italic">
                  Select a report to view coordinates and telemetry actions.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: VALIDATION QUEUE */}
        {activeTab === 'validation' && (
          <div className="flex-1 p-6 overflow-y-auto space-y-6">
            
            {/* Info panel */}
            <div className="bg-[#111827] border border-border p-4 rounded-xl">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Tactical Assessment Framework</h3>
              <div className="grid grid-cols-5 gap-2 text-center text-[10px] font-semibold text-muted-foreground font-mono">
                <div className="bg-secondary/40 p-2 rounded border border-border/40">Step 1: Reporter Contact</div>
                <div className="bg-secondary/40 p-2 rounded border border-border/40">Step 2: Incident Validity</div>
                <div className="bg-secondary/40 p-2 rounded border border-border/40">Step 3: GIS Coords</div>
                <div className="bg-secondary/40 p-2 rounded border border-border/40">Step 4: Threat Matrix</div>
                <div className="bg-secondary/40 p-2 rounded border border-border/40">Step 5: Authorization</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {pendingValidationReports.map(report => (
                <div key={report.id} className="bg-card border border-border rounded-xl p-4 flex flex-col justify-between shadow-sm">
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <span className="font-mono text-xs font-bold text-amber-500">{report.id}</span>
                        <span className="bg-secondary border border-border px-1.5 py-0.2 rounded text-[9px] text-muted-foreground font-mono ml-2">
                          {report.zone}
                        </span>
                      </div>
                      <span className="bg-amber-500/10 text-amber-500 font-mono text-[9px] px-2 py-0.5 rounded font-bold">
                        {report.status}
                      </span>
                    </div>

                    <h4 className="text-xs font-bold text-slate-200">{report.category}</h4>
                    <p className="text-[11px] text-slate-400 line-clamp-2 mt-1.5">"{report.desc}"</p>

                    <div className="mt-4 pt-3 border-t border-border/40 text-[11px] space-y-1.5">
                      <div className="flex justify-between text-slate-400">
                        <span>Reporter:</span>
                        <span className="font-semibold text-slate-200">{report.reporter}</span>
                      </div>
                      <div className="flex justify-between text-slate-400">
                        <span>Contact:</span>
                        <span className="font-mono text-slate-200">{report.contact}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-4 pt-3 border-t border-border/40">
                    <button
                      onClick={() => startValidation(report.id)}
                      className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-1.5 rounded text-xs flex items-center justify-center gap-1.5 transition"
                    >
                      <CheckSquare className="w-3.5 h-3.5" /> Validate
                    </button>
                    <button
                      onClick={() => handleCallReporter(report.id)}
                      className="bg-secondary border border-border hover:bg-muted text-foreground p-1.5 rounded transition"
                      title="Call Reporter"
                    >
                      <Phone className="w-3.5 h-3.5 text-slate-300" />
                    </button>
                  </div>
                </div>
              ))}
              {pendingValidationReports.length === 0 && (
                <div className="col-span-full bg-secondary/20 border border-border border-dashed p-12 text-center text-muted-foreground italic rounded-xl">
                  Validation Queue Empty. No emergency reports pending dispatch validation.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: GIS MAP */}
        {activeTab === 'gis' && (
          <div className="flex-1 flex overflow-hidden">
            {/* Map Frame */}
            <div className="flex-1 p-6 relative overflow-hidden bg-slate-950 flex items-center justify-center">
              
              {/* GIS Overlay Controls */}
              <div className="absolute top-8 left-8 bg-[#0b0f19]/90 border border-border p-3 rounded-lg z-10 space-y-2.5 w-48 shadow-lg">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block">Telemetry Filters</span>
                <label className="flex items-center gap-2 text-xs cursor-pointer select-none">
                  <input 
                    type="checkbox" 
                    checked={gisFilters.showStations}
                    onChange={(e) => setGisFilters({ ...gisFilters, showStations: e.target.checked })}
                    className="accent-emerald-500 rounded border-border" 
                  />
                  <span>Police Stations</span>
                </label>
                <label className="flex items-center gap-2 text-xs cursor-pointer select-none">
                  <input 
                    type="checkbox" 
                    checked={gisFilters.showHotspots}
                    onChange={(e) => setGisFilters({ ...gisFilters, showHotspots: e.target.checked })}
                    className="accent-emerald-500 rounded border-border" 
                  />
                  <span>Crime Hotspots</span>
                </label>
                <label className="flex items-center gap-2 text-xs cursor-pointer select-none">
                  <input 
                    type="checkbox" 
                    checked={gisFilters.showRoads}
                    onChange={(e) => setGisFilters({ ...gisFilters, showRoads: e.target.checked })}
                    className="accent-emerald-500 rounded border-border" 
                  />
                  <span>Transit Grids</span>
                </label>
              </div>

              {/* Vector Compass */}
              <div className="absolute bottom-8 left-8 text-muted-foreground flex flex-col items-center opacity-70 z-10 pointer-events-none">
                <Compass className="w-8 h-8 animate-spin" style={{ animationDuration: '60s' }} />
                <span className="text-[9px] font-mono mt-1 tracking-wider">Tactical North</span>
              </div>

              {/* Map Canvas */}
              <div className="w-full max-w-[650px] aspect-[4/3] relative border border-border bg-slate-900/60 rounded-xl p-4 overflow-hidden shadow-2xl">
                <svg className="w-full h-full text-slate-800" viewBox="0 0 600 450">
                  {/* City polygon outline */}
                  <polygon 
                    points="50,150 150,50 350,70 550,150 500,350 350,420 150,380 50,300"
                    fill="none"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="3"
                    strokeDasharray="4 4"
                  />

                  {/* Road Grid lines */}
                  {gisFilters.showRoads && (
                    <g opacity="0.3" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5">
                      {/* Main Avenues */}
                      <line x1="50" y1="180" x2="550" y2="180" /> {/* J. Rosales Ave */}
                      <line x1="120" y1="50" x2="120" y2="400" /> {/* Libertad Road */}
                      <line x1="380" y1="50" x2="380" y2="430" /> {/* Mahogany Road */}
                      <line x1="480" y1="80" x2="480" y2="380" /> {/* Baan Highway */}
                      {/* Agusan River Bridge diagonal */}
                      <line x1="320" y1="50" x2="450" y2="280" strokeWidth="3" stroke="rgba(59,130,246,0.3)" /> 
                    </g>
                  )}

                  {/* Road Label Texts */}
                  {gisFilters.showRoads && (
                    <g opacity="0.4" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="JetBrains Mono">
                      <text x="260" y="175">J. Rosales Ave</text>
                      <text x="60" y="340" transform="rotate(-90, 60, 340)">Libertad Rd</text>
                      <text x="490" y="240" transform="rotate(90, 490, 240)">Baan Highway</text>
                      <text x="365" y="390" transform="rotate(-90, 365, 390)">Mahogany St</text>
                      <text x="420" y="220" transform="rotate(40, 420, 220)">Agusan River Bridge</text>
                    </g>
                  )}

                  {/* Station Coverage Dashed Circles */}
                  {gisFilters.showStations && (
                    <g opacity="0.2">
                      {stations.map(st => (
                        <circle 
                          key={st.id} 
                          cx={st.x} 
                          cy={st.y} 
                          r="60" 
                          fill="none" 
                          stroke="rgba(255,255,255,0.3)" 
                          strokeWidth="1.5" 
                          strokeDasharray="3 3" 
                        />
                      ))}
                    </g>
                  )}

                  {/* Stations */}
                  {gisFilters.showStations && (
                    <g>
                      {stations.map(st => (
                        <g key={st.id}>
                          {/* Station square */}
                          <rect 
                            x={st.x - 6} 
                            y={st.y - 6} 
                            width="12" 
                            height="12" 
                            className="fill-indigo-500 stroke-white" 
                            strokeWidth="1.5"
                          />
                          <text 
                            x={st.x + 8} 
                            y={st.y + 4} 
                            fill="rgba(255,255,255,0.8)" 
                            fontSize="8" 
                            fontWeight="bold" 
                            fontFamily="sans-serif"
                          >
                            {st.name}
                          </text>
                        </g>
                      ))}
                    </g>
                  )}

                  {/* Incident Markers */}
                  {citizenReports.map(report => {
                    const isSelected = gisSelectedIncidentId === report.id;
                    const isCritical = report.priority === 'Critical';
                    
                    // Simple logic to place incidents on map
                    let mx = report.x || 300;
                    let my = report.y || 200;

                    return (
                      <g 
                        key={report.id} 
                        className="cursor-pointer"
                        onClick={() => setGisSelectedIncidentId(report.id)}
                      >
                        {/* Pulsing ring for critical priority */}
                        {isCritical && (
                          <circle 
                            cx={mx} 
                            cy={my} 
                            r="14" 
                            className="fill-none stroke-red-500 opacity-60 animate-ping" 
                            strokeWidth="1.5" 
                          />
                        )}
                        {/* Selected overlay ring */}
                        {isSelected && (
                          <circle 
                            cx={mx} 
                            cy={my} 
                            r="10" 
                            className="fill-none stroke-amber-500 opacity-80" 
                            strokeWidth="2.5" 
                          />
                        )}
                        {/* Main marker circle */}
                        <circle 
                          cx={mx} 
                          cy={my} 
                          r="6" 
                          className={`stroke-white ${
                            report.priority === 'Critical' ? 'fill-red-500' :
                            report.priority === 'High' ? 'fill-amber-500' :
                            report.priority === 'Medium' ? 'fill-blue-500' :
                            'fill-emerald-500'
                          }`}
                          strokeWidth="1"
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Right side GIS details */}
            <div className="w-80 border-l border-border bg-[#0b0f19] p-6 overflow-y-auto space-y-6 shrink-0">
              {gisSelectedIncidentId ? (
                (() => {
                  const r = citizenReports.find(x => x.id === gisSelectedIncidentId);
                  if (!r) return null;
                  return (
                    <div className="space-y-5">
                      <div className="flex justify-between items-start border-b border-border pb-3">
                        <div>
                          <span className="text-[10px] text-muted-foreground font-mono block">GPS SECTOR DETECT</span>
                          <span className="font-bold text-amber-500 font-mono text-xs">{r.id}</span>
                        </div>
                        <button 
                          onClick={() => setGisSelectedIncidentId(null)}
                          className="text-muted-foreground hover:text-white"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="text-xs space-y-3">
                        <div>
                          <span className="text-muted-foreground block text-[9px] uppercase">Incident Location</span>
                          <span className="font-bold text-slate-200 flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3.5 h-3.5 text-red-500" />
                            {r.location}
                          </span>
                        </div>
                        <div>
                          <span className="text-muted-foreground block text-[9px] uppercase">Category</span>
                          <span className="font-bold text-slate-100">{r.category}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground block text-[9px] uppercase">Details / Description</span>
                          <p className="text-slate-400 bg-secondary/20 border p-2.5 rounded italic">"{r.desc}"</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground block text-[9px] uppercase">Threat Severity</span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            r.priority === 'Critical' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                            r.priority === 'High' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                            'bg-blue-500/10 text-blue-400'
                          }`}>
                            {r.priority} Priority
                          </span>
                        </div>
                        <div>
                          <span className="text-muted-foreground block text-[9px] uppercase">Status</span>
                          <span className="font-bold text-slate-300 font-mono">{r.status}</span>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-border flex flex-col gap-2">
                        {(r.status === 'Submitted' || r.status === 'Under Validation') && (
                          <button
                            onClick={() => startValidation(r.id)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded-lg transition text-xs flex items-center justify-center gap-1"
                          >
                            Validate Report
                          </button>
                        )}
                        <button
                          onClick={() => { setSelectedReportId(r.id); setActiveTab('reports'); }}
                          className="bg-secondary hover:bg-muted border border-border text-foreground font-bold py-2 rounded-lg transition text-xs text-center block"
                        >
                          View Full Details
                        </button>
                      </div>
                    </div>
                  );
                })()
              ) : (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">Butuan City Sectors</h3>
                    <div className="space-y-2">
                      {[
                        { name: 'Sector Alpha - Main', status: 'Optimal', coverage: 'J. Rosales, City Hall, downtown' },
                        { name: 'Sector Bravo - Libertad', status: 'Optimal', coverage: 'Robinsons, Libertad, highway west' },
                        { name: 'Sector Charlie - Baan', status: 'Moderate', coverage: 'Baan, Agusan bridge, highway east' },
                        { name: 'Sector Delta - Mahogany', status: 'Optimal', coverage: 'Mahogany, riverside, forest south' }
                      ].map((sec, i) => (
                        <div key={i} className="bg-card border border-border rounded-lg p-2.5 text-xs">
                          <div className="flex justify-between items-center font-bold">
                            <span className="text-slate-200">{sec.name}</span>
                            <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded">
                              {sec.status}
                            </span>
                          </div>
                          <p className="text-[10px] text-muted-foreground mt-1">{sec.coverage}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-border pt-4 text-xs">
                    <h4 className="font-bold text-slate-300 uppercase text-[9px] tracking-wider mb-2">GIS Hotspot Analysis</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      Emerging crime cluster detected near <span className="text-amber-500 font-semibold font-mono">J. Rosales Ave</span> sector. Smart Patrol dispatch has been initialized.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: SMART DISPATCH */}
        {activeTab === 'dispatch' && (
          <div className="flex-1 p-6 overflow-y-auto space-y-6">
            
            <div className="flex items-center gap-2 pb-2 border-b border-border">
              <TrendingUp className="w-5 h-5 text-emerald-500" />
              <div>
                <h3 className="text-sm font-bold text-slate-200 m-0">Smart Patrol & Dispatch System</h3>
                <p className="text-xs text-muted-foreground">Tactical Unit Routing based on sector distance</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {verifiedReports.map(report => {
                // Determine recommended station
                let recommendedStation = 'BCPO Main Station';
                let distance = '0.8 km';
                let eta = '4 mins';
                let availUnits = '2 / 5 active';
                
                if (report.location.toLowerCase().includes('libertad') || report.location.toLowerCase().includes('robinsons')) {
                  recommendedStation = 'PS-1 Libertad Station';
                  distance = '1.4 km';
                  eta = '6 mins';
                  availUnits = '3 / 4 active';
                } else if (report.location.toLowerCase().includes('baan') || report.location.toLowerCase().includes('bridge')) {
                  recommendedStation = 'PS-2 Baan Station';
                  distance = '2.1 km';
                  eta = '9 mins';
                  availUnits = '1 / 3 active';
                } else if (report.location.toLowerCase().includes('mahogany')) {
                  recommendedStation = 'PS-3 Mahogany Station';
                  distance = '3.7 km';
                  eta = '14 mins';
                  availUnits = '2 / 2 active';
                }

                const isDispatched = report.status === 'Dispatched';

                return (
                  <div key={report.id} className="bg-card border border-border rounded-xl p-5 space-y-4 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="font-mono text-xs font-bold text-amber-500">{report.id}</span>
                          <span className="bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] px-2 py-0.2 rounded font-bold ml-2">
                            {report.priority}
                          </span>
                        </div>
                        <span className="bg-blue-500/10 border border-blue-500/30 text-blue-400 font-mono text-[9px] px-2 py-0.5 rounded font-bold uppercase">
                          {report.status}
                        </span>
                      </div>

                      <div className="mt-3 text-xs">
                        <h4 className="font-bold text-slate-200 text-sm">{report.category}</h4>
                        <p className="text-slate-400 mt-1 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-500" />
                          {report.location}
                        </p>
                        <p className="text-slate-500 mt-2 bg-black/10 p-2.5 rounded border border-border/30 italic">
                          "{report.desc}"
                        </p>
                      </div>

                      {/* Recommend Station details */}
                      <div className="mt-4 border border-emerald-500/20 bg-emerald-500/5 rounded-lg p-3 space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-wider">Recommended Station</span>
                          <span className="bg-emerald-500 text-slate-950 text-[8px] px-1.5 py-0.2 rounded font-bold uppercase tracking-wider">NEAREST</span>
                        </div>
                        <h5 className="text-xs font-bold text-slate-100">{recommendedStation}</h5>
                        <div className="grid grid-cols-3 gap-2 pt-1.5 text-center text-[10px] font-mono text-slate-300">
                          <div className="bg-secondary/40 p-1 border rounded">
                            <span className="text-slate-400 text-[8px] block">Distance</span>
                            {distance}
                          </div>
                          <div className="bg-secondary/40 p-1 border rounded">
                            <span className="text-slate-400 text-[8px] block">ETA</span>
                            {eta}
                          </div>
                          <div className="bg-secondary/40 p-1 border rounded">
                            <span className="text-slate-400 text-[8px] block">Units</span>
                            {availUnits}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-border/40">
                      <button
                        onClick={() => {
                          if (!isDispatched) {
                            onUpdateReport(report.id, { status: 'Dispatched' });
                          }
                        }}
                        disabled={isDispatched}
                        className={`w-full py-2 rounded-lg font-bold transition text-xs text-center block ${
                          isDispatched 
                            ? 'bg-emerald-600 text-white cursor-default' 
                            : 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                        }`}
                      >
                        {isDispatched ? '✓ Dispatched to Station' : `Dispatch to ${recommendedStation.split(' ')[0]}`}
                      </button>
                    </div>
                  </div>
                );
              })}
              {verifiedReports.length === 0 && (
                <div className="col-span-full bg-secondary/20 border border-border border-dashed p-12 text-center text-muted-foreground italic rounded-xl">
                  No verified incidents waiting for dispatch routing. Submit/validate reports to verify them.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 5: CALL LOG */}
        {activeTab === 'calls' && (
          <div className="flex-1 p-6 overflow-y-auto space-y-6">
            
            <div className="flex justify-between items-center pb-2 border-b border-border">
              <div>
                <h3 className="text-sm font-bold text-slate-200 m-0">Radio Telemetry & Verification Call Logs</h3>
                <p className="text-xs text-muted-foreground">Verification recordings logs for incoming mobile distress signals</p>
              </div>
            </div>

            <div className="space-y-4">
              {callLogs.map(call => {
                const isActive = activeCallId === call.ref;
                return (
                  <div 
                    key={call.id} 
                    className={`bg-card border rounded-xl p-4 transition-all ${
                      isActive ? 'border-red-500 bg-red-500/5 shadow-md shadow-red-500/5' : 'border-border'
                    }`}
                  >
                    <div className="flex flex-wrap justify-between items-start gap-4">
                      
                      {/* Avatar & Reporter details */}
                      <div className="flex gap-3 items-start">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm text-white shrink-0 ${
                          isActive ? 'bg-red-600 animate-pulse' : 'bg-slate-700'
                        }`}>
                          {call.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-200 m-0">{call.name}</h4>
                          <span className="font-mono text-amber-500 text-[10px] font-bold block mt-0.5">{call.ref}</span>
                          <p className="text-[11px] text-slate-400 mt-2 bg-black/10 p-2.5 rounded border border-border/30 italic">
                            {call.notes}
                          </p>
                        </div>
                      </div>

                      {/* Stat summary grid */}
                      <div className="flex flex-wrap gap-2 text-center font-mono text-[10px] text-slate-300">
                        <div className="bg-secondary/40 border border-border p-2 rounded w-20">
                          <span className="text-slate-400 text-[8px] block">Time</span>
                          {call.time}
                        </div>
                        <div className="bg-secondary/40 border border-border p-2 rounded w-20">
                          <span className="text-slate-400 text-[8px] block">Duration</span>
                          {isActive ? formatCallDuration(callTimer) : call.duration}
                        </div>
                        <div className="bg-secondary/40 border border-border p-2 rounded w-20">
                          <span className="text-slate-400 text-[8px] block">Officer</span>
                          {call.officer}
                        </div>
                        <div className="flex items-center">
                          <span className={`px-2 py-1 rounded text-[9px] font-bold uppercase tracking-wider ${
                            call.outcome === 'Confirmed' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                          }`}>
                            {call.outcome}
                          </span>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex flex-col gap-2 shrink-0 w-36">
                        <button
                          onClick={() => handleCallReporter(call.ref)}
                          className={`w-full py-1.5 rounded text-xs font-bold transition flex items-center justify-center gap-1 border ${
                            isActive 
                              ? 'bg-red-600 border-red-600 text-white' 
                              : 'bg-secondary hover:bg-muted border-border text-foreground'
                          }`}
                        >
                          <Phone className="w-3.5 h-3.5" />
                          {isActive ? 'Hang Up' : 'Call Back'}
                        </button>
                        {call.outcome === 'Pending' && (
                          <button
                            onClick={() => {
                              // Schedule follow up
                              alert('Scheduled tactical follow-up Call for Officer ' + call.officer);
                            }}
                            className="w-full bg-secondary border border-border hover:bg-muted text-foreground py-1.5 rounded text-xs font-bold transition flex items-center justify-center gap-1"
                          >
                            <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                            Follow-up
                          </button>
                        )}
                        <button
                          onClick={() => { setSelectedReportId(call.ref); setActiveTab('reports'); }}
                          className="w-full border border-border hover:bg-secondary/30 text-slate-300 py-1.5 rounded text-xs font-bold transition flex items-center justify-center gap-1"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          View Incident
                        </button>
                      </div>
                    </div>

                    {/* Active call waveform */}
                    {isActive && (
                      <div className="mt-4 pt-3 border-t border-red-500/20 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs font-bold text-red-500 font-mono">
                          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                          <span>TELEMETRY VERIFICATION IN PROGRESS...</span>
                        </div>
                        {/* Audio Waveform Simulator */}
                        <div className="flex items-end gap-0.5 h-6">
                          {[3, 5, 2, 7, 4, 8, 3, 6, 2, 8, 5, 3, 6, 4, 7, 2].map((h, i) => (
                            <div 
                              key={i} 
                              className="bg-red-500 w-0.5 rounded-t" 
                              style={{ 
                                height: `${h * 3}px`, 
                                animation: `pulse 0.4s ease-in-out infinite alternate`, 
                                animationDelay: `${i * 0.05}s` 
                              }} 
                            />
                          ))}
                        </div>
                      </div>
                    )}

                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>

      {/* VALIDATION WIZARD MODAL */}
      {validatingReportId && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-xl w-full max-w-xl shadow-2xl overflow-hidden text-foreground">
            
            {/* Modal Header */}
            <div className="bg-secondary/60 px-6 py-4 border-b border-border flex justify-between items-center">
              <div>
                <h3 className="text-sm font-bold text-slate-200 font-mono flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-emerald-500" />
                  Tactical Validation: {validatingReportId}
                </h3>
              </div>
              <button 
                onClick={handleCloseValidation}
                className="text-muted-foreground hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              
              {!validationCompleted ? (
                <div className="space-y-6">
                  {/* Step indicators */}
                  <div className="flex justify-between border-b border-border/60 pb-3">
                    {[1, 2, 3, 4, 5].map((step) => (
                      <button
                        key={step}
                        onClick={() => setValidationStep(step)}
                        className={`px-3 py-1 rounded text-xs font-bold font-mono transition ${
                          validationStep === step
                            ? 'bg-emerald-500 text-slate-950'
                            : 'bg-secondary text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        S{step}
                      </button>
                    ))}
                  </div>

                  {/* Step Panels */}
                  <div className="min-h-[160px] bg-secondary/20 p-4 rounded-lg border border-border/40">
                    
                    {validationStep === 1 && (
                      <div className="space-y-2 text-xs">
                        <h4 className="font-bold text-slate-200 uppercase text-[10px] tracking-wider text-emerald-400">Step 1: Reporter Contact Confirmation</h4>
                        <p className="text-slate-400">Verify identity of the citizen. Initiate telemetry callback and confirm willingness to testify.</p>
                        <div className="bg-black/20 p-2.5 rounded mt-2 text-[11px] font-mono">
                          <div>Reporter: {citizenReports.find(r => r.id === validatingReportId)?.reporter}</div>
                          <div>Phone Contact: {citizenReports.find(r => r.id === validatingReportId)?.contact}</div>
                        </div>
                      </div>
                    )}

                    {validationStep === 2 && (
                      <div className="space-y-2 text-xs">
                        <h4 className="font-bold text-slate-200 uppercase text-[10px] tracking-wider text-emerald-400">Step 2: Incident Validity Verification</h4>
                        <p className="text-slate-400">Analyze submitted telemetry log and description to verify if a crime or emergency has actually transpired.</p>
                        <div className="bg-black/20 p-2.5 rounded mt-2 text-[11px] font-mono italic">
                          "{citizenReports.find(r => r.id === validatingReportId)?.desc}"
                        </div>
                      </div>
                    )}

                    {validationStep === 3 && (
                      <div className="space-y-2 text-xs">
                        <h4 className="font-bold text-slate-200 uppercase text-[10px] tracking-wider text-emerald-400">Step 3: Location Verification</h4>
                        <p className="text-slate-400">Verify GPS coordinate grid sector against active coverage. Check for nearest physical police unit.</p>
                        <div className="bg-black/20 p-2.5 rounded mt-2 text-[11px] font-mono">
                          <div>Location: {citizenReports.find(r => r.id === validatingReportId)?.location}</div>
                          <div>Sector Coordinates: {citizenReports.find(r => r.id === validatingReportId)?.coords}</div>
                        </div>
                      </div>
                    )}

                    {validationStep === 4 && (
                      <div className="space-y-3 text-xs">
                        <h4 className="font-bold text-slate-200 uppercase text-[10px] tracking-wider text-emerald-400">Step 4: Threat Assessment Matrix</h4>
                        <p className="text-slate-400">Set the threat severity response matrix. Higher severity ensures prioritized dispatch routes.</p>
                        
                        <div className="flex gap-2 pt-2">
                          {['Critical', 'High', 'Medium', 'Low'].map((pr) => (
                            <button
                              key={pr}
                              type="button"
                              onClick={() => setValidationPriority(pr)}
                              className={`px-3 py-1.5 rounded font-mono font-bold text-[10px] border flex-1 transition ${
                                validationPriority === pr
                                  ? pr === 'Critical' ? 'bg-red-500 border-red-500 text-white' :
                                    pr === 'High' ? 'bg-amber-500 border-amber-500 text-slate-950' :
                                    pr === 'Medium' ? 'bg-blue-500 border-blue-500 text-white' :
                                    'bg-emerald-500 border-emerald-500 text-slate-950'
                                  : 'bg-secondary border-border text-muted-foreground hover:text-foreground'
                              }`}
                            >
                              {pr}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {validationStep === 5 && (
                      <div className="space-y-2 text-xs">
                        <h4 className="font-bold text-slate-200 uppercase text-[10px] tracking-wider text-emerald-400">Step 5: Dispatch Authorization</h4>
                        <p className="text-slate-400">Review all log notes. Authorize tactical police stations dispatch to routing nodes.</p>
                        <div className="bg-emerald-500/10 border border-emerald-500/30 p-2.5 rounded text-[11px] text-emerald-400">
                          Ready to route dispatch to the nearest command station unit.
                        </div>
                      </div>
                    )}

                  </div>

                  {/* Notes Area */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1.5">Assessment Notes (Step {validationStep})</label>
                    <textarea
                      rows={2}
                      value={validationNotes[validationStep]}
                      onChange={(e) => setValidationNotes({ ...validationNotes, [validationStep]: e.target.value })}
                      placeholder="Enter assessment comments for historical logs..."
                      className="w-full bg-[#0b0f19] border border-border rounded-lg text-xs p-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  {/* Modal Footer actions */}
                  <div className="flex gap-3 pt-3 border-t border-border">
                    <button
                      onClick={handleCloseValidation}
                      className="bg-secondary border border-border hover:bg-muted text-foreground text-xs font-bold px-4 py-2 rounded-lg transition"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleNextStep}
                      className="ml-auto bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-5 py-2 rounded-lg transition"
                    >
                      {validationStep < 5 ? 'Next Step' : 'Authorize Dispatch ✓'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-emerald-400 font-mono">VALIDATION COMPLETE & AUTHORIZED</h4>
                    <p className="text-xs text-slate-400 mt-1">Incident verified and routed to the Smart Dispatch queue.</p>
                  </div>
                  <button
                    onClick={handleCloseValidation}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-5 py-2 rounded-lg transition"
                  >
                    Close Panel
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

    </div>
  );
};
