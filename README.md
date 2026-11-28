# 수케어재활센터 브랜드 사이트 (공개 정적 사이트)

일산 백석동 **수케어재활센터** 홍보 사이트의 GitHub Pages 배포본입니다.

- 라이브: https://lcarisma-ctrl.github.io/soocare-brand/
- 구성: React 18 + Vite 6 + Tailwind CSS 4 (단일 페이지, 섹션 앵커 이동)
- 이미지: `public/images/` — 센터 실사진을 레퍼런스로 만든 AI 브랜드 이미지 4장 × (1600/800) × (webp/jpg)

## 브랜치

| 브랜치 | 내용 |
|---|---|
| `main` | 소스 (이 브랜치를 고친 뒤 다시 빌드해 `gh-pages`로 올립니다) |
| `gh-pages` | 빌드 산출물(`dist/`)만. GitHub Pages가 이 브랜치를 서빙합니다 |

## 로컬 실행

```bash
npm install
npm run dev      # http://localhost:3000/soocare-brand/
npm run build    # dist/ 생성
npm run preview  # 빌드 결과 확인
```

`vite.config.ts`의 `base`가 저장소 이름(`/soocare-brand/`)과 같아야 합니다. 저장소 이름을 바꾸면 `base`와
`public/404.html`의 이동 경로도 함께 바꿔 주세요.

## 배포

```bash
npm run build
touch dist/.nojekyll
# dist/ 내용을 gh-pages 브랜치 루트로 커밋·푸시
```

## 상담 접수에 대해 (중요)

GitHub Pages는 정적 호스팅이라 서버가 없습니다. 그래서 상담 접수는 **전화(031-919-8577)·네이버 예약·문자**를
1차 경로로 두었습니다. 서버가 필요한 기능(상담 게시판, 관리자 화면, 접수 알림 메일)은 이 저장소에 포함하지
않았습니다 — 그 기능은 별도 서버 앱에서 운영합니다.

## 포함하지 않은 것

- 서버 코드(`server.ts`), 관리자·게시판 화면, 상담 데이터 백업, 내부 작업 메모
- 결제·도메인 설정 없음 (커스텀 도메인 미사용)
