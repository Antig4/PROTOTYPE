import React, { useState } from 'react';
import { 
  Activity, 
  Users, 
  Archive, 
  BarChart3, 
  History, 
  Smartphone, 
  ShieldAlert, 
  ChevronLeft, 
  ChevronRight,
  Shield
} from 'lucide-react';

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
  newCitizenReportsCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  activeView, 
  onViewChange, 
  newCitizenReportsCount 
}) => {
  const [collapsed, setCollapsed] = useState(false);

  const superAdminModules = [
    { id: 'sa_monitoring', label: 'System Monitoring', icon: Activity },
    { id: 'sa_users_stations', label: 'Users & Stations', icon: Users },
    { id: 'sa_archive', label: 'Incident Archive', icon: Archive },
    { id: 'sa_analytics', label: 'Analytics & Reports', icon: BarChart3 },
    { id: 'sa_audit_trail', label: 'Audit Trail', icon: History },
  ];

  const portals = [
    { id: 'citizen_portal', label: 'Citizen Portal', icon: Smartphone, color: 'text-blue-500', activeBg: 'bg-blue-500/10 border-blue-500/50 text-blue-400' },
    { id: 'bcpo_portal', label: 'BCPO Personnel', icon: ShieldAlert, color: 'text-emerald-500', activeBg: 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400', badge: newCitizenReportsCount },
  ];

  return (
    <aside 
      className={`bg-sidebar border-r border-border flex flex-col transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-64'
      } h-screen sticky top-0 text-foreground shrink-0 z-40`}
    >
      {/* Brand Header */}
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="bg-amber-500/10 p-2 rounded-lg border border-amber-500/30 text-amber-500 shrink-0">
            <Shield className="w-6 h-6 animate-pulse" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="font-bold text-sm tracking-wider text-amber-500 font-mono">BCPO EMRS</span>
              <span className="text-[10px] text-muted-foreground uppercase font-bold">Emergency Reporting</span>
            </div>
          )}
        </div>
        <button 
          onClick={() => setCollapsed(!collapsed)} 
          className="p-1 hover:bg-muted rounded text-muted-foreground hover:text-foreground hidden md:block"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation Groups */}
      <div className="flex-1 overflow-y-auto py-4 px-2 space-y-6">
        {/* Super Admin Group */}
        <div>
          {!collapsed && (
            <div className="px-3 mb-2 text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
              Super Admin
            </div>
          )}
          <ul className="space-y-1">
            {superAdminModules.map((module) => {
              const Icon = module.icon;
              const isActive = activeView === module.id;
              return (
                <li key={module.id}>
                  <button
                    onClick={() => onViewChange(module.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 border group ${
                      isActive 
                        ? 'bg-purple-500/10 border-purple-500/40 text-purple-400 font-semibold' 
                        : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50'
                    }`}
                    title={module.label}
                  >
                    <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${isActive ? 'text-purple-400' : 'text-muted-foreground'}`} />
                    {!collapsed && <span className="truncate">{module.label}</span>}
                    {isActive && !collapsed && (
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500 ml-auto" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Portals Group */}
        <div>
          {!collapsed && (
            <div className="px-3 mb-2 text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
              Portals
            </div>
          )}
          <ul className="space-y-1">
            {portals.map((portal) => {
              const Icon = portal.icon;
              const isActive = activeView === portal.id;
              return (
                <li key={portal.id}>
                  <button
                    onClick={() => onViewChange(portal.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 border group relative ${
                      isActive 
                        ? portal.activeBg 
                        : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50'
                    }`}
                    title={portal.label}
                  >
                    <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${isActive ? '' : portal.color}`} />
                    {!collapsed && <span className="truncate">{portal.label}</span>}
                    {portal.badge && portal.badge > 0 ? (
                      <span className="absolute right-2 top-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white animate-bounce">
                        {portal.badge}
                      </span>
                    ) : isActive && !collapsed ? (
                      <span className={`w-1.5 h-1.5 rounded-full ml-auto ${portal.color.replace('text', 'bg')}`} />
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Footer / System Status */}
      {!collapsed && (
        <div className="p-4 border-t border-border bg-black/10">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-[10px] text-muted-foreground font-mono">EMRS NODE: ONLINE</span>
          </div>
          <div className="text-[9px] text-muted-foreground mt-1 font-mono">
            V1.0.4-2026.06.17
          </div>
        </div>
      )}
    </aside>
  );
};
