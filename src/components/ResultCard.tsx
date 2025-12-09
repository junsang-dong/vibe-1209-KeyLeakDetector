import type { DetectionResult, LLMAnalysis } from '../types';

interface Props {
  detections: DetectionResult[];
  analysis?: LLMAnalysis;
}

const SEVERITY_COLORS = {
  HIGH: 'bg-red-100 border-red-500 text-red-800',
  MEDIUM: 'bg-orange-100 border-orange-500 text-orange-800',
  LOW: 'bg-blue-100 border-blue-500 text-blue-800'
};

export function ResultCard({ detections, analysis }: Props) {
  if (detections.length === 0) {
    return (
      <div className="max-w-2xl mx-auto p-6 bg-green-50 border-2 border-green-500 rounded-lg">
        <p className="text-green-800 font-semibold text-center">
          ✓ 유출된 API 키가 발견되지 않았습니다
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-4">
      <h2 className="text-2xl font-bold text-red-600">
        ⚠️ {detections.length}개의 잠재적 API 키 발견
      </h2>

      {detections.map((detection, idx) => (
        <div
          key={idx}
          className={`p-4 border-2 rounded-lg ${SEVERITY_COLORS[detection.severity]}`}
        >
          <div className="flex justify-between items-start mb-2">
            <span className="font-mono text-sm font-semibold">{detection.keyType}</span>
            <span className="text-xs font-semibold px-2 py-1 rounded bg-white/50">
              {detection.severity}
            </span>
          </div>
          <p className="text-sm">
            Line {detection.line}: <code className="bg-white/50 px-1 rounded">{detection.preview}</code>
          </p>
        </div>
      ))}

      {analysis && (
        <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
          <h3 className="font-bold text-lg mb-3">🤖 AI 분석 결과</h3>
          <p className="mb-4 text-gray-700">{analysis.risk}</p>

          <div className="mb-4">
            <h4 className="font-semibold mb-2 text-gray-800">발생 가능한 사고:</h4>
            <ul className="list-disc pl-5 space-y-1">
              {analysis.incidents.map((incident, i) => (
                <li key={i} className="text-gray-700">{incident}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2 text-gray-800">대응 조치:</h4>
            <ul className="list-disc pl-5 space-y-1">
              {analysis.actions.map((action, i) => (
                <li key={i} className="text-gray-700">{action}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

