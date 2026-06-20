import React, { useState } from 'react';
import { Search, Zap, Loader2, Shield } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Sidebar from './components/Sidebar';
import ScanHistory from './pages/ScanHistory';
import ThreatAlerts from './pages/ThreatAlerts';
import Settings from './pages/Settings';

function App() {
  const [activeTab, setActiveTab] = useState('scanner');
  const [url, setUrl] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [scanData, setScanData] = useState<any>(null); // Real Data State

  const handleScan = async () => { 
    if (!url || !isConnected) return; 
    setIsScanning(true); 
    
    try {
      const response = await fetch('http://localhost:8000/api/scan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ target: url }),
      });

      if (!response.ok) {
        throw new Error('Network error');
      }

      const scanResult = await response.json();
      
      // Data ko state me save kiya taaki Dashboard use kar sake
      setScanData(scanResult);
      setIsScanning(false); 
      setShowDashboard(true); 
      
    } catch (error) {
      console.error("Backend Connection Failed:", error);
      setIsScanning(false);
      alert("Error: Backend se connect nahi ho paya. Check kar tera FastAPI server port 8000 pe chal raha hai.");
    }
  };
  
  const handleDisconnect = () => { 
    setIsConnected(false); 
    setActiveTab('scanner'); 
    setShowDashboard(false); 
    setScanData(null);
  };

  const handleTabChange = (tab: string) => { 
    setActiveTab(tab); 
    if (tab === 'scanner') setShowDashboard(false); 
  };

  return (
    <div className="flex h-screen bg-[#05080f] text-white font-sans overflow-hidden">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={handleTabChange} 
        onDisconnect={handleDisconnect} 
        isConnected={isConnected} 
      />

      <div className="flex-1 flex flex-col h-screen overflow-y-auto">
        <nav className="border-b border-white/5 bg-[#05080f]/80 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="w-8 h-8 text-cyan-500" />
              <span className="text-xl font-bold tracking-widest text-cyan-500 uppercase">Digital Exposure</span>
            </div>
            
            <button 
              onClick={() => setIsConnected(!isConnected)} 
              className={`relative px-4 py-2 text-sm font-medium border rounded-md transition-all duration-300 flex items-center gap-2 ${
                isConnected ? 'border-green-500/50 text-green-400 bg-green-500/10' : 'border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10'
              }`}
            >
              {isConnected && <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-ping"></span>}
              <Zap className="w-4 h-4" /> {isConnected ? 'Node Connected' : 'Connect Node'}
            </button>
          </div>
        </nav>

        {activeTab === 'history' && <ScanHistory />}
        {activeTab === 'alerts' && <ThreatAlerts />}
        {activeTab === 'settings' && <Settings />}

        {activeTab === 'scanner' && (
          showDashboard ? (
            <Dashboard scanData={scanData} onBack={() => setShowDashboard(false)} />
          ) : (
            <main className="max-w-5xl mx-auto px-6 pt-32 flex flex-col items-center text-center w-full">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/5 border border-cyan-500/20 text-cyan-400 text-xs mb-10">
                <span className="w-2 h-2 rounded-full bg-cyan-400"></span> 
                Engine v2.5 Online
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
                Analyze Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Digital Shadow</span>
              </h1>

              <p className="text-gray-400 text-lg mb-12 max-w-3xl leading-relaxed">
                Enter a target URL or username to deploy the Gemini Intelligence engine. <br />
                Discover clones, oversharing risks, and privacy leaks in seconds.
              </p>
              
              <div className="w-full max-w-3xl relative group">
                <div className="absolute -inset-1 bg-cyan-500/10 rounded-xl blur-lg opacity-50 group-hover:opacity-100 transition duration-1000"></div>
                <div className="relative flex items-center bg-[#0d1424] border border-white/10 rounded-xl overflow-hidden p-1.5 shadow-2xl">
                  <div className="pl-4"><Search className="w-6 h-6 text-gray-500" /></div>
                  <input 
                    type="text" 
                    value={url} 
                    disabled={!isConnected} 
                    onChange={(e) => setUrl(e.target.value)} 
                    placeholder="Enter target URL (e.g., linkedin.com/in/target)..." 
                    className="w-full bg-transparent border-none py-4 px-4 text-white text-lg placeholder-gray-600 focus:outline-none" 
                  />
                  <button 
                    onClick={handleScan} 
                    disabled={isScanning || !isConnected} 
                    className={`px-8 py-3.5 bg-gradient-to-r from-[#0081ff] to-[#0058ff] hover:from-[#0070ff] hover:to-[#0048ff] text-white font-bold rounded-lg transition-all duration-300 min-w-[160px] shadow-lg shadow-blue-600/20 ${!isConnected ? 'opacity-30 cursor-not-allowed' : 'active:scale-95'}`}
                  >
                    {isScanning ? (
                      <div className="flex items-center gap-2">
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Scanning...
                      </div>
                    ) : 'Run Scan'}
                  </button>
                </div>
              </div>
            </main>
          )
        )}
      </div>
    </div>
  );
}

export default App;