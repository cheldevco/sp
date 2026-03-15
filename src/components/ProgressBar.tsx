import React from 'react';
import { clsx } from 'clsx';

interface ProgressBarProps {
  progress: number;
  label?: string;
  isFlashing: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ progress, label, isFlashing }) => {
  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1 text-xs uppercase font-semibold text-slate-400">
        <span>{label || 'Progress'}</span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div className="w-full bg-slate-800 rounded-full h-4 overflow-hidden shadow-inner border border-slate-700">
        <div
          className={clsx(
            "h-full transition-all duration-300 ease-out",
            isFlashing ? "bg-gradient-to-r from-blue-600 to-green-500 animate-pulse" : "bg-slate-600"
          )}
          style={{ width: `${progress}%` }}
        >
          <div className="w-full h-full opacity-30 bg-[length:40px_40px] bg-[linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%,transparent)] animate-[progress-stripes_1s_linear_infinite]" />
        </div>
      </div>
    </div>
  );
};
