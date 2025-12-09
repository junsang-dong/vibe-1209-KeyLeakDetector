import { useState } from 'react';
import { InputForm } from './components/InputForm';
import { ResultCard } from './components/ResultCard';
import { LoadingSpinner } from './components/LoadingSpinner';
import { fetchGitHubContent } from './services/github';
import { detectKeys } from './utils/patterns';
import type { ScanResult } from './types';

function App() {
  const [result, setResult] = useState<ScanResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleScan = async (url: string) => {
    setLoading(true);
    setError('');
    setResult(null);

    try {
      // 1. GitHub에서 파일 내용 가져오기
      const content = await fetchGitHubContent(url);

      // 2. 정규표현식으로 API 키 탐지
      const detections = detectKeys(content);

      // 3. API 키가 발견된 경우 LLM으로 분석 요청
      let analysis;
      if (detections.length > 0) {
        try {
          const response = await fetch('/api/analyze', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ detections })
          });

          if (!response.ok) {
            throw new Error(`분석 요청 실패: ${response.statusText}`);
          }

          analysis = await response.json();
        } catch (analysisError) {
          console.error('LLM 분석 실패:', analysisError);
          // 분석 실패해도 탐지 결과는 표시
        }
      }

      setResult({ detections, analysis });
    } catch (err) {
      setError('스캔 실패: ' + (err instanceof Error ? err.message : '알 수 없는 오류'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <InputForm onScan={handleScan} loading={loading} />
      
      {loading && <LoadingSpinner />}
      
      {error && (
        <div className="max-w-2xl mx-auto mt-4 p-4 bg-red-50 text-red-600 rounded-lg border border-red-200">
          <p className="font-semibold">오류 발생</p>
          <p>{error}</p>
        </div>
      )}
      
      {result && !loading && <ResultCard {...result} />}
    </div>
  );
}

export default App;

