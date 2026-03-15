import React from 'react';
import { Play, Unlock, Power, Database } from 'lucide-react';
import { clsx } from 'clsx';

interface ActionPanelProps {
  onFlash: () => void;
  onWipe: () => void;
  onUnlock: () => void;
  isFlashing: boolean;
  isConnected: boolean;
}

export const ActionPanel: React.FC<ActionPanelProps> = ({ onFlash, onWipe, onUnlock, isFlashing, isConnected }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <button
        onClick={onFlash}
        disabled={!isConnected || isFlashing}
        className={clsx(
          "flex items-center justify-center gap-2 p-4 rounded-xl font-bold transition-all shadow-lg active:scale-95 disabled:active:scale-100 disabled:opacity-50 disabled:cursor-not-allowed",
          "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-blue-900/40",
          isFlashing && "animate-pulse"
        )}
      >
        <Play size={20} />
        {isFlashing ? 'Прошивка...' : 'СТАРТ'}
      </button>

      <button
        onClick={onWipe}
        disabled={!isConnected || isFlashing}
        className={clsx(
          "flex items-center justify-center gap-2 p-4 rounded-xl font-medium transition-all shadow-md active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed",
          "bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white"
        )}
      >
        <Database size={18} />
        Wipe Data
      </button>

      <button
        onClick={onUnlock}
        disabled={!isConnected || isFlashing}
        className={clsx(
          "flex items-center justify-center gap-2 p-4 rounded-xl font-medium transition-all shadow-md active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed",
          "bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white"
        )}
      >
        <Unlock size={18} />
        Unlock BL
      </button>

      <button
        disabled={true} // For show
        className="flex items-center justify-center gap-2 p-4 rounded-xl font-medium transition-all shadow-md bg-slate-900/50 border border-slate-800 text-slate-500 cursor-not-allowed opacity-70"
      >
        <Power size={18} />
        Reboot
      </button>
    </div>
  );
};
