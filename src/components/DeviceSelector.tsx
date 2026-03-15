import React from 'react';
import { Device } from '../data/mockData';
import { Smartphone, Check } from 'lucide-react';
import { clsx } from 'clsx';

interface DeviceSelectorProps {
  devices: Device[];
  selectedDevice: Device | null;
  onSelect: (device: Device) => void;
  disabled: boolean;
}

export const DeviceSelector: React.FC<DeviceSelectorProps> = ({ devices, selectedDevice, onSelect, disabled }) => {
  return (
    <div className="grid grid-cols-1 gap-2">
      <h3 className="text-slate-400 text-sm font-semibold uppercase mb-2">Выберите устройство</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-60 overflow-y-auto pr-2">
        {devices.map((device) => (
          <button
            key={device.id}
            onClick={() => onSelect(device)}
            disabled={disabled}
            className={clsx(
              "flex items-center gap-3 p-3 rounded-lg border transition-all text-left",
              selectedDevice?.id === device.id
                ? "bg-blue-600/20 border-blue-500 text-blue-100 shadow-lg shadow-blue-900/20"
                : "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-750 hover:border-slate-600",
              disabled && "opacity-50 cursor-not-allowed"
            )}
          >
            <div className="bg-slate-900 p-2 rounded-md">
              <Smartphone size={20} className={selectedDevice?.id === device.id ? "text-blue-400" : "text-slate-500"} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium truncate">{device.model}</div>
              <div className="text-xs text-slate-500">{device.codename}</div>
            </div>
            {selectedDevice?.id === device.id && <Check size={16} className="text-blue-400" />}
          </button>
        ))}
      </div>
    </div>
  );
};
