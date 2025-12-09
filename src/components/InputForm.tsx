import { useState } from 'react';

interface Props {
  onScan: (url: string) => void;
  loading: boolean;
}

export function InputForm({ onScan, loading }: Props) {
  const [url, setUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onScan(url.trim());
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">API Key Leak Detector</h1>
      <p className="text-gray-600 mb-6">
        GitHub 레포지토리에서 유출된 API 키를 탐지합니다
      </p>
      
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="GitHub URL 또는 Raw File URL을 입력하세요"
          className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !url.trim()}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? '분석 중...' : '스캔'}
        </button>
      </form>
    </div>
  );
}

