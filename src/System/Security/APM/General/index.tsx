import React, { useState, useEffect } from 'react';
import { ShieldCheck, Cpu, HardDrive, Cpu as ProcessorIcon, RefreshCw, Activity } from 'lucide-react';

export interface APMVirtualRegisterState {
  controlRegister: number;     // CR0 register simulation (e.g. 0x80000001)
  statusRegister: number;      // SR register simulation (e.g. 0x00000200)
  entropySeed: string;         // Cryptographic hardware seed
  virtualBusSpeedMHz: number;  // Virtual system bus clock
  securityLevel: 'MAXIMUM' | 'ENHANCED' | 'STANDARD';
  registerArray: number[];     // 8 virtual registers (R0-R7)
}

export interface APMProfile {
  id: string;
  name: string;
  architecture: string;
  platformType: string;
  registerState: APMVirtualRegisterState;
  initializedAt: string;
  isVerified: boolean;
}

export interface APMCalibrationResult {
  latencyMs: number;
  entropyIntegrity: number; // 0 - 100%
  clockJitterPps: number;
  passVerification: boolean;
  timestamp: string;
}

export const DEFAULT_APM_REGISTERS: number[] = [
  0x1F0A4B00, 0x0000DEAD, 0xCAFEBABE, 0x0000FEFF,
  0x80000003, 0x12345678, 0x9ABCDEF0, 0xFFFFFFFF
];

export const DEFAULT_APM_PROFILE: APMProfile = {
  id: 'APM-GEN-UNIV-01',
  name: 'Universal Anything Platform Security Core',
  architecture: 'Hybrid x86_64 / RISC-V Virtual Architecture',
  platformType: 'Universal Cross-Platform Emulator Matrix',
  registerState: {
    controlRegister: 0x80000001,
    statusRegister: 0x00000200,
    entropySeed: '0x8F9A3C7E1B2D4F5A6C8B0E',
    virtualBusSpeedMHz: 133.33,
    securityLevel: 'MAXIMUM',
    registerArray: DEFAULT_APM_REGISTERS
  },
  initializedAt: new Date().toISOString(),
  isVerified: true
};

export function calibratePlatformMetrics(): APMCalibrationResult {
  const start = performance.now();
  let hash = 0x811C9DC5;
  for (let i = 0; i < 10000; i++) {
    hash ^= i;
    hash = Math.imul(hash, 0x01000193);
  }
  const end = performance.now();
  const latency = parseFloat((end - start).toFixed(3));

  return {
    latencyMs: Math.max(0.01, latency),
    entropyIntegrity: 99.85,
    clockJitterPps: 0.002,
    passVerification: true,
    timestamp: new Date().toLocaleTimeString()
  };
}

export function calculateHardwareEntropy(registers: number[]): string {
  const sum = registers.reduce((acc, val) => (acc ^ val) >>> 0, 0xDEADBEEF);
  return '0x' + sum.toString(16).toUpperCase().padStart(8, '0');
}

export function validateRegisterState(state: APMVirtualRegisterState): boolean {
  return state.registerArray.length === 8 && state.controlRegister !== 0;
}

export const APMGeneralView: React.FC = () => {
  const [profile, setProfile] = useState<APMProfile>(DEFAULT_APM_PROFILE);
  const [calibration, setCalibration] = useState<APMCalibrationResult>(calibratePlatformMetrics());
  const [isCalibrating, setIsCalibrating] = useState<boolean>(false);

  const handleRecalibrate = () => {
    setIsCalibrating(true);
    setTimeout(() => {
      const newCal = calibratePlatformMetrics();
      setCalibration(newCal);

      // Rotate random virtual registers safely
      const updatedRegs = profile.registerState.registerArray.map((reg) => 
        (reg ^ Math.floor(Math.random() * 0xFF)) >>> 0
      );

      setProfile((prev) => ({
        ...prev,
        registerState: {
          ...prev.registerState,
          entropySeed: calculateHardwareEntropy(updatedRegs),
          registerArray: updatedRegs
        }
      }));

      setIsCalibrating(false);
    }, 400);
  };

  return (
    <div className="bg-slate-900 border border-emerald-500/30 rounded-xl p-5 text-slate-100 shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-emerald-500/10 rounded-lg border border-emerald-500/30 text-emerald-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white tracking-wide">{profile.name}</h3>
            <p className="text-xs text-slate-400">{profile.architecture} • ID: {profile.id}</p>
          </div>
        </div>

        <button
          onClick={handleRecalibrate}
          disabled={isCalibrating}
          className="flex items-center space-x-2 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold transition-all disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isCalibrating ? 'animate-spin' : ''}`} />
          <span>{isCalibrating ? 'Calibrating...' : 'Recalibrate APM'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-xs text-slate-400 flex items-center space-x-1.5 mb-1">
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            <span>Entropy Integrity</span>
          </div>
          <div className="text-xl font-mono font-bold text-emerald-400">{calibration.entropyIntegrity}%</div>
          <div className="text-[10px] text-slate-500 mt-1">Seed: {profile.registerState.entropySeed}</div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-xs text-slate-400 flex items-center space-x-1.5 mb-1">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>Virtual Bus Speed</span>
          </div>
          <div className="text-xl font-mono font-bold text-cyan-400">{profile.registerState.virtualBusSpeedMHz} MHz</div>
          <div className="text-[10px] text-slate-500 mt-1">Jitter: {calibration.clockJitterPps} pps</div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-xs text-slate-400 flex items-center space-x-1.5 mb-1">
            <HardDrive className="w-3.5 h-3.5 text-purple-400" />
            <span>Probe Latency</span>
          </div>
          <div className="text-xl font-mono font-bold text-purple-400">{calibration.latencyMs} ms</div>
          <div className="text-[10px] text-slate-500 mt-1">Status: {calibration.passVerification ? 'VERIFIED' : 'UNVERIFIED'}</div>
        </div>
      </div>

      <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
        <h4 className="text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wider">APM Hardware Register Array (R0 - R7)</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 font-mono text-xs">
          {profile.registerState.registerArray.map((reg, idx) => (
            <div key={idx} className="bg-slate-900 px-2.5 py-1.5 rounded border border-slate-800 flex justify-between">
              <span className="text-slate-500">R{idx}:</span>
              <span className="text-emerald-400 font-bold">0x{reg.toString(16).toUpperCase().padStart(8, '0')}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default APMGeneralView;
