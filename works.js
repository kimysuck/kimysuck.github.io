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
    id: 'einstein-field-equations',
    title: '시공간 속으로 — 아인슈타인 장 방정식',
    summary: '장 방정식의 기호 하나하나를 3D 우주 장면으로 따라가며 배우는 인터랙티브 학습 사이트. 블랙홀 광선 추적, 영어 음성 해설과 한국어 자막, 휴대폰·태블릿·PC 지원.',
    date: '2026-12',
    tags: ['웹', '3D · WebGL', '물리 교육'],
    thumb: 'assets/einstein-field-equations.jpg',
    link: 'https://claude.ai/artifact/LfSaDiLqqCKZjri3gJticW',
  },
];
