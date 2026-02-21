# 배포 가이드 (Deployment Guide)

이 프로젝트를 무료로 배포하는 방법들을 안내합니다.

## 🚀 추천 배포 플랫폼

### 1. Vercel (가장 추천 ⭐)

**장점:**
- Next.js 제작사가 만든 플랫폼으로 최적화됨
- 무료 티어가 매우 관대함 (개인 프로젝트에 충분)
- 자동 HTTPS, CDN, CI/CD 포함
- GitHub 연동으로 자동 배포 가능
- 커스텀 도메인 지원

**무료 티어 제한:**
- 월 100GB 대역폭
- 무제한 프로젝트
- 무제한 배포

**배포 방법:**

#### 방법 1: Vercel CLI 사용
```bash
# 1. Vercel CLI 설치
npm i -g vercel

# 2. 로그인
vercel login

# 3. 배포
vercel

# 4. 프로덕션 배포
vercel --prod
```

#### 방법 2: GitHub 연동 (권장)
1. GitHub에 저장소 생성 및 푸시
2. https://vercel.com 접속
3. "Add New Project" 클릭
4. GitHub 저장소 선택
5. 자동으로 감지되어 배포 시작
6. 완료 후 URL 제공 (예: `your-project.vercel.app`)

---

### 2. Netlify

**장점:**
- 사용하기 쉬운 인터페이스
- 무료 SSL 인증서
- 폼 처리 기능 포함
- GitHub 연동 지원

**무료 티어 제한:**
- 월 100GB 대역폭
- 300분 빌드 시간

**배포 방법:**
1. https://netlify.com 접속
2. "Add new site" → "Import an existing project"
3. GitHub 저장소 연결
4. 빌드 설정:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. 배포 시작

---

### 3. Railway

**장점:**
- Docker 지원
- 데이터베이스 포함 가능
- 월 $5 크레딧 (무료 티어)

**배포 방법:**
1. https://railway.app 접속
2. GitHub 저장소 연결
3. 자동으로 Next.js 감지
4. 배포 시작

---

### 4. Render

**장점:**
- 무료 SSL
- 자동 배포
- 쉬운 설정

**무료 티어 제한:**
- 서비스가 15분간 비활성화되면 슬리프 모드
- 느린 시작 시간

**배포 방법:**
1. https://render.com 접속
2. "New Web Service" 클릭
3. GitHub 저장소 연결
4. 설정:
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
5. 배포 시작

---

## 📋 배포 전 체크리스트

### 1. 환경 변수 확인
- 필요한 환경 변수가 있다면 배포 플랫폼에 설정

### 2. 빌드 테스트
```bash
npm run build
npm start
```

### 3. .gitignore 확인
- `node_modules`, `.next` 등이 제외되어 있는지 확인

### 4. package.json 스크립트 확인
- `build`, `start` 스크립트가 있는지 확인 ✅

---

## 🎯 가장 빠른 배포 방법 (Vercel)

### 단계별 가이드:

1. **GitHub 저장소 생성**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/your-username/your-repo.git
   git push -u origin main
   ```

2. **Vercel 배포**
   - https://vercel.com 접속
   - GitHub 계정으로 로그인
   - "Add New Project" 클릭
   - 저장소 선택
   - 자동 감지됨 (Next.js)
   - "Deploy" 클릭
   - 완료! (약 1-2분)

3. **커스텀 도메인 (선택사항)**
   - 프로젝트 설정 → Domains
   - 도메인 추가

---

## 💡 팁

- **Vercel**이 Next.js 프로젝트에 가장 적합합니다
- 이미 `@vercel/analytics`가 설치되어 있어 Vercel 배포 시 분석 기능 사용 가능
- GitHub에 푸시할 때마다 자동으로 재배포됩니다
- 환경 변수는 Vercel 대시보드에서 설정 가능합니다

---

## 🔧 문제 해결

### 빌드 에러 발생 시
```bash
# 로컬에서 빌드 테스트
npm run build

# 에러 확인 후 수정
```

### 이미지 최적화 문제
- `next.config.mjs`에 `images: { unoptimized: true }` 설정되어 있음
- Vercel에서는 자동 최적화되므로 이 설정 제거 가능

---

## 📞 도움이 필요하신가요?

배포 중 문제가 발생하면:
1. Vercel 문서: https://vercel.com/docs
2. Next.js 배포 가이드: https://nextjs.org/docs/deployment
