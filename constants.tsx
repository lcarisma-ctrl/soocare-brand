import { Brain, Award, ShieldCheck, HeartPulse, Stethoscope, Activity } from 'lucide-react';
import { Program, StaffMember, ProcessStep } from './types';

/**
 * 사이트에 쓰는 이미지는 모두 프로젝트 안에 포함된 AI 생성 브랜드 이미지입니다.
 * (외부 임시 호스트·스톡 링크 없음) public/images/ 아래 webp + jpg 두 벌.
 */
/** GitHub Pages 프로젝트 경로(/soocare-brand/)에 맞춰 base를 붙입니다. */
const BASE = import.meta.env.BASE_URL;
const img = (file: string) => `${BASE}images/${file}`;

export const IMAGES = {
  hero: { webp: img('hero.webp'), jpg: img('hero.jpg'), webp800: img('hero-800.webp'), jpg800: img('hero-800.jpg') },
  therapy: { webp: img('therapy.webp'), jpg: img('therapy.jpg'), webp800: img('therapy-800.webp'), jpg800: img('therapy-800.jpg') },
  lounge: { webp: img('lounge.webp'), jpg: img('lounge.jpg'), webp800: img('lounge-800.webp'), jpg800: img('lounge-800.jpg') },
  gait: { webp: img('gait.webp'), jpg: img('gait.jpg'), webp800: img('gait-800.webp'), jpg800: img('gait-800.jpg') },
};

/** 예전 훅(useThemeImages)이 참조하는 대표 이미지 경로 — 이제 로컬 이미지를 씁니다. */
export const HERO_IMAGE = IMAGES.hero.jpg;

export const INSTITUTION_INFO = {
  name: '수케어재활센터',
  engName: 'SuCare Rehabilitation Center',
  tagline: '퇴원 후 멈춘 회복을, 다시 걷는 일상으로',
  patentNumber: '제10-2490501호',
  patentTitle: '장애인 재활 지원 시스템 및 그 운용 방법',
  patentAgency: '대한민국 특허청',
  tel: '031-919-8577',
  telHref: 'tel:031-919-8577',
  smsHref: 'sms:0319198577',
  address: '경기도 고양시 일산동구 중앙로 1080, 남정골드프라자 5층 504호',
  addressShort: '일산동구 백석동 · 백석역 5번 출구 도보 7분',
  hoursWeekday: '평일 09:00 – 19:00',
  hoursSaturday: '토요일 09:00 – 14:00',
  hoursClosed: '일요일·공휴일 휴진',
  lunchTime: '점심 12:30 – 13:30 (토요일 제외)',
  parking: '건물 지하주차 2시간 무료',
  representative: '임현수',
  businessNo: '128-91-85770',
  licenseNo: '제2014-고양일산-0382호',
  naverBooking: 'https://booking.naver.com/booking/6/bizes/1788593',
  naverPlace: 'https://map.naver.com/p/entry/place/1620944289',
};

/** 첫 화면 아래에 놓는 사실 지표 — 모두 확인 가능한 값만 씁니다. */
export const FACTS = [
  { value: '1:1 60분', label: '한 시간 내내 전담' },
  { value: '국가 특허', label: '제10-2490501호' },
  { value: '치료사 6명', label: '분야별 협진' },
  { value: '매주 측정', label: '균형·보행 수치 리포트' },
];

export const HERO_PROOF = ['1:1 60분 전담', '치료사 6명', '백석역 도보 7분', '주차 2시간 무료'];

export const PILLARS = [
  {
    title: '한 시간 내내, 한 사람만',
    body: '한 명의 치료사가 한 명의 환자만 봅니다. 시간이 모자라 다음 환자에게 넘어가지 않습니다.',
  },
  {
    title: '국가 특허 재활 알고리즘',
    body: '특허 제10-2490501호 「장애인 재활 지원 시스템」을 근거로 목표와 단계를 정합니다.',
  },
  {
    title: '매주 수치로 확인',
    body: '균형(BBS)·관절 가동범위(ROM)·보행을 주기적으로 측정해 회복을 숫자로 함께 봅니다.',
  },
];

export const PROGRAMS: Program[] = [
  {
    id: 'stroke',
    title: '뇌신경 재활',
    target: '뇌졸중·뇌경색·뇌출혈 후 편마비, 뇌병변',
    goal: '혼자 서고 걷는 일상으로',
    description: '앉기, 서기, 옮겨 앉기, 걷기까지 동작을 쪼개어 다시 익힙니다. 마비된 쪽 팔·다리를 보조하고 남은 힘을 함께 씁니다.',
    icon: Brain,
  },
  {
    id: 'post-op',
    title: '수술 후 재활',
    target: '무릎·고관절 인공관절, 인대 재건, 척추 수술 후',
    goal: '관절 각도와 근력을 단계적으로',
    description: '수술한 부위를 다치지 않으면서 굳지 않게. 수술 경과에 맞춘 단계별 운동으로 가동범위와 주변 근력을 되찾습니다.',
    icon: Stethoscope,
  },
  {
    id: 'spine',
    title: '척추·통증 관리',
    target: '경추·요추 디스크, 척추관 협착, 만성 근골격 통증',
    goal: '원인이 되는 움직임부터',
    description: '아픈 곳만 풀면 다시 아픕니다. 자세와 움직임 습관에서 통증이 반복되는 이유를 찾아 하나씩 바꿉니다.',
    icon: HeartPulse,
  },
  {
    id: 'senior',
    title: '시니어 균형·낙상예방',
    target: '고령 어르신, 근감소, 보행 불안정',
    goal: '혼자 안전하게 외출하기',
    description: '균형감각과 반응 속도를 함께 길러 넘어질 위험을 줄입니다. 지팡이 없이 집 안과 동네를 다니는 것이 목표입니다.',
    icon: Award,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: '초진 평가',
    description: '지금 할 수 있는 동작과 힘, 관절 각도, 균형을 먼저 측정합니다.',
  },
  {
    step: 2,
    title: '목표와 로드맵',
    description: '환자분과 보호자가 원하는 일상을 기준으로 이번 달 목표를 정합니다.',
  },
  {
    step: 3,
    title: '1:1 집중 재활',
    description: '담당 치료사와 60분씩, 정해진 목표를 향해 직접 훈련합니다.',
  },
  {
    step: 4,
    title: '경과 리포트',
    description: '매주 측정값으로 달라진 점을 확인하고 다음 주 계획을 조정합니다.',
  },
];

export const STAFF: StaffMember[] = [
  {
    id: 'lim',
    index: '01',
    name: '임현수',
    role: '대표 치료사',
    roleNote: '수케어재활센터 대표',
    tagline: '재활은 시간이 아니라, 설계입니다.',
    careerSummary: [
      '보바스기념병원 · 분당서울대병원',
      '지식경제부 연구팀 · 대학 및 병원 외래강사',
      'KBS·YTN 방송 다수 출연 · 수케어재활센터 대표',
    ],
    specialties: ['뇌신경 재활', '일상생활 동작(ADL)', '보행·균형'],
    careers: [
      { org: '보바스기념병원' },
      { org: '분당서울대병원' },
      { org: '지식경제부 연구팀' },
      { org: '대학 및 병원 외래강사' },
      { org: 'KBS·YTN 방송 다수 출연' },
      { org: '수케어재활센터 대표' },
    ],
    credentials: [
      '경직(강직) 전문가 지도자과정',
      '보바스 베이직 코스',
      'PNF 147h 레벨4',
      '한국보이타 기본강좌',
      '대한척수학회 리뷰코스',
      '중국 상해 카데바 해부 교육',
    ],
    photo: 'lim.jpg',
  },
  {
    id: 'kang',
    index: '02',
    name: '강성원',
    role: '치료사',
    years: '임상 17년',
    tagline: '어렵게 뗀 한걸음도 소중히 하겠습니다.',
    careerSummary: [
      '수케어재활센터 2018~현재',
      '미소아침병원 2013~2018',
      '유라의료재단 온누리병원 2010~2013',
    ],
    specialties: ['뇌졸중·신경계 재활', '척수손상 재활', '보행·균형'],
    careers: [
      { org: '수케어재활센터', period: '2018~현재' },
      { org: '미소아침병원', period: '2013~2018' },
      { org: '유라의료재단 온누리병원', period: '2010~2013' },
    ],
    credentials: [
      '보건복지부 면허',
      '요양보호사 면허',
      '보바스 소개강좌',
      'PNF Basic 코스',
      '생활스포츠지도사 2급',
      '신경인지재활 소개강좌',
    ],
    intro:
      '뇌출혈 이후 급성기부터 10년 이상 되신 분까지 직접 평가하고 맞춤 재활 운동을 도와드리겠습니다. 손가락 하나도, 힘들게 뗀 한걸음도 소중히 하겠습니다.',
    photo: 'kang.jpg',
  },
  {
    id: 'kim',
    index: '03',
    name: '김종일',
    role: '치료사',
    years: '임상 12년',
    tagline: '어제보다 나은 하루를 선물해드리겠습니다.',
    careerSummary: ['일산현대요양병원 2014~2023 · 입원환자 재활'],
    specialties: ['뇌졸중·신경계 재활', '연하·인지 재활', '노인·치매 예방'],
    careers: [{ org: '일산현대요양병원', period: '2014~2023', role: '입원환자 재활' }],
    credentials: [
      '호원대학교 작업치료학과 학사',
      '보건복지부 면허',
      '신경인지재활(기본과정)',
      'Dysphagia basic & advanced',
      'OMFT',
      '국제치매케어 전문사교육',
      'Low tone & subluxation',
      'Bobath 소개강좌 & 집담회',
    ],
    intro:
      '재활운동 경험이 있으시다면 더 아시겠지만 아프기도 하고 너무 힘들고 어려운 운동이라 생각하시는 부분들이 많이 느껴지는 운동입니다. 하지만 눈앞에 작은 부분부터 하나씩 목표를 가지고 진행하다 보면 그리 어렵지 않고 점점 더 나아지는 하루하루를 경험하게 되실 겁니다. 원하시는 목표에 맞춰 알기 쉽게 설명해드리고 항상 즐겁게 운동할 수 있게 도와드리겠습니다.',
    message:
      '실생활 하시면서 제일 불편하신 부분이나 운동이 어려운 부분들, 옆에서 지켜보셨을 때 나아졌으면 하는 부분들을 편하게 말씀해주세요. 운동하시는 건 혼자가 아니에요.',
    photo: 'kim.jpg',
  },
  {
    id: 'yuk',
    index: '04',
    name: '육인재',
    role: '치료사',
    years: '임상 10년',
    tagline: '재활이 실제 생활 속 자립으로 이어지도록 곁에서 함께하겠습니다.',
    careerSummary: [
      '성북참요양병원 · 뉴고려종합병원',
      '박재현재활센터 · 수케어재활센터',
    ],
    specialties: ['연하·인지 재활', '일상동작 훈련', '보행·균형'],
    careers: [
      { org: '성북참요양병원' },
      { org: '뉴고려종합병원' },
      { org: '박재현재활센터' },
      { org: '수케어재활센터' },
    ],
    credentials: [
      '대한연하재활학회 기본·심화과정',
      '기능적 전기자극치료',
      'Dynamic Stability Training(DST)',
      'Emotion / Cognitive Development',
    ],
    intro:
      '치료실 안에서 잘 되던 동작도 막상 집이나 익숙한 생활 공간에 돌아가면 어렵게 느껴질 때가 많습니다. 저는 환자분이 처한 실제 생활 환경과 보호자분의 돌봄 상황을 함께 고려하여, 실생활에 바로 적용할 수 있는 기능 훈련을 가장 중요하게 생각합니다. 환자분이 스스로 해낼 수 있다는 자신감을 되찾고 실용적인 재활을 지향합니다.',
    photo: 'yuk.jpg',
  },
  {
    id: 'hwang',
    index: '05',
    name: '황규정',
    role: '치료사',
    years: '임상 7년',
    tagline: '고통을 이겨내는 치료사',
    careerSummary: [
      '서울숭인병원 교육팀장',
      '연세마두병원 교육팀장',
    ],
    specialties: ['통증·디스크', '척수손상 재활', '뇌졸중·신경계 재활'],
    careers: [
      { org: '서울숭인병원', role: '교육팀장' },
      { org: '연세마두병원', role: '교육팀장' },
    ],
    credentials: [
      '연세대학교 보건과학대학 작업치료학과',
      '보건복지부 면허',
      '중추신경재활(Bobath, KPIMT)',
      '척수손상재활(C&T level)',
      '연하곤란재활 기본·심화',
      '림프도수재활(KALMT)',
      '근막이완재활',
    ],
    intro:
      '통증의 원인을 빠르게 파악하는 지식과 기술을 가지고 있습니다. 효율적인 재활 훈련과 운동을 지향합니다. 기록하는 습관을 통해 달라진 건강 상태를 파악하고 상황에 맞는 운동 방법을 고안합니다.',
    message:
      '"모든 일의 성패는 그 일을 하는 사람의 사고와 자세에 달려 있다." 존경하는 故 정주영 회장님의 말씀처럼, 평생 배우고 발전하는 치료사가 되겠습니다.',
    photo: 'hwang.jpg',
  },
  {
    id: 'han',
    index: '06',
    name: '한승현',
    role: '치료사',
    years: '임상 10년',
    tagline: '같이 하면 더 쉽고, 더 빠르게 회복에 가까워집니다.',
    careerSummary: ['보바스기념병원 2017~2025 · 신경계 재활'],
    specialties: ['뇌졸중·신경계 재활', '근골격·수술 후 재활', '보행·균형'],
    careers: [{ org: '보바스기념병원', period: '2017~2025', role: '신경계 재활' }],
    credentials: [
      '한서대학교 작업치료학과 학사',
      '보건복지부 면허',
      'IBITA 공인 Bobath 전문교육과정 수료',
      '2급 생활스포츠지도자',
    ],
    intro:
      '친절하고 다정하게, 쉽고 정확하게 알려드립니다. 운동은 대상자에 맞춰서 진행해야 합니다. 가장 필요한 것을 제공해드리겠습니다.',
    photo: 'han.jpg',
  },
];

export const STORIES = [
  {
    id: 1,
    tag: '뇌신경 재활',
    title: '뇌경색 후 좌측 편마비, 6개월 뒤 혼자 걷기까지',
    patient: '박OO 님 · 60대 · 발병 4개월 차 내원',
    metrics: [
      { label: '균형(BBS)', before: '14점', after: '49점' },
      { label: '보행', before: '휠체어', after: '독립 보행' },
    ],
    quote: '퇴원하고 나서는 눈앞이 캄캄했습니다. 매주 달라지는 숫자를 보면서 다시 걸을 수 있다는 걸 알았습니다.',
  },
  {
    id: 2,
    tag: '수술 후 재활',
    title: '양측 무릎 인공관절 후 굴곡 제한, 3개월 만에 계단까지',
    patient: '이OO 님 · 70대 · 수술 후 2주 차 내원',
    metrics: [
      { label: '무릎 굴곡', before: '75°', after: '135°' },
      { label: '통증(VAS)', before: '8점', after: '1점 미만' },
    ],
    quote: '억지로 꺾지 않고 조금씩 풀어 주셔서, 무섭지 않게 재활을 이어갈 수 있었습니다.',
  },
];

export const ACTIVITY_ICON = Activity;
export const SHIELD_ICON = ShieldCheck;
