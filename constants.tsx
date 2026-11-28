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
  patentTitle: '장애인 재활지원 시스템 및 그 동작 방법',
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
  { value: '치료사 7명', label: '분야별 협진' },
  { value: '매주 측정', label: '균형·보행 수치 리포트' },
];

export const HERO_PROOF = ['1:1 60분 전담', '치료사 7명', '백석역 도보 7분', '주차 2시간 무료'];

export const PILLARS = [
  {
    title: '한 시간 내내, 한 사람만',
    body: '한 명의 치료사가 한 명의 환자만 봅니다. 시간이 모자라 다음 환자에게 넘어가지 않습니다.',
  },
  {
    title: '국가 특허 재활 알고리즘',
    body: '특허 제10-2490501호 「장애인 재활지원 시스템」을 근거로 목표와 단계를 정합니다.',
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
    name: '임현수',
    title: '센터장 · 작업치료사',
    specialty: '뇌신경 재활, 일상생활 동작(ADL) 훈련',
    description: '작업치료사 출신으로 센터의 치료 방향과 프로그램을 직접 설계합니다.',
    imageUrl: '',
  },
  {
    id: 'kang',
    name: '강성원',
    title: '수석 팀장',
    specialty: '관절·척추 수술 후 재활, 움직임 교정',
    description: '수술 후 굳은 조직을 단계적으로 풀어 원래 움직임을 되찾는 훈련을 맡습니다.',
    imageUrl: '',
  },
  {
    id: 'kim',
    name: '김종일',
    title: '책임 치료사',
    specialty: '보행 분석, 신경병증 통증 관리',
    description: '걷는 동작을 촬영과 측정으로 나눠 보고, 보행 훈련 계획을 세웁니다.',
    imageUrl: '',
  },
  {
    id: 'yuk',
    name: '육인재',
    title: '선임 치료사',
    specialty: '편마비 상지 기능, 일상동작 훈련',
    description: '식사하기, 옷 입기처럼 생활에서 바로 쓰는 동작부터 함께 연습합니다.',
    imageUrl: '',
  },
  {
    id: 'hwang',
    name: '황규정',
    title: '책임 치료사',
    specialty: '근골격 통증, 관절 협응 훈련',
    description: '통증이 반복되는 자세와 보상 움직임을 찾아 교정합니다.',
    imageUrl: '',
  },
  {
    id: 'han',
    name: '한승현',
    title: '전문 치료사',
    specialty: '동적 균형, 시니어 낙상예방',
    description: '어르신의 균형과 반응 속도를 길러 안전한 외출을 돕습니다.',
    imageUrl: '',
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
