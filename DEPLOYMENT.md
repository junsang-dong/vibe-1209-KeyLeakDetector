# Vercel 배포 가이드

이 문서는 API Key Leak Detector를 Vercel에 배포하는 방법을 안내합니다.

## 📋 사전 준비 사항

1. **Vercel 계정**: [vercel.com](https://vercel.com)에서 계정 생성
2. **GitHub 계정**: 이미 리포지토리에 코드가 푸시되어 있음
3. **OpenAI API 키**: LLM 분석 기능을 사용하기 위해 필요

## 🚀 배포 단계

### 1단계: Vercel 프로젝트 생성

1. [Vercel 대시보드](https://vercel.com/dashboard)에 로그인
2. "Add New..." → "Project" 클릭
3. GitHub 리포지토리에서 `junsang-dong/vibe-1209-KeyLeakDetector` 선택
4. "Import" 클릭

### 2단계: 프로젝트 설정

Vercel이 자동으로 다음을 감지합니다:
- **Framework Preset**: Vite (자동 감지)
- **Root Directory**: `./` (기본값)
- **Build Command**: `npm run build` (자동 감지)
- **Output Directory**: `dist` (자동 감지)

**설정 확인:**
- Framework Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install` (기본값)

### 3단계: 환경 변수 설정

**중요**: LLM 분석 기능을 사용하려면 반드시 환경 변수를 설정해야 합니다.

1. 프로젝트 설정 페이지에서 "Environment Variables" 섹션으로 이동
2. 다음 환경 변수 추가:

```
변수 이름: OPENAI_API_KEY
값: your_openai_api_key_here
```

**환경 변수 적용 범위:**
- Production: ✅ 체크
- Preview: ✅ 체크 (선택사항)
- Development: ✅ 체크 (선택사항)

### 4단계: 배포 실행

1. "Deploy" 버튼 클릭
2. 배포가 완료될 때까지 대기 (약 1-2분)
3. 배포 완료 후 제공되는 URL로 접속하여 테스트

## 🔧 Vercel 설정 파일 확인

프로젝트에 이미 `vercel.json` 파일이 포함되어 있어 serverless function이 자동으로 설정됩니다:

```json
{
  "functions": {
    "api/**/*.ts": {
      "runtime": "@vercel/node@3.0.0"
    }
  }
}
```

이 설정으로 `/api/analyze` 엔드포인트가 자동으로 생성됩니다.

## ✅ 배포 후 확인 사항

1. **프론트엔드 접속**: 배포된 URL로 접속하여 UI가 정상적으로 표시되는지 확인
2. **API 엔드포인트 테스트**: 
   - 브라우저 개발자 도구 → Network 탭
   - GitHub URL 입력 후 스캔 실행
   - `/api/analyze` 요청이 성공하는지 확인
3. **에러 로그 확인**: Vercel 대시보드 → Functions 탭에서 에러 확인

## 🔒 보안 체크리스트

배포 전 다음 사항을 확인하세요:

- ✅ `.env` 파일이 `.gitignore`에 포함되어 있음
- ✅ `OPENAI_API_KEY`가 환경 변수로만 설정됨 (코드에 하드코딩되지 않음)
- ✅ `vercel.json`에 CORS 설정이 포함되어 있음 (필요시)
- ✅ API 키가 GitHub에 커밋되지 않았는지 확인

## 🐛 문제 해결

### 문제: API 엔드포인트가 500 에러를 반환

**해결 방법:**
1. Vercel 대시보드 → Functions → `api/analyze` 클릭
2. 로그에서 에러 메시지 확인
3. `OPENAI_API_KEY` 환경 변수가 올바르게 설정되었는지 확인

### 문제: 빌드 실패

**해결 방법:**
1. Vercel 대시보드 → Deployments → 실패한 배포 클릭
2. 빌드 로그 확인
3. 로컬에서 `npm run build` 실행하여 동일한 에러가 발생하는지 확인

### 문제: CORS 에러

**해결 방법:**
`api/analyze.ts` 파일에 이미 CORS 헤더가 설정되어 있습니다. 만약 추가 설정이 필요하다면 `vercel.json`에 다음을 추가:

```json
{
  "headers": [
    {
      "source": "/api/(.*)",
      "headers": [
        { "key": "Access-Control-Allow-Origin", "value": "*" },
        { "key": "Access-Control-Allow-Methods", "value": "GET, POST, OPTIONS" },
        { "key": "Access-Control-Allow-Headers", "value": "Content-Type" }
      ]
    }
  ]
}
```

## 📝 추가 참고 사항

- **자동 배포**: GitHub에 푸시할 때마다 자동으로 재배포됩니다
- **프리뷰 배포**: Pull Request 생성 시 프리뷰 URL이 자동 생성됩니다
- **커스텀 도메인**: Vercel 대시보드에서 도메인을 연결할 수 있습니다

## 🎉 배포 완료!

배포가 완료되면 다음과 같은 URL이 제공됩니다:
- Production: `https://vibe-1209-key-leak-detector.vercel.app` (예시)
- 각 배포마다 고유한 URL이 생성됩니다

이제 GitHub 레포지토리 URL을 입력하여 API 키 탐지를 테스트할 수 있습니다!

