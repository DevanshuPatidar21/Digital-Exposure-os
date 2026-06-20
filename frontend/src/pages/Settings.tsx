import React, { useState } from 'react';
import { User, Shield, Save } from 'lucide-react';

export default function Settings() {
  const [profile, setProfile] = useState({
    name: 'Enter Your Name',
    email: 'abc@example.com'
  });

  // Save changes logic wapas add kar diya
  const handleSave = () => {
    alert("Profile settings updated successfully!");
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 animate-in fade-in duration-500">
      <h2 className="text-3xl font-bold text-white mb-8">System Settings</h2>

      {/* Editable Account Profile */}
      <div className="bg-[#131b2c] border border-white/10 rounded-xl p-6 mb-8">
        <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 text-cyan-400">
          <User className="w-5 h-5" /> Account Profile
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-gray-400 text-sm mb-1">Full Name</label>
            <input 
              type="text" 
              value={profile.name}
              onChange={(e) => setProfile({...profile, name: e.target.value})}
              className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-cyan-500 outline-none transition"
            />
          </div>
          <div>
            <label className="block text-gray-400 text-sm mb-1">Email Address</label>
            <input 
              type="email" 
              value={profile.email}
              onChange={(e) => setProfile({...profile, email: e.target.value})}
              className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-cyan-500 outline-none transition"
            />
          </div>
          <button 
            onClick={handleSave} 
            className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-lg transition mt-2 active:scale-95"
          >
            <Save className="w-4 h-4" /> Save Changes
          </button>
        </div>
      </div>

      {/* Preferences Section */}
      <div className="bg-[#131b2c] border border-white/10 rounded-xl p-6">
        <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 text-cyan-400">
          <Shield className="w-5 h-5" /> Notification Preferences
        </h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white">Enable Security Alerts</p>
            <p className="text-sm text-gray-400">Get notified when a new threat is detected</p>
          </div>
          <input type="checkbox" className="w-5 h-5 accent-cyan-500" defaultChecked />
        </div>
      </div>
    </div>
  );
}