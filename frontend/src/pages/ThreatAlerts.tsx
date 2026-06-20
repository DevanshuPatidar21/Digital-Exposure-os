import React from 'react';
import { AlertTriangle, Fingerprint, ShieldAlert } from 'lucide-react';

export default function ThreatAlerts() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8 animate-in fade-in duration-500">
      <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
        <AlertTriangle className="text-red-500 animate-pulse" /> Active Threat Alerts
      </h2>
      
      <div className="space-y-4">
        {/* Critical Alert */}
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 flex items-start gap-5 hover:border-red-500/60 transition-all hover:shadow-[0_0_20px_rgba(239,68,68,0.2)]">
          <Fingerprint className="text-red-400 w-10 h-10 shrink-0 mt-1" />
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-red-400 font-bold text-xl">Data Breach Detected</h3>
              <span className="bg-red-500 px-2 py-0.5 rounded text-xs font-bold text-white">CRITICAL</span>
            </div>
            <p className="text-gray-300 mb-4 text-lg">Target email was found in the "Global Tech 2025" database leak. Passwords and phone numbers exposed.</p>
            <button className="px-5 py-2 bg-red-500/20 text-red-400 text-sm font-bold rounded-lg border border-red-500/50 hover:bg-red-500 hover:text-white transition">
              View Breach Details
            </button>
          </div>
        </div>

        {/* Warning Alert */}
        <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-6 flex items-start gap-5 hover:border-orange-500/60 transition-all">
          <ShieldAlert className="text-orange-400 w-10 h-10 shrink-0 mt-1" />
          <div>
            <h3 className="text-orange-400 font-bold text-xl mb-2">Location Oversharing</h3>
            <p className="text-gray-300">Target's live location is frequently tagged on public Instagram posts, creating physical tracking risks.</p>
          </div>
        </div>
      </div>
    </div>
  );
}