# NANUMSPACE 웹사이트 (Next.js)

정적 HTML 버전을 Next.js(App Router)로 마이그레이션한 버전입니다. 기존 정적 버전은
`_legacy-static-site/` 폴더에 그대로 보관되어 있습니다(삭제하지 않았습니다).

## 1. 실행 방법

이제부터는 `index.html`을 더블클릭하는 대신, 터미널에서 개발 서버를 켜서 확인합니다.

```bash
npm install   # 처음 한 번만
npm run dev   # 개발 서버 시작
```

터미널에 `Local: http://localhost:3000`이 뜨면, 브라우저에서 그 주소로 들어가면 됩니다.
파일을 수정하고 저장하면 브라우저가 자동으로 새로고침됩니다(Hot Reload).

서버를 끄려면 터미널에서 `Ctrl + C`를 누르세요.

## 2. 폴더 구조

```
web site/
├── src/
│   ├── app/                 (페이지 — Next.js는 폴더 = URL 경로)
│   │   ├── layout.js        (공통 뼈대: 헤더/푸터/폰트/전역 CSS)
│   │   ├── page.js          (홈, "/")
│   │   ├── about/page.js    ("/about")
│   │   ├── services/page.js ("/services")
│   │   ├── research/page.js ("/research")
│   │   └── careers/page.js  ("/careers")
│   ├── components/          (헤더, 푸터, 버튼, 통계, 아코디언, 문의폼 등 재사용 조각)
│   └── styles/              (디자인 시스템 CSS — 색상/타이포/스페이싱 변수 포함)
├── public/                  (favicon 등 정적 파일)
├── _legacy-static-site/     (마이그레이션 전 원본 정적 HTML 버전, 참고용 보관)
└── package.json
```

## 3. 자주 하는 수정

- **색상 변경**: `src/styles/tokens.css` — 이 파일의 색상 변수만 바꾸면 전체 사이트에 반영됩니다.
- **메뉴/푸터 문구**: `src/components/SiteHeader.jsx`, `src/components/SiteFooter.jsx`
- **페이지 본문 텍스트**: 각 `src/app/**/page.js` 파일 안의 한글 문장을 찾아 수정하면 됩니다.
- **폰트**: Pretendard Variable을 CDN으로 불러와 전 페이지에 적용 중입니다(`src/app/layout.js`).

## 4. Spline 3D 씬 (`HeroVisual.jsx`)

홈페이지 히어로 배경은 Spline의 "Boxes Hover" 커뮤니티 씬을 `@splinetool/runtime`으로 직접
불러와서 렌더링합니다(래퍼 패키지 `@splinetool/react-spline`은 문제가 많아 걷어내고, 저수준
API를 직접 사용합니다). 씬 안에 원래 있던 데모용 텍스트/네비/버튼은 로드 후 이름으로 찾아
`hide()` 처리했고, 캔버스 크기는 `ResizeObserver` + `setSize()`로 히어로 영역에 정확히
맞춥니다. 다른 Spline 씬으로 바꾸려면 `src/components/HeroVisual.jsx`의 `SPLINE_SCENE`
주소와 `NAMES_TO_HIDE` 목록을 새 씬에 맞게 수정하세요.

## 5. Material Design 적용 방식

별도 컴포넌트 라이브러리(MUI 등)를 설치하지 않고, Material Design의 원칙만 커스텀 CSS에
반영했습니다.

- **Elevation(그림자 단계)**: `src/styles/material.css`의 `.elevation-1~4`
- **Ripple(클릭 파동 효과)**: 모든 버튼/아코디언에 적용된 `useRipple` 훅(`src/components/useRipple.js`)
- **State layer(호버 오버레이)**: 아이콘 버튼(`.icon-btn`)의 은은한 호버 배경
- **Standard easing**: Material의 기본 이징 곡선(`cubic-bezier(0.4,0,0.2,1)`)을 전체 트랜지션에 사용
- 기존 다크 톤(딥네이비 배경 + 시그널 블루 강조) 브랜드 컬러는 그대로 유지했습니다.

## 6. 배포

Next.js 앱은 Vercel에 가장 간단하게 배포할 수 있습니다(정적 호스팅이 아닌 Node 서버 배포).
`npm run build` → `npm run start`로 프로덕션 빌드를 로컬에서 확인할 수도 있습니다.
