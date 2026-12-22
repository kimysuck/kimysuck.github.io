/*
  작품 목록 — 새 작품은 이 배열 맨 위에 한 덩어리를 추가하면 됩니다.
  {
    id: '주소에 쓸 영문 이름',
    title: '제목',
    summary: '카드에 보이는 소개 (두세 문장)',
    date: '2026-12',            // 연-월
    tags: ['분류', '기술'],       // 첫 번째는 분류(서비스 · 앱 / 교양 · 시각화 / 기록 · 디자인 …)
    thumb: 'assets/파일이름.jpg', // 1200×630 권장
    link: 'https://…',          // 작품 바로가기
    links: [{ label: '소스 코드', href: 'https://…' }], // (선택) 추가 링크
    video: 'assets/video/아이디.mp4', // (선택) 시연 영상 → 카드에 '▶ 시연 영상' (같은 이름의 .jpg를 첫 화면으로)
    detail: 'works/아이디.html',  // (선택) 상세 페이지 → 카드에 '자세히 보기'
    why: '왜 만들었나',            // (선택) 아래 네 칸은 카드의 '더보기'에 보임
    did: ['내가 한 일'],           // 기획·결정·검증처럼 '내 몫'
    result: ['결과'],             // 숫자는 측정 조건과 함께
    ai: 'AI를 어디에 썼는지',
  },
*/
window.WORKS = [
  {
    id: 'pitching-simulator',
    title: '3D 야구 투구 시뮬레이터',
    summary: '웹캠 앞에서 팔을 휘두르면 상체 동작을 읽어 3D 야구장에 공을 던지는 게임. 카메라가 없어도 버튼이나 스페이스바로 던질 수 있고, 구속과 스트라이크·볼을 바로 보여 준다. 자세 인식은 브라우저 안에서 처리한다.',
    date: '2026-09',
    tags: ['게임', '3D · WebGL'],
    thumb: 'assets/pitching-simulator.jpg',
    link: './apps/pitching-simulator/',
    links: [{ label: '소스 코드', href: 'https://github.com/kimysuck/3D-Baseball-Pitching-Simulator' }],
    ai: 'Google AI Studio로 제작. 자세 인식은 Google MediaPipe 모델 사용',
  },
  {
    id: 'baseball-captain',
    title: '우리동네 야구대장 — 사회인 야구팀 관리',
    summary: '선수 카드 등록, 수비 위치와 타순 짜기, 경기 기록과 통산 성적까지 한곳에서 관리하는 사회인 야구팀용 웹앱. 기록은 쓰는 사람의 브라우저에만 저장된다. 처음 보이는 선수와 기록은 예시다.',
    date: '2026-06',
    tags: ['서비스 · 앱', 'React'],
    thumb: 'assets/baseball-captain.jpg',
    link: './apps/baseball-captain/',
    links: [{ label: '소스 코드', href: 'https://github.com/kimysuck/-' }],
    ai: 'Google AI Studio로 제작. 선수 능력치는 AI 호출 없이 입력한 기록으로 계산',
  },
  {
    id: 'mbti-novel',
    title: '지우와의 MBTI 이야기 — 대화형 비주얼 노벨',
    summary: '친구 지우와 옥상 점심, 소나기, 길고양이 세 가지 이야기를 나누면 대화 속 표현으로 MBTI를 추측해 주는 브라우저 게임. 답변의 키워드를 점수로 바꿔 16가지 유형 중 하나를 보여 준다.',
    date: '2026-04',
    tags: ['게임', 'React'],
    thumb: 'assets/mbti-novel.jpg',
    link: './apps/mbti-novel/',
    ai: 'Replit의 AI 에이전트로 제작. 게임 속 대화와 결과는 AI 호출 없이 정해진 대본과 규칙으로 동작',
  },
  {
    id: 'wealth-navigator',
    title: '맞춤 재테크 가이드',
    summary: '나이·직업·자산·월 수입을 입력하면 수입 배분과 자산 성장 그래프, 재테크 조언을 보여 주는 웹앱. 공개판은 AI 대신 미리 정한 규칙으로 조언하는 데모이며, 투자 권유가 아니다.',
    date: '2026-04',
    tags: ['서비스 · 앱', 'React'],
    thumb: 'assets/wealth-navigator.jpg',
    link: './apps/wealth-navigator/',
    ai: 'Replit의 AI 에이전트로 제작. 원래 버전은 Google Gemini 연동, 공개판은 API 키 보호를 위해 규칙 기반으로 동작',
  },
  {
    id: 'asset-dashboard',
    title: 'VIBE INVEST — 자산 관리 대시보드',
    summary: '자산 비중, CMA 이자 추이, 적립 종목을 한 화면에 모은 다크 테마 투자 대시보드 시안. 화면의 금액·시세·진단은 모두 가상 데이터다.',
    date: '2026-04',
    tags: ['서비스 · 앱', 'React'],
    thumb: 'assets/asset-dashboard.jpg',
    link: './apps/asset-dashboard/',
    ai: 'Replit의 AI 에이전트로 제작',
  },
  {
    id: 'my-trip-sydney',
    title: '나 홀로 시드니 — 7박 8일 여행 기록',
    summary: '전역 기념으로 떠난 인생 첫 홀로 배낭여행. 8일 일정과 날짜별 동선 지도, 이동 시간, 직접 찍은 사진·영상과 하루하루의 이야기를 블로그처럼 정리했다.',
    date: '2026-10',
    tags: ['기록 · 디자인', '지도'],
    thumb: 'assets/my-trip-sydney.jpg?v=2',
    video: 'assets/video/my-trip-sydney.mp4',
    link: 'https://claude.ai/artifact/XrB7ocyiYdYPAKwwp2knUZ',
    why: '혼자 다녀온 첫 배낭여행을 사진첩이 아니라 다시 읽히는 이야기로 남기고 싶었다.',
    did: ['날짜별 이야기 글 전부 직접 작성, 사진·영상·일정 제공', '날짜별 장(章) 구성과 동선 지도 기획', '디자인 후보를 여러 개 요청해 비교하고 고치기를 반복', 'ChatGPT에 검토를 맡기고 그 피드백을 Claude 작업에 반영(AI 교차 검토)'],
    result: ['8일 일정 · 날짜별 동선 지도', '사진 속 다른 사람 얼굴 흐림 처리'],
    ai: '페이지 코드는 AI(Claude) 활용, 검토는 ChatGPT · 글·사진·영상은 직접',
  },
  {
    id: 'reelcook',
    title: '릴쿡 — 요리 릴스를 정밀 레시피로',
    summary: '인스타 요리 릴스를 공유하면 AI(Google Gemini)가 캡션·자막·음성·영상을 읽어 재료·분량·순서가 정리된 레시피로 바꿔 주는 안드로이드용 웹앱(PWA). 재료마다 분량의 근거를 보여 주고 캡션과 자동 대조해, AI가 지어낸 값을 가려낸다. 1인 기획·개발·운영, v1.15.1 베타.',
    date: '2026-11',
    tags: ['서비스 · 앱', 'AI'],
    thumb: 'assets/reelcook.jpg?v=3',
    video: 'assets/video/reelcook.mp4',
    link: 'https://reelcook.vercel.app',
    links: [{ label: '소스 코드', href: 'https://github.com/kimysuck/reelcook' }],
    detail: 'works/reelcook.html',
    why: '요리 릴스는 레시피가 캡션·자막·말·화면에 흩어져 있고 분량이 "적당히"처럼 애매해서, 따라 하려면 영상을 여러 번 멈춰 봐야 한다.',
    did: ['평가 회차마다 레시피를 직접 ✓/✗ 채점하고 틀린 이유 기록 → 원인을 앱 버그와 AI 실수로 나눠 고침', 'AI가 채점하고 AI가 검토한 결과를 마지막에 직접 다시 확인', '채점 기준 결정: 분량 오차 ±30% 또는 1숟갈까지 허용', '"같은 실수를 반복하지 않게" 요구 → 채점에서 배운 규칙을 다음 분석에 반영하는 기능', '기능 우선순위 확정(파일 분리 우선, 피드 공개 전 신고·차단 먼저)'],
    result: ['정확도 92%까지 향상 — 6회차, 재료·분량·순서·조리 방법 기준 44/48 (AI 교차 채점 결과를 직접 재확인)', '레시피 단위(4개 기준 모두 맞음)로는 29% → 75% (릴스 12개)', '자동 테스트 23개'],
    ai: '코드는 AI(Claude Code) 활용, 기획·우선순위·품질 판단은 직접',
  },
  {
    id: 'einstein-field-equations',
    title: '시공간 속으로 — 아인슈타인 장 방정식',
    summary: '장 방정식의 기호 하나하나를 3D 우주 장면으로 따라가 보는 교양 사이트. 블랙홀 광선 추적, 휴대폰·태블릿·PC 지원. 전공 용어를 원어 그대로 익히도록 영어 음성 해설에 한국어 자막을 붙였다.',
    date: '2026-12',
    tags: ['교양 · 시각화', '3D · WebGL'],
    thumb: 'assets/einstein-field-equations.jpg',
    video: 'assets/video/einstein-field-equations.mp4',
    link: 'https://claude.ai/artifact/LfSaDiLqqCKZjri3gJticW',
    why: '고등학교 때부터 가장 애정을 갖고 공부한 장 방정식 유도(일반 상대성 이론)를 시각화하며 다시 공부하고, 물리학의 아름다움과 재미를 다른 사람에게도 알리고 싶었다.',
    did: ['기획: 기호 하나 → 3D 장면 하나로 이어지는 흐름', '음성을 영어로 결정: 한국어 합성 음성이 어색하고, 전공 용어는 원어로 익히는 편이 번역 오류 없이 정확하다고 판단', '기호는 가장 널리 쓰이는 표준 표기로 선정', '접근성 기획: 섬광 줄이기·키보드 조작·세로/가로 화면', 'ChatGPT에 검토를 맡기고 그 피드백을 Claude 작업에 반영(AI 교차 검토)'],
    result: ['기호별 3D 장면 11개', '음성 해설 2종(남·여) + 한국어 자막', '사이트 안에 참고 자료 원문 제목 표기'],
    ai: '코드·해설 대본은 AI(Claude) 활용, 검토는 ChatGPT, 음성은 오픈소스 합성 모델(Supertonic-3)',
  },
];
