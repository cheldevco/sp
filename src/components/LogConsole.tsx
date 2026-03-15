import React, { useEffect, useRef } from 'react';

interface LogConsoleProps {
  logs: string[];
}

export const LogConsole: React.FC<LogConsoleProps> = ({ logs }) => {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="bg-black text-green-500 font-mono text-xs sm:text-sm p-4 h-64 overflow-y-auto border-2 border-slate-700 rounded-lg shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]">
      <div className="mb-2 text-slate-500">--- Terminal Output ---</div>
      {logs.length === 0 && <div className="text-slate-600 animate-pulse">Waiting for device operation...</div>}
      {logs.map((log, index) => (
        <div key={index} className="whitespace-pre-wrap leading-tight py-0.5">
          {log}
        </div>
      ))}
      <div ref={endRef} />
    </div>
  );
};
