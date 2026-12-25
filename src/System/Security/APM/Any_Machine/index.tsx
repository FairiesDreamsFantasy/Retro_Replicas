import React, { useState } from 'react';
import { Monitor, Smartphone, Laptop, Server, Zap, Battery, ShieldAlert } from 'lucide-react';

export type MachineFormFactor = 'DESKTOP' | 'LAPTOP' | 'HANDHELD' | 'SERVER' | 'RETRO_RIG';

export interface MachineMetrics {
  machineId: string;
  formFactor: MachineFormFactor;
  motherboardVendor: string;
  biosVersion: string;
  acpiPowerState: 'S0_WORKING' | 'S1_SLEEP' | 'S3_SUSPEND' | 'S5_POWER_OFF';
  batteryStatus: {
    hasBattery: boolean;
    levelPercentage: number;
    isCharging: boolean;
  };
  thermalZoneCelsius: number;
}

export const DEFAULT_MACHINE_METRICS: MachineMetrics = {
  machineId: 'MAC-RETR-UNIVERSAL-01',
  formFactor: 'DESKTOP',
  motherboardVendor: 'Award BIOS / Anything Platform Universal Logic',
  biosVersion: 'v4.51PG Universal Retro BIOS',
  acpiPowerState: 'S0_WORKING',
  batteryStatus: {
    hasBattery: true,
    levelPercentage: 100,
    isCharging: true
  },
  thermalZoneCelsius: 38.5
};

export function classifyMachineType(): MachineFormFactor {
  if (typeof window !== 'undefined') {
    const ua = navigator.userAgent.toLowerCase();
    if (/mobile|android|iphone|ipad/.test(ua)) return 'HANDHELD';
    if (/macintosh|windows|linux/.test(ua)) return 'DESKTOP';
  }
  return 'RETRO_RIG';
}

export const APMAnyMachineView: React.FC = () => {
  const [metrics] = useState<MachineMetrics>(DEFAULT_MACHINE_METRICS);

  return (
    <div className="bg-slate-900 border border-indigo-500/30 rounded-xl p-5 text-slate-100 shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-indigo-500/10 rounded-lg border border-indigo-500/30 text-indigo-400">
            <Server className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white tracking-wide">Machine Classifier & Power Matrix</h3>
            <p className="text-xs text-slate-400">APM Subsystem: Any_Machine • Topology & ACPI Metrics</p>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
          {metrics.formFactor}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800">
          <div className="text-xs text-slate-400 flex items-center space-x-1.5 mb-1">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Power State (ACPI/APM)</span>
          </div>
          <div className="text-lg font-mono font-bold text-amber-400">{metrics.acpiPowerState}</div>
          <div className="text-[10px] text-slate-500 mt-1">APM Power Management Enabled</div>
        </div>

        <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800">
          <div className="text-xs text-slate-400 flex items-center space-x-1.5 mb-1">
            <Battery className="w-3.5 h-3.5 text-emerald-400" />
            <span>Battery Status</span>
          </div>
          <div className="text-lg font-mono font-bold text-emerald-400">
            {metrics.batteryStatus.levelPercentage}% ({metrics.batteryStatus.isCharging ? 'AC Powered' : 'Battery'})
          </div>
          <div className="text-[10px] text-slate-500 mt-1">Universal Power Sensor Active</div>
        </div>

        <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800">
          <div className="text-xs text-slate-400 flex items-center space-x-1.5 mb-1">
            <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
            <span>Thermal Zone</span>
          </div>
          <div className="text-lg font-mono font-bold text-rose-400">{metrics.thermalZoneCelsius} °C</div>
          <div className="text-[10px] text-slate-500 mt-1">Optimal Operating Range</div>
        </div>
      </div>

      <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-2">
        <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">System Firmware & ROM Details</h4>
        <div className="text-xs space-y-1 font-mono">
          <div className="flex justify-between">
            <span className="text-slate-500">Machine Identifier:</span>
            <span className="text-indigo-300">{metrics.machineId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">BIOS / ROM Vendor:</span>
            <span className="text-white">{metrics.motherboardVendor}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">BIOS Signature:</span>
            <span className="text-slate-300">{metrics.biosVersion}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default APMAnyMachineView;
