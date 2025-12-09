# 🎬 유튜브 롱폼 이미지 생성기

Google Gemini AI를 활용한 유튜브 롱폼 콘텐츠 제작 도구입니다. 일관된 캐릭터와 스토리보드 이미지를 쉽고 빠르게 생성하여 영상 제작 시간을 단축할 수 있습니다.

## ✨ 주요 기능

- **AI 캐릭터(페르소나) 생성**: 다양한 스타일의 일관된 캐릭터 이미지 생성
- **스토리보드 이미지 생성**: 스크립트 기반 장면별 이미지 자동 생성
- **카메라 앵글 이미지 생성**: 동일 장면의 다양한 시점 이미지 생성
- **일관된 스타일 유지**: 모든 이미지에서 동일한 비주얼 스타일 적용
- **대량 이미지 처리**: 여러 장면을 한 번에 생성
- **자동 저장**: 브라우저 재시작 후에도 생성한 이미지 보존
- **API 자동 재시도**: API 한도 초과 시 지수 백오프 알고리즘으로 자동 재시도

## 🚀 시작하기

### 사전 요구사항

- Node.js 18+ 
- npm 또는 yarn
- Google Gemini API 키 ([발급 방법](https://aistudio.google.com/app/apikey))

### 설치

1. 의존성 설치:
```bash
npm install
```

2. 환경 변수 설정:
`.env.example` 파일을 참고하여 `.env` 파일을 생성하고 API 키를 설정하세요.

```bash
cp .env.example .env
```

3. 개발 서버 실행:
```bash
npm run dev
```

### 빌드

프로덕션 빌드:
```bash
npm run build
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

## 📦 기술 스택

- **React 18** + TypeScript
- **Vite** - 빌드 도구
- **TailwindCSS** - 스타일링
- **Google Gemini 2.5 Flash** - AI 이미지 생성
- **Vercel** - 배포 플랫폼

## 🔧 구성 및 커스터마이징

### 1. Google AdSense 설정

광고 수익화를 원하시면 다음 파일들에서 `YOUR-ADSENSE-ID`와 `YOUR-AD-SLOT`을 본인의 AdSense 정보로 교체하세요:

- `index.html` (4번째 줄)
- `components/AdBanner.tsx`
- `components/FloatingBottomAd.tsx`
- `components/SideFloatingAd.tsx`

### 2. 도메인 설정

다음 파일들에서 `YOUR-DOMAIN.com`을 본인의 도메인으로 교체하세요:

- `index.html` (메타 태그 URL들)

### 3. GitHub 통합 (선택사항)

API 가이드 자동 업데이트 기능을 사용하려면:

- `api/guide/api-key.js`
- `api/guide/user-guide.js`

파일들에서 `YOUR-GITHUB-USERNAME`과 `YOUR-REPO-NAME`을 교체하세요.

### 4. Gemini API 키

브라우저에서 직접 입력하거나, `.env` 파일에 설정할 수 있습니다.

## 📝 사용 방법

1. **API 키 입력**: Google Gemini API 키를 입력합니다
2. **페르소나 생성**: 캐릭터 설명을 입력하여 일관된 캐릭터 이미지를 생성합니다
3. **스토리보드 생성**: 스크립트를 입력하면 장면별 이미지가 자동 생성됩니다
4. **카메라 앵글**: 하나의 장면을 다양한 각도에서 촬영한 이미지를 생성합니다
5. **다운로드**: 생성된 이미지를 개별 또는 전체 다운로드합니다

## ⚙️ API 재시도 정책

API 한도 초과 시 자동으로 재시도합니다:
- 1차: 10초 대기
- 2차: 20초 대기
- 3차: 40초 대기
- 4차: 80초 대기
- 5차: 160초 대기

## 🔒 개인정보 보호

- API 키는 브라우저 localStorage에만 저장됩니다
- 서버로 전송되지 않습니다
- "기억하기" 체크 해제 시 브라우저 종료 시 자동 삭제됩니다

## 📜 라이선스

이 프로젝트는 상업적 판매용으로 제공됩니다. 구매자는 코드를 자유롭게 수정하고 배포할 수 있습니다.

## 🆘 지원

문제가 발생하거나 질문이 있으시면 이슈를 등록해주세요.

## 🎨 스크린샷

(여기에 스크린샷을 추가하세요)

---

**Made with ❤️ for YouTube Creators**
