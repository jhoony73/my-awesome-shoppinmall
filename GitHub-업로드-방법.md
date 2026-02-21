# GitHub 업로드 방법 (my-awesome-shoppinmall)

저장소 주소: **https://github.com/jhoony73/my-awesome-shoppinmall.git**

---

## 1. Git 사용자 정보 설정 (최초 1회만)

터미널에서 아래 두 줄을 실행하세요.  
**이메일**과 **이름**을 본인 GitHub 정보에 맞게 바꿔서 입력하세요.

```bash
git config --global user.email "본인이메일@example.com"
git config --global user.name "jhoony73"
```

예시:
```bash
git config --global user.email "jhoony73@gmail.com"
git config --global user.name "jhoony73"
```

---

## 2. 프로젝트 폴더로 이동

```bash
cd /home/park/dev/PROJECTS
```

---

## 3. 커밋하고 원격 저장소 연결

아래 명령어를 **순서대로** 실행하세요.

```bash
git commit -m "Initial commit: MAISON 프로젝트 업로드"
git branch -M main
git remote add origin https://github.com/jhoony73/my-awesome-shoppinmall.git
```

※ 이미 `git remote add`를 했다는 오류가 나오면, 다음만 실행:
```bash
git commit -m "Initial commit: MAISON 프로젝트 업로드"
git branch -M main
```

---

## 4. GitHub에 올리기 (푸시)

```bash
git push -u origin main
```

- **처음 푸시** 시 GitHub 로그인 창이 뜰 수 있습니다.
- **비밀번호**를 넣으라고 하면, GitHub **비밀번호가 아니라**  
  **Personal Access Token**을 넣어야 합니다.
  - 토큰 만들기: GitHub → Settings → Developer settings → Personal access tokens → Generate new token (classic) → `repo` 체크 → 생성 후 복사해서 비밀번호 칸에 붙여넣기

---

## 5. 확인

브라우저에서 **https://github.com/jhoony73/my-awesome-shoppinmall** 접속해서  
파일들이 올라갔는지 확인하세요.

---

## 요약: 한 번에 복사해서 쓸 수 있는 명령어

**1단계: 사용자 정보 (이메일/이름 한 번만 설정)**
```bash
git config --global user.email "본인이메일@example.com"
git config --global user.name "jhoony73"
```

**2단계: 프로젝트 폴더에서**
```bash
cd /home/park/dev/PROJECTS
git commit -m "Initial commit: MAISON 프로젝트 업로드"
git branch -M main
git remote add origin https://github.com/jhoony73/my-awesome-shoppinmall.git
git push -u origin main
```

(`git remote add` 오류가 나면 그 줄만 빼고 다시 실행한 뒤 `git push -u origin main` 실행)
