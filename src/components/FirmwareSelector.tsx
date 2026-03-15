import React from 'react';
import { Firmware } from '../data/mockData';
import { FileCode } from 'lucide-react';
import { clsx } from 'clsx';

interface FirmwareSelectorProps {
  firmwares: Firmware[];
  selectedFirmware: Firmware | null;
  onSelect: (fw: Firmware) => void;
  disabled: boolean;
}

export const FirmwareSelector: React.FC<FirmwareSelectorProps> = ({ firmwares, selectedFirmware, onSelect, disabled }) => {
  if (!firmwares.length) {
    return (
      <div className="p-4 text-center text-slate-500 text-sm border border-slate-700 bg-slate-900/50 rounded-lg">
        Выберите устройство для загрузки прошивок
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-slate-400 text-sm font-semibold uppercase mb-2">Выберите прошивку</h3>
      <div className="space-y-2 max-h-60 overflow-y-auto">
        {firmwares.map((fw) => (
          <button
            key={fw.id}
            onClick={() => onSelect(fw)}
            disabled={disabled}
            className={clsx(
              "w-full flex items-center justify-between p-3 rounded-lg border transition-all text-left group",
              selectedFirmware?.id === fw.id
                ? "bg-emerald-600/20 border-emerald-500/50 text-emerald-100"
                : "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-750 hover:border-slate-500",
              disabled && "opacity-50 cursor-not-allowed"
            )}
          >
            <div className="flex items-center gap-3 overflow-hidden">
              <div className={clsx("p-2 rounded-md", selectedFirmware?.id === fw.id ? "bg-emerald-900/50" : "bg-slate-900")}>
                <FileCode size={18} className={selectedFirmware?.id === fw.id ? "text-emerald-400" : "text-slate-500"} />
              </div>
              <div className="min-w-0">
                <div className="font-medium text-sm truncate">{fw.name}</div>
                <div className="text-xs text-slate-400 flex items-center gap-2">
                  <span className="bg-slate-900 px-1.5 py-0.5 rounded text-[10px] border border-slate-700">{fw.type}</span>
                  <span>{fw.version}</span>
                  <span>• {fw.size}</span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
