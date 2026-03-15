import React from 'react';
import { Smartphone } from 'lucide-react';
import { clsx } from 'clsx';
import { Device } from '../data/mockData';

interface StatusHeaderProps {
  device: Device | null;
  isConnected: boolean;
  onConnect: () => void;
  isFlashing: boolean;
}

export const StatusHeader: React.FC<StatusHeaderProps> = ({ device, isConnected, onConnect, isFlashing }) => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between p-4 bg-slate-900 border-b border-slate-800 shadow-md gap-4">
      <div className="flex items-center gap-4">
        <div className="relative">
          <div className={clsx(
            "w-12 h-12 rounded-full flex items-center justify-center transition-colors",
            isConnected ? "bg-green-500/20 text-green-400 border border-green-500/50" : "bg-red-500/20 text-red-400 border border-red-500/50"
          )}>
            <Smartphone size={24} />
          </div>
          {isConnected && (
            <span className="absolute -bottom-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500 border-2 border-slate-900"></span>
            </span>
          )}
        </div>
        
        <div>
          <h2 className="text-white font-semibold text-lg leading-tight">
            {device ? device.brand + " " + device.model : "Устройство не выбрано"}
          </h2>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className={clsx(
              "px-2 py-0.5 rounded-full border",
              isConnected ? "bg-green-900/30 border-green-800 text-green-400" : "bg-slate-800 border-slate-700 text-slate-500"
            )}>
              {isConnected ? "CONNECTED" : "DISCONNECTED"}
            </span>
            {device && <span>Protocol: <span className="text-blue-400 font-mono">{device.protocol}</span></span>}
            {device && <span>Code: <span className="text-slate-300 font-mono">{device.codename}</span></span>}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto">
        {device && (
          <button
            onClick={onConnect}
            disabled={isFlashing}
            className={clsx(
              "flex-1 sm:flex-none px-4 py-2 rounded-lg font-medium text-sm transition-all border shadow-sm active:scale-95 disabled:opacity-50",
              isConnected
                ? "bg-red-500/10 border-red-500/30 text-red-400 hover:bg-red-500/20"
                : "bg-blue-600 border-blue-500 text-white hover:bg-blue-500 shadow-blue-900/20"
            )}
          >
            {isConnected ? "Отключить" : "Подключить USB"}
          </button>
        )}
      </div>
    </div>
  );
};
