/*
  작품 목록 — 새 작품은 이 배열 맨 위에 한 덩어리를 추가하면 됩니다.
  {
    id: '주소에 쓸 영문 이름',
    title: '제목',
    summary: '한두 문장 소개',
    date: '2026-12',            // 연-월
    tags: ['웹', '3D'],
    thumb: 'assets/파일이름.jpg', // 1200×630 권장
    link: 'https://…',          // 작품 바로가기
    links: [{ label: '소스', href: 'https://…' }], // (선택) 추가 링크
  },
*/
window.WORKS = [
  {
    id: 'my-trip-sydney',
    title: '나 홀로 시드니 — 7박 8일 여행 기록',
    summary: '전역 기념으로 떠난 인생 첫 홀로 배낭여행. 8일 일정과 날짜별 동선 지도, 이동 시간, 직접 찍은 사진·영상과 하루하루의 이야기를 블로그처럼 정리했다.',
    date: '2026-10',
    tags: ['웹', '여행 기록'],
    thumb: 'assets/my-trip-sydney.jpg?v=2',
    link: 'https://claude.ai/artifact/XrB7ocyiYdYPAKwwp2knUZ',
  },
  {
    id: 'reelcook',
    title: '릴쿡 — 요리 릴스를 정밀 레시피로',
    summary: '인스타그램에서 요리 릴스를 공유하면 AI가 영상과 캡션을 읽어 재료를 g·ml 단위로, 단계별 타이머까지 정리해 주는 안드로이드용 앱(PWA). 구글 로그인, 내 레시피 저장, 자랑 피드.',
    date: '2026-11',
    tags: ['앱 · PWA', 'AI'],
    thumb: 'assets/reelcook.jpg?v=2',
    link: 'https://reelcook.vercel.app',
    links: [{ label: '소스 코드', href: 'https://github.com/kimysuck/reelcook' }],
  },
  {
    id: 'einstein-field-equations',
    title: '시공간 속으로 — 아인슈타인 장 방정식',
    summary: '장 방정식의 기호 하나하나를 3D 우주 장면으로 따라가며 배우는 인터랙티브 학습 사이트. 블랙홀 광선 추적, 영어 음성 해설과 한국어 자막, 휴대폰·태블릿·PC 지원.',
    date: '2026-12',
    tags: ['웹', '3D · WebGL', '물리 교육'],
    thumb: 'assets/einstein-field-equations.jpg',
    link: 'https://claude.ai/artifact/LfSaDiLqqCKZjri3gJticW',
  },
];
