import React, { useState, useEffect } from 'react';
import { Cpu, HardDrive, Monitor, Volume2, Usb, Layers, CheckCircle, RefreshCw } from 'lucide-react';

export interface HardwarePeripheral {
  id: string;
  name: string;
  type: 'GPU' | 'AUDIO' | 'INPUT' | 'STORAGE' | 'BUS_BRIDGE';
  busAddress: string;
  status: 'ACTIVE' | 'STANDBY' | 'PROBING';
  vendorId: string;
  deviceId: string;
  capabilities: string[];
}

export interface HardwareProbeReport {
  totalDevicesFound: number;
  activeBusWidthBits: number;
  dmaChannelsAvailable: number[];
  irqLinesAssigned: Record<number, string>;
  peripherals: HardwarePeripheral[];
}

export const INITIAL_PERIPHERALS: HardwarePeripheral[] = [
  {
    id: 'HW-GPU-01',
    name: 'VGA / VBE 3.0 Hardware Accelerator Bridge',
    type: 'GPU',
    busAddress: '00:02.0',
    status: 'ACTIVE',
    vendorId: '0x1234',
    deviceId: '0x1111',
    capabilities: ['3D Acceleration', 'Standard Palette RAMDAC', 'Direct Framebuffer']
  },
  {
    id: 'HW-AUD-01',
    name: 'Sound Blaster Pro / WebAudio Spatial Engine',
    type: 'AUDIO',
    busAddress: '00:03.0',
    status: 'ACTIVE',
    vendorId: '0x1102',
    deviceId: '0x0002',
    capabilities: ['FM Synthesis', 'PCM Stereo 44.1kHz', 'Spatial 3D Panner']
  },
  {
    id: 'HW-INP-01',
    name: 'PS/2 Keyboard & Controller Subsystem Interface',
    type: 'INPUT',
    busAddress: '00:01.0',
    status: 'ACTIVE',
    vendorId: '0x0001',
    deviceId: '0x0001',
    capabilities: ['N-Key Rollover', 'GamePad API Bridge', 'Interrupt Driven']
  },
  {
    id: 'HW-STO-01',
    name: 'IDE/ATA Flash Controller Matrix',
    type: 'STORAGE',
    busAddress: '00:04.0',
    status: 'ACTIVE',
    vendorId: '0x8086',
    deviceId: '0x7111',
    capabilities: ['DMA Channel 1', 'PIO Mode 4', 'IndexedDB Persistence']
  }
];

export function probeUniversalHardware(): HardwareProbeReport {
  return {
    totalDevicesFound: INITIAL_PERIPHERALS.length,
    activeBusWidthBits: 64,
    dmaChannelsAvailable: [1, 3, 5, 7],
    irqLinesAssigned: {
      1: 'PS/2 Keyboard',
      5: 'Sound Blaster DSP',
      7: 'LPT1 Printer Port',
      14: 'Primary ATA Channel'
    },
    peripherals: INITIAL_PERIPHERALS
  };
}

export const APMAnyHardwareView: React.FC = () => {
  const [report, setReport] = useState<HardwareProbeReport>(probeUniversalHardware());
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setReport(probeUniversalHardware());
      setIsRefreshing(false);
    }, 300);
  };

  return (
    <div className="bg-slate-900 border border-cyan-500/30 rounded-xl p-5 text-slate-100 shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-cyan-500/10 rounded-lg border border-cyan-500/30 text-cyan-400">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white tracking-wide">Universal Hardware Prober</h3>
            <p className="text-xs text-slate-400">APM Subsystem: Any_Hardware • Universal Peripheral Logic</p>
          </div>
        </div>

        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="flex items-center space-x-2 px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold transition-all"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>Rescan Bus</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-xs text-slate-400">Devices Detected</div>
          <div className="text-xl font-mono font-bold text-cyan-400">{report.totalDevicesFound}</div>
        </div>
        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-xs text-slate-400">Bus Width</div>
          <div className="text-xl font-mono font-bold text-emerald-400">{report.activeBusWidthBits}-bit PCI/ISA</div>
        </div>
        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-xs text-slate-400">DMA Channels</div>
          <div className="text-xl font-mono font-bold text-purple-400">{report.dmaChannelsAvailable.join(', ')}</div>
        </div>
        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-xs text-slate-400">Active IRQs</div>
          <div className="text-xl font-mono font-bold text-amber-400">{Object.keys(report.irqLinesAssigned).length} Lines</div>
        </div>
      </div>

      <div className="space-y-2">
        <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Discovered Hardware Peripherals</h4>
        <div className="space-y-2">
          {report.peripherals.map((dev) => (
            <div key={dev.id} className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-2">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-slate-900 rounded border border-slate-700 text-cyan-400">
                  {dev.type === 'GPU' && <Monitor className="w-4 h-4" />}
                  {dev.type === 'AUDIO' && <Volume2 className="w-4 h-4" />}
                  {dev.type === 'INPUT' && <Usb className="w-4 h-4" />}
                  {dev.type === 'STORAGE' && <HardDrive className="w-4 h-4" />}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{dev.name}</div>
                  <div className="text-xs text-slate-500 font-mono">Bus {dev.busAddress} • Vendor: {dev.vendorId} • Device: {dev.deviceId}</div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {dev.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default APMAnyHardwareView;
