import React from 'react';
import { ExternalLink } from 'lucide-react';

export default function ScanHistory() {
  const mockHistory = [
    { id: 1, target: 'linkedin.com/in/target01', date: '2026-06-20', risk: 'High', status: 'Completed' },
    { id: 2, target: 'github.com/developer', date: '2026-06-19', risk: 'Low', status: 'Completed' },
    { id: 3, target: 'twitter.com/user99', date: '2026-06-18', risk: 'Medium', status: 'Completed' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 animate-in fade-in duration-500">
      <h2 className="text-3xl font-bold text-white mb-6">Scan History</h2>
      <div className="bg-[#131b2c] border border-white/10 rounded-xl overflow-hidden shadow-lg">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-black/40 border-b border-white/10 text-gray-400 text-sm tracking-wider">
              <th className="p-5 font-medium">TARGET URL</th>
              <th className="p-5 font-medium">DATE</th>
              <th className="p-5 font-medium">RISK LEVEL</th>
              <th className="p-5 font-medium">REPORT</th>
            </tr>
          </thead>
          <tbody>
            {mockHistory.map((item) => (
              <tr key={item.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="p-5 text-cyan-400 font-medium">{item.target}</td>
                <td className="p-5 text-gray-300">{item.date}</td>
                <td className="p-5">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    item.risk === 'High' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 
                    item.risk === 'Medium' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' : 
                    'bg-green-500/20 text-green-400 border border-green-500/30'
                  }`}>
                    {item.risk}
                  </span>
                </td>
                <td className="p-5">
                  <button className="text-gray-400 hover:text-cyan-400 transition">
                    <ExternalLink className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}