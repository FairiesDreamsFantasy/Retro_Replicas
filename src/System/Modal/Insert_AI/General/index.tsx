import { AIMeterMetrics, geminiAIService } from '../../../AI/External/Gemini/General';

export interface InsertAIModalState {
  apiKeyInput: string;
  isTesting: boolean;
  testResult: {
    status: 'idle' | 'success' | 'error';
    message: string;
    latency?: number;
  } | null;
}

export const initialModalState: InsertAIModalState = {
  apiKeyInput: '',
  isTesting: false,
  testResult: null
};

export const getScientificAsciiMeter = (metrics: AIMeterMetrics, inputLength: number): string => {
  const bars = Math.min(20, Math.max(0, Math.round((metrics.bufferHealthPct / 100) * 20)));
  const barStr = '█'.repeat(bars) + '░'.repeat(20 - bars);

  const statusTag = metrics.lastStatus.padEnd(8, ' ');
  const latStr = (metrics.lastLatencyMs > 0 ? `${metrics.lastLatencyMs}ms` : '---').padStart(6, ' ');
  const reqStr = String(metrics.requestCount).padStart(4, '0');
  const tokStr = String(metrics.totalTokensProcessed).padStart(6, '0');
  const inputLenStr = String(inputLength).padStart(3, '0');

  return [
    `+-------------------------------------------------------------+`,
    `| [SYS::AI_TELEMETRY_METER v2.5]       STATUS: [${statusTag}] |`,
    `| INTEGRITY BUFFER : [${barStr}] ${metrics.bufferHealthPct.toFixed(1)}%     |`,
    `+-------------------------------------------------------------+`,
    `| KEY_REGISTER     : ${metrics.apiKeyMasked.padEnd(28, ' ')} [LEN:${inputLenStr}] |`,
    `| REQUEST_OPS      : ${reqStr} ACCUM     | LATENCY : ${latStr}     |`,
    `| TOKEN_THROUGHPUT : ${tokStr} TOKENS    | BUFFER  : SYNCED      |`,
    `+-------------------------------------------------------------+`,
    `| LOG: ${metrics.lastStatusMessage.slice(0, 53).padEnd(53, ' ')} |`,
    `+-------------------------------------------------------------+`
  ].join('\n');
};
