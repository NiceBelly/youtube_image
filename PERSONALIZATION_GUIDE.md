# 🔧 개인정보 커스터마이징 가이드

이 프로젝트를 구매하신 후 반드시 다음 개인정보들을 본인의 정보로 교체해야 합니다.

## 📋 필수 교체 항목 체크리스트

### 1. Google AdSense 설정 (광고 수익화)

**교체할 값:**
- `YOUR-ADSENSE-ID` → 본인의 AdSense ID (예: `ca-pub-1234567890123456`)
- `YOUR-AD-SLOT` → 본인의 광고 슬롯 ID

**수정할 파일:**

#### `index.html`
```html
<!-- 4-8번째 줄 -->
<script
  async
  src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=YOUR-ADSENSE-ID"
  crossorigin="anonymous"
></script>
```

#### `components/AdBanner.tsx`
```tsx
<ins
  className="adsbygoogle"
  style={{ display: 'block' }}
  data-ad-client="YOUR-ADSENSE-ID"
  data-ad-slot="YOUR-AD-SLOT"
  data-ad-format="auto"
  data-full-width-responsive="true"
/>
```

#### `components/FloatingBottomAd.tsx`
```tsx
<ins
  className="adsbygoogle"
  style={{...}}
  data-ad-client="YOUR-ADSENSE-ID"
  data-ad-slot="YOUR-AD-SLOT"
  data-ad-format="horizontal"
  data-full-width-responsive="false"
/>
```

#### `components/SideFloatingAd.tsx`
```tsx
<ins
  className="adsbygoogle"
  style={{...}}
  data-ad-client="YOUR-ADSENSE-ID"
  data-ad-slot="YOUR-AD-SLOT"
  data-ad-format="vertical"
  data-full-width-responsive="false"
/>
```

**AdSense ID 발급 방법:**
1. [Google AdSense](https://www.google.com/adsense/) 접속
2. 계정 가입 및 사이트 등록
3. 광고 단위 생성
4. Publisher ID와 Ad Slot ID 복사

---

### 2. 도메인 URL 설정

**교체할 값:**
- `YOUR-DOMAIN.com` → 본인의 도메인 (예: `my-youtube-tool.com`)

**수정할 파일:**

#### `index.html`
메타 태그 섹션에서 다음 URL들을 교체:

```html
<!-- 네이버 메타태그 -->
<meta property="me2:image" content="https://YOUR-DOMAIN.com/og-image.png?v=2025100501" />

<!-- Open Graph -->
<meta property="og:url" content="https://YOUR-DOMAIN.com/" />
<meta property="og:image" content="https://YOUR-DOMAIN.com/og-image.png?v=2025100501" />
<meta property="og:image:secure_url" content="https://YOUR-DOMAIN.com/og-image.png?v=2025100501" />

<!-- Twitter Card -->
<meta name="twitter:image" content="https://YOUR-DOMAIN.com/og-image.png?v=2025100501" />

<!-- JSON-LD -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "url": "https://YOUR-DOMAIN.com",
  ...
}
</script>
```

---

### 3. GitHub 통합 설정 (선택사항)

API 가이드 자동 업데이트 기능을 사용하지 않는다면 건너뛰어도 됩니다.

**교체할 값:**
- `YOUR-GITHUB-USERNAME` → 본인의 GitHub 사용자명
- `YOUR-REPO-NAME` → 본인의 저장소 이름

**수정할 파일:**

#### `api/guide/api-key.js`
```javascript
async function updateGitHubFile(filePath, content, message) {
  const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
  const REPO_OWNER = 'YOUR-GITHUB-USERNAME';  // 본인 계정명
  const REPO_NAME = 'YOUR-REPO-NAME';         // 저장소명
  ...
}
```

#### `api/guide/user-guide.js`
```javascript
async function updateGitHubFile(filePath, content, message) {
  const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
  const REPO_OWNER = 'YOUR-GITHUB-USERNAME';  // 본인 계정명
  const REPO_NAME = 'YOUR-REPO-NAME';         // 저장소명
  ...
}
```

**GitHub Token 발급 방법:**
1. GitHub 설정 → Developer settings → Personal access tokens
2. "Generate new token" 클릭
3. `repo` 권한 부여
4. 토큰 복사 후 `.env` 파일에 추가

---

### 4. Google Gemini API 키 설정

**교체할 값:**
- `your_gemini_api_key_here` → 본인의 Gemini API 키

**수정할 파일:**

#### `.env`
```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

**API 키 발급 방법:**
1. [Google AI Studio](https://aistudio.google.com/app/apikey) 접속
2. "Create API Key" 클릭
3. 키 복사

---

## ✅ 검증 체크리스트

다음 항목들을 모두 확인하세요:

- [ ] AdSense ID가 모든 광고 컴포넌트에 적용되었는가?
- [ ] 도메인 URL이 모든 메타 태그에 적용되었는가?
- [ ] Gemini API 키를 발급받았는가?
- [ ] `.env` 파일을 생성하고 API 키를 입력했는가?
- [ ] (선택) GitHub 통합을 사용한다면 토큰과 저장소명을 설정했는가?
- [ ] `npm install` 후 `npm run dev`로 로컬에서 정상 작동하는가?
- [ ] `npm run build` 빌드가 성공하는가?

---

## 🔍 교체할 개인정보 검색 방법

모든 파일에서 플레이스홀더를 찾으려면:

```bash
# Windows PowerShell
Get-ChildItem -Recurse -File | Select-String "YOUR-ADSENSE-ID|YOUR-DOMAIN|YOUR-GITHUB-USERNAME"

# Linux/Mac
grep -r "YOUR-ADSENSE-ID\|YOUR-DOMAIN\|YOUR-GITHUB-USERNAME" .
```

---

## 🚨 주의사항

1. **절대 원본 개인정보를 그대로 사용하지 마세요** (AdSense 정책 위반)
2. **API 키를 GitHub에 절대 업로드하지 마세요** (`.env` 파일은 `.gitignore`에 포함됨)
3. **도메인 URL을 교체하지 않으면 SEO에 문제가 발생할 수 있습니다**
4. **광고 코드 교체 전에는 광고가 표시되지 않습니다**

---

## 📞 문제 해결

- **광고가 표시되지 않음**: AdSense ID/Slot ID 확인, AdSense 계정 승인 여부 확인
- **API 키 오류**: Gemini API 키 유효성 확인, 할당량 확인
- **빌드 실패**: `node_modules` 삭제 후 재설치, Node.js 버전 확인 (18+)
- **도메인 연결 안됨**: DNS 설정 확인, Vercel 도메인 설정 확인

---

**커스터마이징 완료 후 이 가이드는 삭제하거나 비공개로 유지하세요.**
