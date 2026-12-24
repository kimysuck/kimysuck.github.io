# kimysuck.github.io

김영석의 작업 모음 — https://kimysuck.github.io

## 새 작업 추가하기
1. 대표 이미지(1200×630 권장)를 `assets/`에 넣습니다.
2. `works.js`의 `WORKS` 배열 **맨 위**에 항목 하나를 추가합니다 (형식은 파일 맨 위 주석 참고).
3. 커밋하고 푸시하면 1~2분 뒤 사이트에 반영됩니다.

- `featured: 숫자`를 적으면 위쪽 **대표작**에 그 순서로, 적지 않으면 **실험·공부 프로젝트**에 최신순으로 보입니다. 글로 정리한 노트는 `note: true`를 적으면 **공부 기록**에 따로 보입니다.
- 실험·공부 프로젝트의 분류 버튼은 `fields`(배운 분야)·`status`(완성도)·`tools`(만든 도구)에 적은 값으로 저절로 만들어집니다. 완성도의 뜻은 `main.js`의 `STATUS`에 있습니다.
- `why`·`did`·`studied`(공부한 점)·`learned`(알게 된 점)·`result`·`ai`를 적으면 카드에 **더보기**가 생깁니다.
- 상세 페이지는 `works/아이디.html`로 만들고(`works/reelcook.html` 참고) `detail`에 적으면 카드에 **자세히 보기**가 생깁니다.
- 시연 영상은 `assets/video/아이디.mp4`(첫 화면은 같은 이름의 `.jpg`)에 넣고 `video`에 적으면 카드에 **▶ 시연 영상** 버튼이 생깁니다.
- 사이트 안에서 바로 실행되는 앱은 빌드 결과를 `apps/아이디/`에 넣고 `link`에 `./apps/아이디/`로 적습니다(빌드할 때 기본 경로도 `/apps/아이디/`로). API 키가 든 빌드는 넣지 않습니다.
- 바이브 코딩 학습 기록은 `works/vibe-coding/`(날짜별 페이지와 코드 페이지), 이미지는 `assets/vibe-coding/`에 있습니다.
- 릴쿡 개발 기록은 `works/reelcook-log/`(날짜별 페이지), 이미지는 `assets/reelcook-log/`에 있습니다.
- 한 줄 소개와 **만들어 온 순서**는 `index.html`에서, 이메일 주소는 `main.js`의 `mail`에서 고칩니다.
