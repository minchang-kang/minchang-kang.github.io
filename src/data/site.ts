// 사이트 전체에서 쓰는 개인 정보. 여기만 고치면 헤더와 메타 정보가 함께 바뀜.
export const site = {
  name: '강민창',
  // 논문 저자 목록에서 굵게 표시할 이름 (저자 표기와 정확히 같아야 함)
  authorName: '강민창',
  title: '강민창 | 포트폴리오',
  description: 'Embodied AI와 로봇 시스템 통합을 공부하는 학부 연구생 강민창의 포트폴리오',
  // 소개 문단. 문단마다 배열 항목 하나.
  intro: [
    '한국기술교육대학교에서 기계공학을 전공하고 있습니다. 지능형 로봇 매니퓰레이션 연구실에서 학부 연구생으로 활동하고 있습니다.',
    '실제 하드웨어 위에서 동작하는 AI 시스템을 만드는 데 관심이 있습니다. 강화학습, LLM 기반 Task Planner, 그리고 이를 로봇에 올리는 시스템 통합 전 과정을 다룹니다.',
  ],
  // 프로필 사진 경로 (public/ 기준, 예: '/media/profile.jpg'). 없으면 null
  photo: '/media/profile.jpg' as string | null,
  links: [
    { label: '이메일', url: 'mailto:cgs09045@koreatech.ac.kr' },
    { label: 'GitHub', url: 'https://github.com/minchang-kang' },
    // TODO(minchang-kang): public/cv.pdf를 추가한 뒤 주석을 해제한다.
    // { label: 'CV', url: '/cv.pdf' },
  ],
};
