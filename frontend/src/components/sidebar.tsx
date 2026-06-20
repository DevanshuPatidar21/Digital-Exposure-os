import React from 'react';
import { LayoutDashboard, History, ShieldAlert, Settings, LogOut, Hexagon } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onDisconnect: () => void;
  isConnected: boolean;
}

export default function Sidebar({ activeTab, setActiveTab, onDisconnect, isConnected }: SidebarProps) {
  const menuItems = [
    { id: 'scanner', name: 'Scanner', icon: LayoutDashboard },
    { id: 'history', name: 'Scan History', icon: History },
    { id: 'alerts', name: 'Threat Alerts', icon: ShieldAlert },
    { id: 'settings', name: 'Settings', icon: Settings },
  ];

  return (
    <div className="w-64 h-screen bg-[#0b0f19] border-r border-white/10 hidden md:flex flex-col justify-between">
      <div>
        <div className="h-16 flex items-center px-6 border-b border-white/10 mb-6 cursor-pointer" onClick={() => setActiveTab('scanner')}>
          <Hexagon className="w-8 h-8 text-cyan-400 mr-2" />
          <span className="text-lg font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">EXPOSURE OS</span>
        </div>

        <nav className="px-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                activeTab === item.id 
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-[0_0_10px_rgba(34,211,238,0.1)]' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="p-4 border-t border-white/10">
        <button 
          onClick={onDisconnect}
          disabled={!isConnected}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
            isConnected ? 'text-gray-400 hover:text-red-400 hover:bg-red-500/10' : 'opacity-30 cursor-not-allowed'
          }`}
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Disconnect</span>
        </button>
      </div>
    </div>
  );
}