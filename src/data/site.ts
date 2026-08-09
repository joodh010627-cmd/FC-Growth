/**
 * Every piece of copy the centre would realistically want to edit lives here,
 * so the operator can update the site without touching component code.
 */

export const SITE = {
  name: 'FC GROWTH',
  nameKo: 'FC 그로스 축구교실',
  tagline: '축구로 배우는 성장',
  phone: '010-0000-0000',
  phoneHref: 'tel:01000000000',
  kakao: 'https://pf.kakao.com/',
  instagram: 'https://instagram.com/',
  naverPlace: 'https://map.naver.com/',
  address: '경기도 성남시 분당구 성남대로 000 FC GROWTH 풋볼센터',
  addressShort: '분당 서현 · 실내 전용 풋볼 파크',
  hours: '평일 14:00 – 21:00 / 주말 09:00 – 18:00',
} as const;

/** Full menu — mobile drawer and footer. */
export const NAV = [
  { label: '센터 소개', href: '#about' },
  { label: '프로그램', href: '#programs' },
  { label: '코치진', href: '#coaches' },
  { label: '수업 스케줄', href: '#schedule' },
  { label: '센터 소식', href: '#news' },
  { label: '시설 안내', href: '#facility' },
  { label: '예약·문의', href: '#contact' },
] as const;

/**
 * Always-visible jump buttons in the header, so a visitor never has to scroll
 * the whole page to reach the four things they actually came for.
 * 센터 소개 is omitted on purpose — the hero already covers it.
 */
export const QUICK_NAV = [
  { label: '프로그램', href: '#programs', id: 'programs' },
  { label: '스케줄', href: '#schedule', id: 'schedule' },
  { label: '센터 소식', href: '#news', id: 'news' },
  { label: '예약·문의', href: '#contact', id: 'contact' },
] as const;

export const STATS = [
  { value: 12, suffix: '년', label: '유소년 지도 경력' },
  { value: 480, suffix: '명', label: '누적 수강생' },
  { value: 96, suffix: '%', label: '재등록률' },
  { value: 6, suffix: ':1', label: '코치 대 원생 비율' },
] as const;

export const PRINCIPLES = [
  {
    no: '01',
    title: '이기는 것보다, 즐거운 것이 먼저',
    body: '승패로 아이를 평가하지 않습니다. 오늘 수업이 즐거웠다면 아이는 내일도 스스로 공을 찾습니다. 재미가 실력으로 이어지는 순서를 지킵니다.',
  },
  {
    no: '02',
    title: '규칙을 지키는 것도 실력입니다',
    body: '심판이 보지 않아도 반칙하지 않고, 넘어진 상대에게 먼저 손을 내미는 법. 페어플레이를 기술만큼 중요하게 가르칩니다.',
  },
  {
    no: '03',
    title: '혼자 잘하는 아이보다, 함께 잘하는 팀',
    body: '패스 한 번, 응원 한마디가 경기를 바꿉니다. 서로를 돕는 경험을 반복하며 협동심을 머리가 아닌 몸으로 익힙니다.',
  },
] as const;

export type Program = {
  id: string;
  code: string;
  name: string;
  target: string;
  summary: string;
  focus: string[];
  duration: string;
  size: string;
};

export const PROGRAMS: Program[] = [
  {
    id: 'youth',
    code: 'P.01',
    name: '유소년 클래스',
    target: '초등 1–3학년',
    summary: '공과 친해지는 단계. 놀이처럼 진행되는 수업 속에서 기본기와 운동 감각을 함께 키웁니다.',
    focus: ['볼 컨트롤 기초', '균형 · 민첩성', '규칙과 매너', '팀 놀이'],
    duration: '주 2회 · 회당 60분',
    size: '정원 12명',
  },
  {
    id: 'growth',
    code: 'P.02',
    name: '성장반 클래스',
    target: '초등 4–6학년',
    summary: '기술을 경기 상황에 적용하는 단계. 포지션별 역할과 팀을 위한 판단을 함께 배웁니다.',
    focus: ['1:1 돌파', '패스 & 전환', '포지션 이해', '소그룹 전술'],
    duration: '주 2–3회 · 회당 80분',
    size: '정원 14명',
  },
  {
    id: 'elite',
    code: 'P.03',
    name: '엘리트 클래스',
    target: '선수 지망 · 중등',
    summary: '전문 선수 진학을 목표로 하는 심화 과정. 포지션별 전술 이해와 경기 영상 분석을 함께 진행합니다.',
    focus: ['피지컬 트레이닝', '전술 이해도', '경기 영상 분석', '진학 상담'],
    duration: '주 3회 · 회당 100분',
    size: '정원 10명',
  },
  {
    id: 'goalkeeper',
    code: 'P.04',
    name: '골키퍼 스페셜',
    target: '초등 3학년 이상',
    summary: '전담 GK 코치가 진행하는 포지션 특화 클래스. 상시 및 단기 집중반으로 운영합니다.',
    focus: ['세이빙 기술', '낙법 · 부상 예방', '빌드업 킥', '커맨딩'],
    duration: '주 1회 · 회당 70분',
    size: '정원 6명',
  },
];

export type ScheduleRow = {
  time: string;
  program: string;
  target: string;
  place: string;
};

export const SCHEDULE: Record<string, ScheduleRow[]> = {
  월: [
    { time: '16:00 – 17:00', program: '유소년 클래스', target: '초 1–3', place: 'A 구장' },
    { time: '17:20 – 18:40', program: '성장반 클래스', target: '초 4–6', place: 'A 구장' },
    { time: '19:00 – 20:40', program: '엘리트 클래스', target: '중등', place: 'B 구장' },
  ],
  화: [
    { time: '16:00 – 17:10', program: '골키퍼 스페셜', target: '초 3 이상', place: 'B 구장' },
    { time: '17:20 – 18:40', program: '성장반 클래스', target: '초 4–6', place: 'A 구장' },
  ],
  수: [
    { time: '16:00 – 17:00', program: '유소년 클래스', target: '초 1–3', place: 'A 구장' },
    { time: '17:20 – 18:40', program: '성장반 클래스', target: '초 4–6', place: 'A 구장' },
    { time: '19:00 – 20:40', program: '엘리트 클래스', target: '중등', place: 'B 구장' },
  ],
  목: [
    { time: '16:00 – 17:00', program: '유소년 클래스', target: '초 1–3', place: 'B 구장' },
    { time: '17:20 – 18:40', program: '성장반 클래스', target: '초 4–6', place: 'A 구장' },
  ],
  금: [
    { time: '17:20 – 18:40', program: '성장반 클래스', target: '초 4–6', place: 'A 구장' },
    { time: '19:00 – 20:40', program: '엘리트 클래스', target: '중등', place: 'B 구장' },
  ],
  토: [
    { time: '09:00 – 10:00', program: '유소년 클래스', target: '초 1–3', place: 'A 구장' },
    { time: '10:20 – 11:40', program: '성장반 클래스', target: '초 4–6', place: 'A 구장' },
    { time: '13:00 – 15:00', program: '주말 매치데이', target: '전 클래스', place: '풀 피치' },
  ],
  일: [{ time: '10:00 – 12:00', program: '가족 축구 클리닉', target: '전 연령', place: '풀 피치' }],
};

export const DAYS = Object.keys(SCHEDULE);

export const COACHES = [
  {
    name: '김성진',
    role: '헤드코치 · 센터장',
    initials: 'KSJ',
    career: ['前 K리그2 산하 유스 코치', 'AFC B급 지도자 라이선스', '유소년 지도 경력 12년'],
  },
  {
    name: '박도현',
    role: '성장반 총괄 코치',
    initials: 'PDH',
    career: ['대학축구 선수 출신', 'KFA C급 지도자 라이선스', '유소년 지도 경력 7년'],
  },
  {
    name: '이재우',
    role: '골키퍼 전담 코치',
    initials: 'LJW',
    career: ['前 실업팀 GK', 'GK 전문 지도자 과정 수료', '포지션 특화 지도 5년'],
  },
  {
    name: '정하늘',
    role: '피지컬 · 재활 코치',
    initials: 'JHN',
    career: ['생활스포츠지도사 2급', '유소년 성장기 트레이닝 전공', '부상 예방 프로그램 설계'],
  },
] as const;

export type NewsCard = {
  id: string;
  date: string;
  tag: string;
  title: string;
  body: string;
  /** Card face gradient — the cards carry no photography. */
  tone: string;
};

/** Swipeable card news. The sponsor card is spliced in by the News section. */
export const NEWS: NewsCard[] = [
  {
    id: 'n-recruit',
    date: '2026.08.01',
    tag: '모집',
    title: '2026 가을학기\n신입 원생 모집',
    body: '9월 개강 클래스가 마감 임박입니다. 무료 체험 수업으로 먼저 경험해 보신 뒤 등록을 결정하실 수 있습니다.',
    tone: 'from-green-mid to-green-deep',
  },
  {
    id: 'n-league',
    date: '2026.07.18',
    tag: '리그',
    title: '여름 인터널 리그\n전원 완주',
    body: '4주간의 센터 내부 리그가 마무리됐습니다. 우승 팀과 함께 페어플레이 상도 나란히 시상했습니다.',
    tone: 'from-green to-green-dark',
  },
  {
    id: 'n-camp',
    date: '2026.07.02',
    tag: '캠프',
    title: '여름방학\n집중 캠프 마무리',
    body: '3박 4일 캠프에 38명이 참가해 매일 다른 친구들과 팀을 이루며 호흡을 맞췄습니다.',
    tone: 'from-green-dark to-ink',
  },
  {
    id: 'n-pitch',
    date: '2026.06.20',
    tag: '시설',
    title: 'B 구장 인조잔디\n전면 교체 완료',
    body: 'FIFA 퀄리티 인증 잔디로 교체하고 충격 흡수 패드를 보강해 부상 위험을 크게 줄였습니다.',
    tone: 'from-green-mid to-green',
  },
  {
    id: 'n-family',
    date: '2026.06.05',
    tag: '행사',
    title: '가족 축구 클리닉\n정기 운영 시작',
    body: '매월 첫째 주 일요일, 부모님과 아이가 한 팀이 되어 함께 뛰는 클리닉을 엽니다.',
    tone: 'from-ink to-green-deep',
  },
];

export const FACILITIES = [
  {
    no: '01',
    title: '실내 전용 풋볼 파크',
    body: '비와 미세먼지 걱정 없는 전천후 인조잔디 구장. FIFA 퀄리티 인증 잔디와 충격 흡수 패드를 적용했습니다.',
    meta: 'A · B 구장 2면',
  },
  {
    no: '02',
    title: '라커룸 · 샤워 시설',
    body: '수업 후 바로 씻고 갈아입을 수 있는 개별 라커와 온수 샤워실을 운영합니다.',
    meta: '개별 라커 60칸',
  },
  {
    no: '03',
    title: '학부모 라운지',
    body: '구장이 한눈에 보이는 2층 라운지. 수업을 지켜보며 편하게 기다리실 수 있습니다.',
    meta: '2층 · 좌석 24석',
  },
  {
    no: '04',
    title: '안전 · 응급 대응',
    body: '전 코치 응급처치 교육 이수, 자동심장충격기(AED)와 상해보험이 상시 준비되어 있습니다.',
    meta: 'AED · 상해보험 가입',
  },
  {
    no: '05',
    title: '주차 · 통학 동선',
    body: '건물 지하 주차장을 이용하실 수 있으며, 서현역 도보 7분 거리로 아이 혼자서도 오갈 수 있습니다.',
    meta: '지하 주차 40대',
  },
] as const;

export const FAQ = [
  {
    q: '축구를 처음 배우는 아이도 괜찮을까요?',
    a: '유소년 클래스 원생의 70% 이상이 축구를 처음 접하는 아이들입니다. 첫 4주는 공과 친해지는 놀이형 커리큘럼으로 진행되니 부담 없이 시작하셔도 좋습니다.',
  },
  {
    q: '체험 수업이 가능한가요?',
    a: '네, 1회 무료 체험 수업을 운영합니다. 예약·문의 폼을 남겨주시면 담당 코치가 하루 안에 연락드려 일정을 잡아드립니다.',
  },
  {
    q: '준비물이 따로 있나요?',
    a: '편한 운동복과 축구화(또는 운동화), 물통이면 충분합니다. 등록 시 센터 트레이닝복과 유니폼이 제공됩니다.',
  },
  {
    q: '우천이나 미세먼지 때는 어떻게 하나요?',
    a: '실내 전용 풋볼 파크로 날씨와 무관하게 정상 수업합니다. 미세먼지 농도가 높은 날에는 공조 시스템을 강화 운영합니다.',
  },
  {
    q: '경쟁이 심하지는 않을까요?',
    a: '순위를 매기기 위한 수업이 아닙니다. 실력이 다른 아이들이 한 팀에서 서로를 돕도록 팀을 구성하고, 잘한 플레이만큼 양보하고 배려한 순간도 함께 칭찬합니다.',
  },
] as const;
