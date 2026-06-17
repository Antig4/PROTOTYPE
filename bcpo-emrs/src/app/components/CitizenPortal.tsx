import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  MapPin, 
  Phone, 
  User, 
  Send, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Wifi, 
  Battery, 
  Radio,
  Loader2,
  X,
  Navigation,
  Compass,
  AlertOctagon,
  Check
} from 'lucide-react';

interface CitizenPortalProps {
  onReportSubmitted: (report: any) => void;
}

export const CitizenPortal: React.FC<CitizenPortalProps> = ({ onReportSubmitted }) => {
  // Navigation & GPS State
  const [gpsState, setGpsState] = useState<'idle' | 'locating' | 'found'>('idle');
  const [currentTime, setCurrentTime] = useState('17:21');
  
  // Station detailed view overlay
  const [activeStationDetail, setActiveStationDetail] = useState<any | null>(null);
  
  // Emergency report form modal state
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [formName, setFormName] = useState('');
  const [formContact, setFormContact] = useState('');
  const [formCategory, setFormCategory] = useState('Vehicular Accident');
  const [formDesc, setFormDesc] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedReport, setSubmittedReport] = useState<any | null>(null);

  // Simulated active call state
  const [activeCallScreen, setActiveCallScreen] = useState<string | null>(null);

  // Set system time on mockup status bar
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }));
    };
    updateTime();
    const timer = setInterval(updateTime, 60000);
    return () => clearInterval(timer);
  }, []);

  // Standard Butuan City EMRS Stations Database
  const stationsList = [
    { id: 1, name: 'BCPO Police Station 1', address: 'Libertad, Butuan City', hotline: '0998-111-1111', x: 80, y: 280, distance: '2.4 KM' },
    { id: 2, name: 'BCPO Police Station 2', address: 'Baan, Butuan City', hotline: '0998-222-2222', x: 260, y: 160, distance: '3.1 KM' },
    { id: 3, name: 'BCPO Police Station 3', address: 'J.C. Aquino Avenue, Butuan City', hotline: '0998-333-3333', x: 180, y: 220, distance: '1.2 KM', isNearest: true },
    { id: 4, name: 'BCPO Police Station 4', address: 'Mahogany, Butuan City', hotline: '0998-444-4444', x: 230, y: 320, distance: '4.0 KM' },
    { id: 5, name: 'BCPO Police Station 5', address: 'San Ignacio, Butuan City', hotline: '0998-555-5555', x: 130, y: 110, distance: '2.8 KM' }
  ];

  // Citizen current location details
  const citizenLocation = {
    name: 'J.C. Aquino Avenue, Butuan City',
    coords: '8.9495, 125.5439',
    x: 130,
    y: 220
  };

  const nearestStation = stationsList.find(s => s.isNearest) || stationsList[2];

  const handleAllowGps = () => {
    setGpsState('locating');
    setTimeout(() => {
      setGpsState('found');
    }, 1500);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      const reportId = `BCR-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });

      const newReport = {
        id: reportId,
        reporter: formName || 'Anonymous Citizen',
        contact: formContact || 'N/A',
        category: formCategory,
        desc: formDesc || 'Emergency alert report submitted via Citizen Portal.',
        location: citizenLocation.name,
        coords: citizenLocation.coords,
        status: 'Submitted',
        priority: 'High',
        date: now.toISOString().split('T')[0],
        time: timeStr,
        station: nearestStation.name,
        zone: 'Zone 3',
        x: citizenLocation.x,
        y: citizenLocation.y,
        isNew: true
      };

      onReportSubmitted(newReport);
      setSubmittedReport(newReport);
      setIsSubmitting(false);
      setIsReportModalOpen(false);
    }, 1200);
  };

  const handleCallSimulate = (title: string, number: string) => {
    setActiveCallScreen(title);
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#0a0e17] to-[#0f2540] min-h-screen">
      <div className="text-center mb-5">
        <h2 className="text-xl font-bold text-amber-500 font-mono tracking-wider">CITIZEN SERVICE PORTAL</h2>
        <p className="text-xs text-muted-foreground">Butuan City Police Office EMRS Mobile Mockup</p>
      </div>

      {/* Realistic Mobile Phone Mockup */}
      <div className="relative w-[365px] h-[740px] bg-slate-950 rounded-[46px] p-3.5 shadow-2xl border-4 border-slate-800 ring-1 ring-white/10 select-none">
        
        {/* Buttons Decorations */}
        <div className="absolute -left-1.5 top-28 w-1 h-12 bg-slate-800 rounded-l" />
        <div className="absolute -left-1.5 top-44 w-1 h-12 bg-slate-800 rounded-l" />
        <div className="absolute -right-1.5 top-36 w-1 h-16 bg-slate-800 rounded-r" />

        {/* Screen Container */}
        <div className="w-full h-full bg-[#f8fafc] rounded-[38px] overflow-hidden flex flex-col relative text-slate-800 select-text">
          
          {/* Top Notch & Camera */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[28px] bg-black rounded-b-2xl z-50 flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-850 mr-2" />
            <div className="w-12 h-1 bg-slate-900 rounded-full" />
          </div>

          {/* Status Bar */}
          <div className="h-7 bg-[#1e3a5f] text-white flex justify-between items-center px-6 text-[11px] font-semibold pt-1.5 shrink-0 z-40">
            <span className="font-mono">{currentTime}</span>
            <div className="flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
              <Wifi className="w-3.5 h-3.5" />
              <Battery className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* App Header */}
          <header className="bg-[#1e3a5f] text-white px-4 py-3 border-b-2 border-amber-500 flex items-center justify-between shadow-md shrink-0 z-40">
            <div className="flex items-center gap-2">
              <div className="bg-amber-500 p-1 rounded-full text-slate-950">
                <Shield className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold tracking-tight">BCPO EMRS Mobile</span>
                <span className="text-[8px] text-slate-300 font-mono">Emergency Portal</span>
              </div>
            </div>
            {gpsState === 'found' ? (
              <span className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-[8px] px-2 py-0.5 rounded-full font-mono flex items-center gap-1 font-bold">
                <span className="w-1 h-1 rounded-full bg-emerald-400 animate-ping" /> GPS ACTIVE
              </span>
            ) : (
              <span className="bg-amber-500/20 border border-amber-500/40 text-amber-400 text-[8px] px-2 py-0.5 rounded-full font-mono font-bold">
                GPS OFF
              </span>
            )}
          </header>

          {/* MOBILE CONTENT PANEL */}
          <div className="flex-1 overflow-hidden flex flex-col bg-[#0f172a] relative">
            
            {/* STEP 1: OPEN APPLICATION / GPS REQUIREMENT */}
            {gpsState === 'idle' && (
              <div className="flex-1 flex flex-col justify-center items-center p-6 text-center text-white space-y-6">
                <div className="bg-amber-500/10 border border-amber-500/30 p-5 rounded-full text-amber-500">
                  <MapPin className="w-12 h-12 animate-pulse" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-base font-bold font-mono tracking-wide">📍 Location Permission Required</h3>
                  <p className="text-xs text-slate-300 leading-relaxed max-w-[260px]">
                    EMRS requires access to your location to identify the nearest police station and dispatch responders.
                  </p>
                </div>

                <button
                  onClick={handleAllowGps}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-6 py-3 rounded-xl shadow-lg transition duration-200 w-full max-w-[220px]"
                >
                  [ Allow GPS Access ]
                </button>
              </div>
            )}

            {/* STEP 1.5: LOCATING MOCK */}
            {gpsState === 'locating' && (
              <div className="flex-1 flex flex-col justify-center items-center p-6 text-white space-y-4">
                <Loader2 className="w-10 h-10 text-amber-500 animate-spin" />
                <span className="text-xs font-mono tracking-widest text-slate-400">Locating coordinate grid...</span>
              </div>
            )}

            {/* STEP 2: ACTIVE GIS MAP SCREEN */}
            {gpsState === 'found' && (
              <div className="flex-1 flex flex-col overflow-hidden relative">
                
                {/* SVG INTERACTIVE GIS MAP */}
                <div className="flex-1 bg-slate-950 relative overflow-hidden flex items-center justify-center">
                  <svg className="w-full h-full text-slate-800" viewBox="0 0 320 380">
                    
                    {/* Simulated river grid for Butuan (Agusan River) */}
                    <path 
                      d="M-10,100 C60,90 120,130 140,200 C150,240 180,280 330,290" 
                      fill="none" 
                      stroke="rgba(59,130,246,0.15)" 
                      strokeWidth="24"
                    />

                    {/* Road Network Grids */}
                    <g opacity="0.25" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5">
                      <line x1="20" y1="220" x2="300" y2="220" /> {/* J.C. Aquino Ave */}
                      <line x1="120" y1="10" x2="120" y2="370" />  {/* Libertad Road */}
                      <line x1="220" y1="10" x2="220" y2="370" />  {/* Mahogany Road */}
                      <line x1="10" y1="120" x2="310" y2="120" />  {/* San Ignacio Grid */}
                    </g>

                    {/* Road labels */}
                    <g opacity="0.3" fill="white" fontSize="7" fontFamily="JetBrains Mono">
                      <text x="30" y="215">J.C. Aquino Ave</text>
                      <text x="125" y="80" transform="rotate(90, 125, 80)">Libertad Rd</text>
                    </g>

                    {/* Visual Route Line: Citizen ➜ Nearest Station */}
                    <g>
                      <line 
                        x1={citizenLocation.x} 
                        y1={citizenLocation.y} 
                        x2={nearestStation.x} 
                        y2={nearestStation.y} 
                        stroke="#3b82f6" 
                        strokeWidth="2.5" 
                        strokeDasharray="4 3" 
                        className="animate-pulse"
                      />
                    </g>

                    {/* Police Stations Markers */}
                    {stationsList.map((st) => (
                      <g 
                        key={st.id} 
                        className="cursor-pointer"
                        onClick={() => setActiveStationDetail(st)}
                      >
                        <circle cx={st.x} cy={st.y} r="10" fill="rgba(16,185,129,0.2)" stroke="#10b981" strokeWidth="1" />
                        <text x={st.x - 3} y={st.y + 3} fontSize="9">🚔</text>
                      </g>
                    ))}

                    {/* Citizen Location Marker (Google Maps style blue dot with pulse) */}
                    <g>
                      <circle cx={citizenLocation.x} cy={citizenLocation.y} r="12" fill="rgba(59,130,246,0.25)" />
                      <circle cx={citizenLocation.x} cy={citizenLocation.y} r="6" fill="#3b82f6" stroke="#ffffff" strokeWidth="1.5" />
                      <text x={citizenLocation.x - 22} y={citizenLocation.y - 12} fill="#93c5fd" fontSize="7" fontFamily="JetBrains Mono" fontWeight="bold">YOU ARE HERE</text>
                    </g>

                    {/* Submitted Report Incident Marker */}
                    {submittedReport && (
                      <g>
                        <circle cx={citizenLocation.x} cy={citizenLocation.y} r="16" fill="none" stroke="#ef4444" strokeWidth="1.5" className="animate-ping" />
                        <text x={citizenLocation.x - 4} y={citizenLocation.y + 4} fontSize="12" className="animate-bounce">📍</text>
                      </g>
                    )}

                  </svg>

                  {/* Compass Overlay */}
                  <div className="absolute top-2 right-2 text-slate-500 pointer-events-none opacity-50">
                    <Compass className="w-5 h-5 animate-spin" style={{ animationDuration: '30s' }} />
                  </div>

                  {/* MAP LEGEND OVERLAY */}
                  <div className="absolute bottom-2 left-2 bg-slate-900/90 border border-slate-800 p-2 rounded-lg text-[8px] text-slate-300 font-mono space-y-1 z-10">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-blue-500 block" />
                      <span>Your Location</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span>🚔</span>
                      <span>Police Station</span>
                    </div>
                    {submittedReport && (
                      <div className="flex items-center gap-1.5">
                        <span>📍</span>
                        <span>Incident Marker</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* INFORMATION PANEL (Above or below the map) */}
                <div className="bg-[#111827] border-t border-slate-800 p-3 text-white text-[11px] font-mono shrink-0 space-y-2">
                  <div className="grid grid-cols-2 gap-2 border-b border-slate-800/60 pb-2">
                    <div>
                      <span className="text-[9px] text-slate-400 block">Current Location</span>
                      <span className="font-semibold text-slate-200 block truncate">📍 {citizenLocation.name}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-400 block">Nearest Police Station</span>
                      <span className="font-semibold text-amber-500 block truncate">🚔 {nearestStation.name}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-1 text-center">
                    <div className="bg-slate-900/60 border border-slate-800 p-1 rounded">
                      <span className="text-[8px] text-slate-400 block">Distance</span>
                      <span className="font-bold text-slate-200">{nearestStation.distance}</span>
                    </div>
                    <div className="bg-slate-900/60 border border-slate-800 p-1 rounded">
                      <span className="text-[8px] text-slate-400 block">Hotline</span>
                      <span className="font-bold text-slate-200">0998-XXX-XXXX</span>
                    </div>
                    <div className="bg-slate-900/60 border border-slate-800 p-1 rounded">
                      <span className="text-[8px] text-slate-400 block">Est. Response</span>
                      <span className="font-bold text-emerald-400">3-5 Mins</span>
                    </div>
                  </div>
                </div>

                {/* QUICK ACTION EMERGENCY BAR */}
                <div className="bg-slate-900 p-3 border-t border-slate-800 flex gap-2 shrink-0 z-20">
                  <button
                    onClick={() => handleCallSimulate(nearestStation.name, nearestStation.hotline)}
                    className="flex-1 bg-slate-800 hover:bg-slate-750 text-slate-200 font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 border border-slate-700 transition"
                  >
                    <Phone className="w-3.5 h-3.5 text-emerald-400" /> Call Police
                  </button>

                  <button
                    onClick={() => setIsReportModalOpen(true)}
                    className="flex-[1.5] bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition shadow-lg animate-pulse"
                  >
                    <AlertTriangle className="w-3.5 h-3.5" /> 🔴 REPORT EMERGENCY
                  </button>
                </div>

              </div>
            )}

          </div>

        </div>
      </div>

      {/* DETAILED STATION MODAL / CARD OVERLAY */}
      {activeStationDetail && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-[280px] p-4 text-white text-xs space-y-4 shadow-2xl">
            <div className="flex justify-between items-start border-b border-slate-800 pb-2">
              <div>
                <span className="text-[8px] text-emerald-400 font-mono block">EMRS RESCUING SECTOR</span>
                <h4 className="font-bold text-slate-100 mt-0.5">{activeStationDetail.name}</h4>
              </div>
              <button 
                onClick={() => setActiveStationDetail(null)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 font-mono">
              <div>
                <span className="text-slate-400 text-[9px] block">Address</span>
                <span className="text-slate-200 font-semibold">{activeStationDetail.address}</span>
              </div>
              <div>
                <span className="text-slate-400 text-[9px] block">Hotline Number</span>
                <span className="text-amber-500 font-bold">{activeStationDetail.hotline}</span>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => {
                  setActiveStationDetail(null);
                  handleCallSimulate(activeStationDetail.name, activeStationDetail.hotline);
                }}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded-lg text-center flex items-center justify-center gap-1 transition"
              >
                <Phone className="w-3.5 h-3.5" /> Call Station
              </button>
            </div>
          </div>
        </div>
      )}

      {/* QUICK REPORT EMERGENCY FORM DIALOG */}
      {isReportModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-[320px] shadow-2xl overflow-hidden text-white">
            
            <div className="bg-slate-850 px-4 py-3 border-b border-slate-800 flex justify-between items-center">
              <h3 className="text-xs font-bold text-red-500 font-mono flex items-center gap-1.5">
                <AlertOctagon className="w-4 h-4 animate-bounce" />
                REPORT EMERGENCY SIGNAL
              </h3>
              <button 
                onClick={() => setIsReportModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="p-4 space-y-3.5 text-xs">
              <div>
                <label className="text-[9px] font-bold text-slate-400 uppercase block mb-1">Reporter Name</label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Juan Dela Cruz"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-red-500 font-sans text-slate-200"
                />
              </div>

              <div>
                <label className="text-[9px] font-bold text-slate-400 uppercase block mb-1">Contact Number</label>
                <input
                  type="tel"
                  required
                  value={formContact}
                  onChange={(e) => setFormContact(e.target.value)}
                  placeholder="09123456789"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-red-500 font-mono text-slate-200"
                />
              </div>

              <div>
                <label className="text-[9px] font-bold text-slate-400 uppercase block mb-1">Incident Category</label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-red-500 text-slate-200"
                >
                  <option value="Vehicular Accident">Vehicular Accident</option>
                  <option value="Theft/Robbery">Theft/Robbery</option>
                  <option value="Physical Violence">Physical Violence</option>
                  <option value="Fire Outbreak">Fire Outbreak</option>
                  <option value="Medical Emergency">Medical Emergency</option>
                  <option value="Suspicious Activity">Suspicious Activity</option>
                </select>
              </div>

              <div>
                <label className="text-[9px] font-bold text-slate-400 uppercase block mb-1">Description (Optional)</label>
                <textarea
                  rows={2}
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  placeholder="Provide any critical info (weapons, injuries, etc.)"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-red-500 text-slate-200"
                />
              </div>

              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase block mb-1">Detected Location</span>
                <div className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-[10px] text-emerald-400 font-mono flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-red-500" />
                  <span className="truncate">{citizenLocation.name}</span>
                </div>
              </div>

              <div className="flex gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setIsReportModalOpen(false);
                    handleCallSimulate('Emergency Dispatch', '911');
                  }}
                  className="bg-slate-800 hover:bg-slate-750 text-slate-200 font-bold px-3 py-2 rounded-lg transition"
                >
                  📞 Call Police
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2 rounded-lg transition ml-auto flex items-center gap-1.5"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" /> Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" /> [ Submit Report ]
                    </>
                  )}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* SIMULATED EMERGENCY PHONE CALL SCREEN */}
      {activeCallScreen && (
        <div className="fixed inset-0 bg-slate-950 flex flex-col justify-between items-center p-8 z-50 text-white select-none">
          <div className="text-center mt-12 space-y-2">
            <span className="text-red-500 text-xs font-mono font-bold tracking-widest block uppercase animate-pulse">EMERGENCY TELEPHONY CONNECTING</span>
            <h2 className="text-xl font-bold">{activeCallScreen}</h2>
            <span className="text-slate-400 font-mono text-sm">Dialing EMRS Hotline...</span>
          </div>

          <div className="w-24 h-24 rounded-full bg-emerald-500/10 border-2 border-emerald-500/30 flex items-center justify-center text-emerald-400 animate-pulse">
            <Phone className="w-10 h-10" />
          </div>

          <button
            onClick={() => setActiveCallScreen(null)}
            className="w-16 h-16 rounded-full bg-red-600 hover:bg-red-750 flex items-center justify-center shadow-lg transition duration-200 mb-12"
          >
            <X className="w-7 h-7 text-white" />
          </button>
        </div>
      )}

      {/* REPORT SUBMITTED SUCCESS REPORT PANEL */}
      {submittedReport && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-[340px] p-5 text-white space-y-4 shadow-2xl font-mono text-xs">
            <div className="text-center pb-3 border-b border-slate-800">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-2">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider">NEW INCIDENT REPORTED</h3>
              <p className="text-[10px] text-slate-400 mt-0.5">Reference ID: {submittedReport.id}</p>
            </div>

            <div className="space-y-2 text-[11px] leading-relaxed">
              <div className="flex justify-between border-b border-slate-800/40 pb-1">
                <span className="text-slate-400">Reporter:</span>
                <span className="font-bold text-slate-200">{submittedReport.reporter}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/40 pb-1">
                <span className="text-slate-400">Contact:</span>
                <span className="font-bold text-slate-200">{submittedReport.contact}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/40 pb-1">
                <span className="text-slate-400">Category:</span>
                <span className="font-bold text-slate-200">{submittedReport.category}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/40 pb-1">
                <span className="text-slate-400">Location:</span>
                <span className="font-bold text-slate-200 text-right max-w-[180px] truncate">{submittedReport.location}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/40 pb-1">
                <span className="text-slate-400">Coordinates:</span>
                <span className="font-bold text-emerald-400">{submittedReport.coords}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/40 pb-1">
                <span className="text-slate-400">Nearest Station:</span>
                <span className="font-bold text-slate-200">{submittedReport.station}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/40 pb-1">
                <span className="text-slate-400">Time Filed:</span>
                <span className="font-bold text-slate-200">{submittedReport.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Status:</span>
                <span className="font-bold text-red-400 bg-red-500/10 px-2 rounded border border-red-500/25">SUBMITTED</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setSubmittedReport(null)}
                className="w-full bg-slate-850 hover:bg-slate-800 text-slate-200 font-bold py-2 rounded-lg text-center transition"
              >
                Close & Return to Map
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
