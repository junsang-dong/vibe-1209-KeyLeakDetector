# API Key Leak Detector

GitHub 레포지토리에서 유출된 API 키를 탐지하는 웹 애플리케이션입니다.

## 기능

- 🔍 GitHub 레포지토리 파일에서 API 키 자동 탐지
- 🤖 AI 기반 위험도 분석 및 대응 조치 제안
- 🎨 직관적인 UI로 심각도별 색상 구분
- ⚡ Vite 기반 빠른 개발 환경

## 지원하는 API 키 타입

- AWS Access Key ID
- AWS Secret Access Key
- OpenAI API Key
- GitHub Token
- GCP Service Account Key
- 일반적인 API Key 패턴

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env` 파일을 생성하고 OpenAI API 키를 설정하세요:

```bash
OPENAI_API_KEY=your_openai_api_key_here
```

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173`을 열어 확인하세요.

### 4. 빌드

```bash
npm run build
```

## 배포 (Vercel)

1. GitHub에 프로젝트를 푸시합니다
2. Vercel에 프로젝트를 import합니다
3. Vercel 환경 변수에 `OPENAI_API_KEY`를 추가합니다
4. 배포가 완료되면 자동으로 API 엔드포인트가 생성됩니다

## 보안 체크리스트

- ✅ API 키는 Vercel 환경 변수에만 저장
- ✅ 프론트엔드 코드에 API 키 없음
- ✅ `.env` 파일은 `.gitignore`에 포함
- ✅ CORS 적절히 설정
- ✅ 에러 메시지에 민감 정보 노출 없음

## 프로젝트 구조

```
src/
├── components/      # React 컴포넌트
├── services/         # API 서비스
├── types/           # TypeScript 타입 정의
├── utils/           # 유틸리티 함수
├── App.tsx          # 메인 앱 컴포넌트
└── main.tsx         # 진입점
api/
└── analyze.ts       # Vercel serverless function
```

## 사용 방법

1. GitHub 레포지토리 URL 또는 raw 파일 URL을 입력합니다
2. "스캔" 버튼을 클릭합니다
3. 탐지된 API 키와 AI 분석 결과를 확인합니다

## 라이선스

MIT

