import type { DetectionResult } from '../types';

// API 키 패턴 정의
// 각 패턴은 일반적인 API 키 형식을 감지하기 위한 정규표현식입니다
export const KEY_PATTERNS = {
  // AWS Access Key ID: AKIA로 시작하는 20자리 문자열
  AWS_ACCESS_KEY: /AKIA[0-9A-Z]{16}/g,
  
  // AWS Secret Access Key: 40자리 base64 문자열
  AWS_SECRET_KEY: /aws_secret[_\-]?access[_\-]?key['"]?\s*[:=]\s*['"]?([A-Za-z0-9/+=]{40})['"]?/gi,
  
  // OpenAI API Key: sk-로 시작하는 51자리 문자열
  OPENAI_KEY: /sk-[a-zA-Z0-9]{48}/g,
  
  // GitHub Token: ghp_, ghs_, gh_로 시작하는 토큰
  GITHUB_TOKEN: /gh[ps]_[a-zA-Z0-9]{36,}/g,
  
  // GCP Service Account Key: JSON 형식의 서비스 계정 키
  GCP_KEY: /"type":\s*"service_account"/g,
  
  // 일반적인 API 키 패턴: api_key, api-key 등의 형식
  GENERIC_API_KEY: /api[_-]?key['"]?\s*[:=]\s*['"]?([a-zA-Z0-9_\-]{20,})['"]?/gi
};

/**
 * 파일 내용에서 API 키를 탐지하는 함수
 * @param content - 스캔할 파일의 내용
 * @returns 탐지된 API 키 목록
 */
export function detectKeys(content: string): DetectionResult[] {
  const results: DetectionResult[] = [];
  const lines = content.split('\n');
  
  // 각 패턴 타입에 대해 검사
  Object.entries(KEY_PATTERNS).forEach(([keyType, pattern]) => {
    lines.forEach((line, index) => {
      const matches = line.match(pattern);
      if (matches) {
        matches.forEach(match => {
          results.push({
            file: 'detected',
            line: index + 1,
            keyType,
            preview: match.substring(0, 20) + '...',
            severity: getSeverity(keyType)
          });
        });
      }
    });
  });
  
  return results;
}

/**
 * 키 타입에 따른 심각도 결정
 * @param keyType - 탐지된 키의 타입
 * @returns 심각도 레벨
 */
function getSeverity(keyType: string): 'HIGH' | 'MEDIUM' | 'LOW' {
  // AWS와 OpenAI 키는 높은 심각도
  if (keyType.includes('AWS') || keyType.includes('OPENAI')) return 'HIGH';
  // GitHub 토큰은 중간 심각도
  if (keyType.includes('GITHUB')) return 'MEDIUM';
  // 나머지는 낮은 심각도
  return 'LOW';
}

