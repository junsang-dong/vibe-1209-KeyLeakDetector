export interface DetectionResult {
  file: string;
  line: number;
  keyType: string;
  preview: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
}

export interface LLMAnalysis {
  risk: string;
  incidents: string[];
  actions: string[];
}

export interface ScanResult {
  detections: DetectionResult[];
  analysis?: LLMAnalysis;
}

