import { useState, useEffect, useRef } from 'react';
import { devices, firmwares, getLogsForProtocol, Device, Firmware } from './data/mockData';
import { DeviceSelector } from './components/DeviceSelector';
import { FirmwareSelector } from './components/FirmwareSelector';
import { LogConsole } from './components/LogConsole';
import { ProgressBar } from './components/ProgressBar';
import { ActionPanel } from './components/ActionPanel';
import { StatusHeader } from './components/StatusHeader';
import { Terminal, Settings, AlertCircle } from 'lucide-react';

export function App() {
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
  const [selectedFirmware, setSelectedFirmware] = useState<Firmware | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isFlashing, setIsFlashing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [statusMessage, setStatusMessage] = useState('Ready');

  const flashIntervalRef = useRef<number | null>(null);
  const stepRef = useRef(0);

  const addLog = (msg: string) => {
    setLogs(prev => [...prev, msg]);
  };

  const handleDeviceSelect = (device: Device) => {
    setSelectedDevice(device);
    setSelectedFirmware(null);
    setIsConnected(false);
    setLogs([]);
    setStatusMessage('Device selected. Please connect via USB.');
  };

  const handleConnect = () => {
    if (!selectedDevice) return;
    
    if (isConnected) {
      setIsConnected(false);
      addLog(`[${new Date().toLocaleTimeString()}] Device disconnected.`);
      setStatusMessage('Disconnected');
    } else {
      setIsConnected(true);
      addLog(`[${new Date().toLocaleTimeString()}] Device connected: ${selectedDevice.model}`);
      addLog(`[${new Date().toLocaleTimeString()}] Mode: ${selectedDevice.protocol}`);
      setStatusMessage('Connected');
    }
  };

  const handleFlash = () => {
    if (!selectedDevice || !selectedFirmware || !isConnected) return;

    setIsFlashing(true);
    setProgress(0);
    setLogs([]);
    stepRef.current = 0;
    setStatusMessage('Flashing...');

    addLog(`[${new Date().toLocaleTimeString()}] Preparing to flash ${selectedFirmware.name}...`);
    
    flashIntervalRef.current = window.setInterval(() => {
      const currentStep = stepRef.current;
      const logLine = getLogsForProtocol(selectedDevice.protocol, currentStep);
      
      addLog(logLine);
      
      // Simulate progress
      setProgress(prev => {
        const newProgress = prev + (Math.random() * 5);
        return newProgress > 100 ? 100 : newProgress;
      });

      stepRef.current++;

      // Check for finish
      if (progress >= 100 || stepRef.current > 20) { 
        // Force finish if steps are too many or progress done
         if (Math.random() > 0.95) {
             // Random failure chance (very low)
             clearInterval(flashIntervalRef.current!);
             setIsFlashing(false);
             addLog(`[${new Date().toLocaleTimeString()}] ERROR: Write failed!`);
             setStatusMessage('FAILED');
         }
      }
    }, 800);
  };
  
  // Watch progress to stop interval
  useEffect(() => {
    if (progress >= 100 && isFlashing) {
      if (flashIntervalRef.current) clearInterval(flashIntervalRef.current);
      addLog(`[${new Date().toLocaleTimeString()}] Process Completed Successfully!`);
      addLog(`[${new Date().toLocaleTimeString()}] Rebooting device...`);
      setIsFlashing(false);
      setStatusMessage('SUCCESS');
      setProgress(100);
    }
  }, [progress, isFlashing]);

  const handleWipe = () => {
    if (!isConnected || isFlashing) return;
    addLog(`[${new Date().toLocaleTimeString()}] Wiping user data...`);
    setTimeout(() => addLog(`[${new Date().toLocaleTimeString()}] Format /data... OK`), 1000);
    setTimeout(() => addLog(`[${new Date().toLocaleTimeString()}] Format /cache... OK`), 2000);
    setTimeout(() => addLog(`[${new Date().toLocaleTimeString()}] Wipe Completed.`), 3000);
  };

  const handleUnlock = () => {
     if (!isConnected || isFlashing) return;
     addLog(`[${new Date().toLocaleTimeString()}] Checking bootloader status...`);
     setTimeout(() => addLog(`[${new Date().toLocaleTimeString()}] Sending unlock key...`), 1500);
     setTimeout(() => addLog(`[${new Date().toLocaleTimeString()}] OEM Unlock successful!`), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      {/* Top Bar */}
      <header className="bg-slate-900 border-b border-slate-800 p-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-900/50">
            <Terminal className="text-white" size={24} />
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight text-white">Universal Flash Tool</h1>
            <p className="text-xs text-slate-500 font-mono">v3.0.4-beta • Build 20240510</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
            <div className={`px-3 py-1 rounded border text-xs font-mono ${
                statusMessage === 'SUCCESS' ? 'bg-green-900/50 border-green-700 text-green-400' :
                statusMessage === 'FAILED' ? 'bg-red-900/50 border-red-700 text-red-400' :
                'bg-slate-800 border-slate-700 text-slate-400'
            }`}>
                STATUS: {statusMessage.toUpperCase()}
            </div>
          <button className="p-2 hover:bg-slate-800 rounded-full transition-colors">
            <Settings size={20} className="text-slate-400" />
          </button>
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Sidebar: Controls */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-slate-900 rounded-xl border border-slate-800 p-4 shadow-xl">
            <DeviceSelector 
              devices={devices} 
              selectedDevice={selectedDevice} 
              onSelect={handleDeviceSelect}
              disabled={isFlashing}
            />
          </div>

          <div className="bg-slate-900 rounded-xl border border-slate-800 p-4 shadow-xl">
             <FirmwareSelector 
               firmwares={selectedDevice ? firmwares[selectedDevice.id] || [] : []}
               selectedFirmware={selectedFirmware}
               onSelect={setSelectedFirmware}
               disabled={isFlashing || !selectedDevice}
             />
          </div>

           {!selectedDevice && (
              <div className="bg-blue-900/20 border border-blue-900/50 p-4 rounded-xl flex gap-3 text-blue-200 text-sm">
                  <AlertCircle className="shrink-0" />
                  <p>Выберите устройство из списка, чтобы начать работу.</p>
              </div>
           )}
        </div>

        {/* Right Main Area */}
        <div className="lg:col-span-8 space-y-6 flex flex-col">
          
          <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-xl">
             <StatusHeader 
               device={selectedDevice} 
               isConnected={isConnected} 
               onConnect={handleConnect}
               isFlashing={isFlashing}
             />
             
             <div className="p-6 border-b border-slate-800 bg-slate-900/50">
               <ProgressBar progress={progress} isFlashing={isFlashing} label={isFlashing ? "Flashing System Partition..." : "Idle"} />
             </div>

             <div className="p-6 bg-slate-800/30">
               <ActionPanel 
                 onFlash={handleFlash}
                 onWipe={handleWipe}
                 onUnlock={handleUnlock}
                 isConnected={isConnected}
                 isFlashing={isFlashing}
               />
             </div>
          </div>

          <div className="flex-1 min-h-[300px] flex flex-col">
            <LogConsole logs={logs} />
          </div>

        </div>
      </main>
    </div>
  );
}
