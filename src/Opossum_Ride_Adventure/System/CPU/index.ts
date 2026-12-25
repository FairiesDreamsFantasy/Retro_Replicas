/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CPU and Memory virtualization hardware monitor
 * Emulates hardware virtualization thread clocks (similar to VirtualBox)
 * to track performance and prevent memory leak spikes in the animation loop.
 */
export interface VirtualSysMetrics {
  virtualCpuUsage: number; // Simulated percentage
  ramAllocatedMb: number;   // Simulated footprint
  garbageCollectionCycles: number;
  coreTemperatureCelsius: number;
  activeVirtualCores: number;
  engineHz: number;
}

export class VirtualHardwareController {
  private baseRam = 12.4; // MBs
  private totalCycles = 0;
  private gcCycles = 0;
  private activeCores = 4;
  private maxRamCap = 32.0;

  // Track memory elements safely
  private mockAllocationHistory: number[] = [];

  constructor() {
    this.mockAllocationHistory = Array(20).fill(12.4);
  }

  /**
   * Safe cycle update run on every requestAnimationFrame iteration
   */
  public updateCycles(currentFps: number, isHighLoad: boolean): VirtualSysMetrics {
    this.totalCycles += 1;

    // Simulate safe RAM fluxations
    const jitter = Math.sin(this.totalCycles * 0.05) * 0.4;
    const loadFactor = isHighLoad ? 3.5 : 1.2;
    let computedRam = this.baseRam + jitter + loadFactor;

    // Check if GC cycle trigger limit reached (Virtual Virtualisation mechanism)
    if (computedRam > this.maxRamCap - 5.0) {
      this.gcCycles += 1;
      computedRam = this.baseRam + 1.0; // Recalled & GC optimized!
    }

    // Dynamic core temperatures
    const currentTemp = 36.5 + (isHighLoad ? 12.0 : 4.0) + Math.cos(this.totalCycles * 0.01) * 2.0;

    // Simulated virtual CPU usage
    const cpuTarget = isHighLoad ? 45.0 + Math.sin(this.totalCycles * 0.1) * 10 : 8.0 + currentFps * 0.1;

    return {
      virtualCpuUsage: Math.min(100, Math.max(1, Math.round(cpuTarget))),
      ramAllocatedMb: Math.min(this.maxRamCap, Math.round(computedRam * 10) / 10),
      garbageCollectionCycles: this.gcCycles,
      coreTemperatureCelsius: Math.round(currentTemp * 10) / 10,
      activeVirtualCores: this.activeCores,
      engineHz: Math.round(currentFps)
    };
  }

  public getHardwareSpecText(): string {
    return `Virtual Hypervisor Subsystem v1.0.0; Threads: ${this.activeCores}; Max Memory Ceiling Limit: ${this.maxRamCap}MB (Safe Virtualization Allocated)`;
  }
}
