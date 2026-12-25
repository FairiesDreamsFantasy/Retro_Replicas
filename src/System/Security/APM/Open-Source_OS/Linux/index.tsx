import React, { useState } from 'react';
import { Terminal, Shield, Cpu, HardDrive, Cpu as ProcessorIcon, Check } from 'lucide-react';

export interface LinuxKernelProfile {
  kernelRelease: string;
  architecture: string;
  posixComplianceLevel: string;
  glibcVersion: string;
  virtualProcFileSystem: boolean;
  activeModules: string[];
  securityCapabilities: string[];
}

export const DEFAULT_LINUX_PROFILE: LinuxKernelProfile = {
  kernelRelease: '6.6.21-anything-platform-apm',
  architecture: 'x86_64 / aarch64 Multi-Arch Kernel',
  posixComplianceLevel: 'IEEE Std 1003.1-2017 (POSIX.1-2017)',
  glibcVersion: '2.38',
  virtualProcFileSystem: true,
  activeModules: [
    'snd_seq_midi (WebAudio SoundFont Bridge)',
    'drm_kms_helper (Direct Rendering Infrastructure)',
    'evdev (Event Device Universal Controller Input)',
    'ext4 (High-speed Virtual Block Storage Engine)',
    'evp_crypto (Hardware-accelerated AES/SHA Security)'
  ],
  securityCapabilities: [
    'AppArmor / SELinux Policy Enforcement',
    'eBPF JIT Security Monitor Active',
    'Seccomp-BPF Syscall Filtering',
    'User Namespace Isolation'
  ]
};

export const APMLinuxView: React.FC = () => {
  const [profile] = useState<LinuxKernelProfile>(DEFAULT_LINUX_PROFILE);

  return (
    <div className="bg-slate-900 border border-teal-500/30 rounded-xl p-5 text-slate-100 shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-teal-500/10 rounded-lg border border-teal-500/30 text-teal-400">
            <Terminal className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white tracking-wide">Linux Kernel & POSIX Subsystem</h3>
            <p className="text-xs text-slate-400">APM Subsystem: Open-Source_OS/Linux • Open-Source Kernel Layer</p>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-teal-500/20 text-teal-300 border border-teal-500/40">
          KERNEL {profile.kernelRelease.split('-')[0]}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800">
          <div className="text-xs text-slate-400 mb-1">Architecture</div>
          <div className="text-base font-mono font-bold text-teal-400">{profile.architecture}</div>
        </div>

        <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800">
          <div className="text-xs text-slate-400 mb-1">POSIX Compliance</div>
          <div className="text-xs font-mono font-bold text-emerald-400">{profile.posixComplianceLevel}</div>
        </div>

        <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800">
          <div className="text-xs text-slate-400 mb-1">C Library Runtime</div>
          <div className="text-base font-mono font-bold text-cyan-400">GNU glibc {profile.glibcVersion}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
          <h4 className="text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wider">Active Kernel Modules</h4>
          <ul className="space-y-1 font-mono text-xs">
            {profile.activeModules.map((mod, i) => (
              <li key={i} className="flex items-center space-x-2 text-teal-300">
                <Check className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                <span>{mod}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
          <h4 className="text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wider">Security & Isolation Layer</h4>
          <ul className="space-y-1 font-mono text-xs">
            {profile.securityCapabilities.map((sec, i) => (
              <li key={i} className="flex items-center space-x-2 text-emerald-300">
                <Shield className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{sec}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default APMLinuxView;
