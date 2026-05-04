# StudyHub 운영 및 배포 가이드

이 가이드는 바탕화면에 생성된 `study-hub` 프로젝트를 실행하고, 외부 사람들이 접속할 수 있게 배포하는 방법, 그리고 콘텐츠를 채우는 방법을 설명합니다.

## 1. 로컬에서 실행하기 (내 컴퓨터에서 확인)

먼저 두 개의 터미널(또는 명령 프롬프트)을 엽니다.

### 1) 서버(Backend) 실행
```bash
cd desktop/study-hub/server
npm install  # 처음 한 번만 실행
npx tsx src/index.ts
```
- 서버가 켜지면 `Server is running on port 5000` 메시지가 뜹니다.

### 2) 클라이언트(Frontend) 실행
```bash
cd desktop/study-hub/client
npm install  # 처음 한 번만 실행
npm run dev
```
- 화면에 뜨는 주소(예: `http://localhost:5173`)를 브라우저에 입력하면 사이트가 열립니다.

---

## 2. 누구나 접속하게 만들기 (배포)

내 컴퓨터에서만 보이는 사이트를 전 세계 누구나 접속하게 하려면 **배포(Deployment)** 과정이 필요합니다. 가장 쉬운 추천 조합은 다음과 같습니다.

### 1) 프론트엔드 (클라이언트) 배포: **Vercel** (무료)
- [Vercel](https://vercel.com/)에 가입하고 `client` 폴더를 업로드하면 `study-hub.vercel.app` 같은 주소를 줍니다.

### 2) 백엔드 (서버) 배포: **Railway** 또는 **Render** (무료/유료)
- 서버와 SQLite DB를 함께 올려야 합니다. Railway가 설정이 가장 간편합니다.

> **꿀팁**: 초기에는 배포가 복잡할 수 있으니, 우선 로컬에서 내용을 다 채운 뒤에 배포를 진행하는 것이 좋습니다. 배포가 필요할 때 저에게 다시 물어봐 주세요!

---

## 3. 사이트 내용(콘텐츠) 넣는 법

현재 사이트는 **SQLite**라는 가벼운 데이터베이스를 사용합니다. 내용을 넣는 방법은 세 가지가 있습니다.

### 방법 A: 코드에서 직접 넣기 (초보 추천)
`server/src/db.ts` 파일을 열어보면 아래와 같은 코드가 있습니다.
```typescript
await db.run(`INSERT INTO posts (title, content, subject_id, grade_id) VALUES (?, ?, ?, ?)`, 
  '새로운 제목', '마크다운 형식의 내용', 과목ID, 학년ID);
```
여기에 내용을 추가하고 서버를 다시 켜면 자동으로 DB에 저장됩니다.

### 방법 B: DB 관리 도구 사용 (강력 추천)
- **[SQLite Browser](https://sqlitebrowser.org/)** 같은 무료 프로그램을 설치합니다.
- `server/data/database.sqlite` 파일을 열면 엑셀처럼 데이터를 직접 타이핑해서 넣을 수 있습니다.

### 방법 C: 관리자 페이지 만들기 (심화)
사이트 내에 글쓰기 양식을 만들어 직접 등록하게 할 수 있습니다. 이 기능이 필요하시면 제가 코드를 짜드릴 수 있습니다.

---

## 4. 수익 창출 포인트

1. **광고(AdSense)**: `client/src/pages/Home.tsx`의 `<div className="ad-placeholder">` 부분에 나중에 승인받은 광고 코드를 넣으세요.
2. **유료 자료**: `server/data` 폴더에 PDF를 올리고, 해당 파일의 다운로드 링크를 게시물 내용에 넣으세요.
3. **제휴 링크**: 게시물 하단에 "추천 교재 구매하기" 링크를 쿠팡 파트너스 링크로 거세요.
