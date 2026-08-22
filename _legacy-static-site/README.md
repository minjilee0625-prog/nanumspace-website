# NANUMSPACE 웹사이트 리뉴얼 (초안)

## 1. 사이트 열어보기

이 폴더 안의 `index.html` 파일을 더블클릭하면 기본 브라우저(Chrome/Safari/Edge)로 바로 열립니다. 설치나 서버 실행이 필요 없습니다.

수정 후에는 브라우저에서 새로고침(Cmd+R / Ctrl+R)만 하면 바뀐 내용이 바로 보입니다.

## 2. 페이지 구성

| 파일 | 내용 |
|---|---|
| `index.html` | 홈 |
| `about.html` | 회사소개 (미션/비전/연혁/조직) |
| `services.html` | 사업/서비스 (Clinical GPT, METORY S24, RWE Analytics) |
| `research.html` | 연구/실적 |
| `careers.html` | 채용/문의 (하단에 문의 폼 포함) |

## 3. 자주 하는 수정

- **메뉴/푸터 문구 수정**: `js/header.js`, `js/footer.js` 파일 하나만 고치면 5개 페이지 전체에 반영됩니다.
- **색상 변경**: `css/tokens.css` 상단의 색상 값(`--accent`, `--text-primary` 등)만 바꾸면 사이트 전체 색이 한 번에 바뀝니다.
- **본문 텍스트 수정**: 각 `.html` 파일을 열어 원하는 문장을 찾아 바로 바꾸면 됩니다.
- **실제 이미지/로고 넣기**: 지금은 사진 자산이 없어서 추상적인 SVG 그래픽과 회색 로고 placeholder로 채워놨습니다. 실제 로고/사진이 준비되면 `assets/graphics/` 폴더에 넣고, 해당 자리의 SVG/`.logo-chip`을 `<img src="assets/graphics/파일명.png">`로 교체해 주세요.

## 4. 꼭 확인해야 할 placeholder 표시

아래 항목은 실제 회사 자료로 교체가 필요한 예시/추정 콘텐츠입니다. 각 페이지에 `*` 표시 문구로 안내되어 있습니다.

- `about.html` 연혁 타임라인의 연도별 항목 (공개 정보 기반 재구성)
- `research.html`, `about.html`의 파트너사 로고(현재 회색 텍스트 배지)
- `careers.html` 채용 포지션 목록, 주소, 사업자등록번호(`js/footer.js` 안)

## 5. 나중에 실제 서비스로 배포하려면

이 폴더 전체를 Netlify, Vercel, GitHub Pages 같은 무료 정적 호스팅에 그대로 업로드하면 됩니다. 별도 빌드 과정이 없는 순수 HTML/CSS/JS라 폴더 이전이 매우 간단합니다.

문의 폼은 현재 이메일 클라이언트를 여는 방식(`mailto:`)입니다. 실제로 폼 제출을 서버에서 받으려면 Netlify Forms 같은 무료 정적 폼 서비스 연동이 추가로 필요합니다.
