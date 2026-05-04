# StudyHub 배포 및 누구나 접속 가능하게 만들기

현재 사이트는 내 컴퓨터(`localhost`)에서만 작동합니다. 전 세계 누구나 접속하게 하려면 다음 과정을 따라야 합니다.

## 1. GitHub에 코드 올리기 (필수)
가장 먼저 코드를 온라인 저장소인 GitHub에 올려야 합니다.
1. [GitHub](https://github.com/) 계정을 만듭니다.
2. `study-hub` 폴더에서 다음 명령어를 입력하여 코드를 올립니다 (Git 설치 필요).
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   # GitHub 웹사이트에서 만든 레포지토리 주소 연결
   git remote add origin https://github.com/내아이디/study-hub.git
   git push -u origin main
   ```

## 2. 백엔드(서버) 배포: Railway
Railway는 서버와 데이터베이스를 무료/유료로 호스팅해주는 서비스입니다.
1. [Railway.app](https://railway.app/) 접속 후 GitHub 계정으로 로그인합니다.
2. **New Project** -> **Deploy from GitHub repo** 클릭 후 내 `study-hub` 저장소를 선택합니다.
3. **Settings** 탭에서 **Domains** -> **Generate Domain**을 클릭하면 `https://server-production-xxxx.up.railway.app` 같은 고유 주소가 생깁니다.
4. **Variables** 탭에 다음을 추가합니다:
   - `PORT`: `5000`

## 3. 프론트엔드(사이트) 배포: Vercel
Vercel은 사용자가 실제로 보는 화면을 배포하는 가장 쉬운 방법입니다.
1. [Vercel.com](https://vercel.com/) 접속 후 GitHub로 로그인합니다.
2. **Add New** -> **Project** -> 내 `study-hub` 저장소의 `client` 폴더를 선택합니다.
3. **Environment Variables**에 다음을 추가합니다:
   - `VITE_API_URL`: (위 2단계에서 받은 Railway 서버 주소)
4. **Deploy**를 누르면 `https://study-hub.vercel.app` 같은 나만의 웹사이트 주소가 생깁니다!

---

## 4. 카테고리 업데이트 내용
- **학년**: 중3, 고1, 고2, 고3 (고3은 현재 게시물이 없어 빈칸으로 보입니다.)
- **과목**: 국어, 수학, 영어, 탐구
- **콘텐츠**: 각 카테고리에 맞는 실제 학습 팁을 4개 추가해 두었습니다.

이제 위 가이드에 따라 배포를 진행하시거나, 제가 추가로 도와드릴 부분이 있다면 말씀해 주세요!
