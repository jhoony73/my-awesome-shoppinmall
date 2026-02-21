# Vercel 배포 가이드 (완전 초보용)

차근차근 따라만 하시면 됩니다. 한 단계씩 진행하세요.

---

## 준비물 (미리 확인)

- [ ] **컴퓨터** (지금 쓰는 것)
- [ ] **인터넷**
- [ ] **GitHub 계정** (없으면 아래 1단계에서 만듦)
- [ ] **이메일 주소** (가입용)

---

# 1단계: GitHub 계정 만들기

1. 브라우저에서 **https://github.com** 접속
2. 오른쪽 위 **Sign up** 클릭
3. 이메일, 비밀번호, 사용자 이름 입력 후 가입
4. 이메일 인증 완료 (메일함 확인)

✅ **완료:** GitHub 로그인된 상태

---

# 2단계: GitHub에 '저장소' 만들기

저장소 = 프로젝트를 올려둘 온라인 창고라고 생각하면 됩니다.

1. GitHub 로그인한 상태에서 **오른쪽 위 + 버튼** 클릭
2. **New repository** 선택
3. 아래처럼 입력:
   - **Repository name:** `maison` (또는 원하는 이름, 영어로)
   - **Description:** 비워도 됨
   - **Public** 선택
   - **"Add a README file" 체크하지 마세요** (비워둠)
4. **Create repository** 클릭

5. **다음 화면 주소를 복사해 두세요.**  
   예: `https://github.com/내아이디/maison`  
   (나중에 터미널에서 쓸 겁니다)

✅ **완료:** 빈 저장소가 생성됨

---

# 3단계: 컴퓨터에 Git 설치되어 있는지 확인

1. **터미널**을 엽니다.
   - Windows: `Win + R` → `cmd` 입력 후 Enter  
   - Mac: Spotlight(`Cmd + Space`) → "터미널" 입력
   - Linux: 터미널 앱 실행

2. 아래 명령어 입력 후 Enter:
   ```bash
   git --version
   ```
   - `git version 2.x.x` 처럼 나오면 **설치됨**
   - "명령을 찾을 수 없습니다" 나오면 **설치 필요**

3. **Git이 없다면:**
   - https://git-scm.com 접속해서 다운로드 후 설치
   - 설치 후 터미널을 **다시 열고** `git --version` 다시 확인

✅ **완료:** `git --version` 이 정상적으로 나옴

---

# 4단계: 프로젝트 폴더에서 Git 초기화하고 GitHub에 올리기

**중요:** 아래는 모두 **프로젝트 폴더 안**에서 해야 합니다.  
(예: `C:\Users\내이름\dev\PROJECTS` 또는 `/home/park/dev/PROJECTS`)

1. 터미널에서 프로젝트 폴더로 이동:
   ```bash
   cd /home/park/dev/PROJECTS
   ```
   (Windows면 경로가 다를 수 있음. 예: `cd C:\Users\내이름\dev\PROJECTS`)

2. **Git 저장소로 만들기:**
   ```bash
   git init
   ```

3. **올릴 파일 추가:**
   ```bash
   git add .
   ```
   (마침표(.)까지 정확히 입력)

4. **첫 번째 커밋(저장) 하기:**
   ```bash
   git commit -m "첫 배포"
   ```

5. **기본 브랜치 이름 설정 (한 번만):**
   ```bash
   git branch -M main
   ```

6. **GitHub 저장소 연결:**  
   `https://github.com/내아이디/maison` 부분을 **2단계에서 만든 본인 주소**로 바꿔서 입력:
   ```bash
   git remote add origin https://github.com/내아이디/maison.git
   ```

7. **GitHub에 올리기:**
   ```bash
   git push -u origin main
   ```
   - 처음이면 **GitHub 로그인** 창이 뜰 수 있음 (브라우저 또는 터미널)
   - **비밀번호** 자리에는 GitHub **Personal Access Token**을 넣어야 할 수 있음  
     → 아래 "비밀번호 대신 토큰 쓰기" 참고

8. 푸시가 끝나면 GitHub 웹사이트에서 **저장소 페이지**를 새로고침해 보세요.  
   파일들이 보이면 성공입니다.

✅ **완료:** 프로젝트 코드가 GitHub에 올라감

---

## (참고) 비밀번호 대신 토큰 쓰기

`git push` 할 때 비밀번호를 넣으라고 하는데, GitHub는 보안 때문에 **비밀번호 대신 토큰**을 씁니다.

1. GitHub 로그인 → 오른쪽 위 **프로필 사진** 클릭
2. **Settings** → 왼쪽 맨 아래 **Developer settings**
3. **Personal access tokens** → **Tokens (classic)**
4. **Generate new token (classic)** 클릭
5. **Note:** `vercel-deploy` 같은 이름 입력
6. **Expiration:** 90 days 또는 No expiration
7. **repo** 체크
8. **Generate token** 클릭
9. **나타난 토큰을 복사** (한 번만 보여주므로 잃어버리지 마세요)
10. `git push` 할 때 **Password** 칸에 이 **토큰**을 붙여넣기

---

# 5단계: Vercel 가입하고 프로젝트 연결

1. 브라우저에서 **https://vercel.com** 접속
2. **Sign Up** 클릭
3. **Continue with GitHub** 선택
4. GitHub 로그인 허용 (Authorize)
5. Vercel이 GitHub 저장소 목록을 가져옴

✅ **완료:** Vercel 로그인됨

---

# 6단계: Vercel에서 배포하기

1. Vercel 대시보드에서 **Add New...** → **Project** 클릭
2. **Import Git Repository**에서 방금 올린 저장소 이름(예: `maison`) 찾기
3. **Import** 클릭
4. **Configure Project** 화면:
   - **Framework Preset:** Next.js (보통 자동 선택됨)
   - **Root Directory:** 비워둠
   - **Build Command:** `npm run build` (기본값 그대로)
   - **Output Directory:** 기본값 그대로
   - **Install Command:** `npm install` (기본값 그대로)
5. **Deploy** 버튼 클릭
6. 1~2분 기다리면 **Building...** → **Ready** 로 바뀜
7. **Visit** 버튼 클릭하면 **배포된 사이트 주소**로 이동  
   예: `https://maison-xxxx.vercel.app`

✅ **완료:** 배포 끝! 이 주소를 누구에게나 공유할 수 있습니다.

---

# 7단계: 나중에 수정했을 때 다시 배포하기

코드를 수정한 뒤 다시 배포하려면:

1. 터미널에서 프로젝트 폴더로 이동
2. 아래 세 줄만 실행:
   ```bash
   git add .
   git commit -m "내용 수정"
   git push
   ```
3. Vercel이 자동으로 **다시 빌드 & 배포**합니다.  
   (Vercel 대시보드에서 진행 상황 확인 가능)

---

## 요약 체크리스트

| 순서 | 할 일 | 완료 |
|------|--------|------|
| 1 | GitHub 계정 만들기 | ☐ |
| 2 | GitHub에 새 저장소(Repository) 만들기 | ☐ |
| 3 | Git 설치 확인 (`git --version`) | ☐ |
| 4 | 프로젝트 폴더에서 `git init` → `add` → `commit` → `remote` → `push` | ☐ |
| 5 | Vercel 가입 (GitHub로 로그인) | ☐ |
| 6 | Vercel에서 저장소 Import → Deploy | ☐ |
| 7 | Visit으로 배포된 주소 확인 | ☐ |

---

## 자주 하는 실수

- **경로 잘못됨:** `cd` 로 반드시 **프로젝트 폴더 안**으로 들어간 뒤 `git` 명령 실행
- **저장소 주소 오타:** `git remote add origin` 뒤 주소가 본인 GitHub 주소와 같은지 확인
- **비밀번호 안 됨:** GitHub 비밀번호 대신 **Personal Access Token** 사용
- **README 추가했을 때:** 2단계에서 "Add a README" 체크했으면, 4단계에서 `git pull origin main --rebase` 한 다음 `git push` 할 수 있음

---

## 막히는 부분이 있으면

- 어느 단계에서 막혔는지 (예: 4단계 `git push` 할 때)
- 터미널에 나온 **에러 메시지**를 그대로 복사해서 물어보시면, 그다음 단계를 구체적으로 안내해 드릴 수 있습니다.

이 가이드대로 하시면 Vercel 배포까지 차근차근 진행할 수 있습니다.
