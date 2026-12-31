
import React from 'react';

export interface Program {
  id: string;
  title: string;
  target: string;
  goal: string;
  description: string;
  icon: React.ElementType;
}

export interface StaffCareer {
  org: string;
  period?: string;
  role?: string;
}

/**
 * 브랜드 사이트 '치료사 소개' 공개 데이터.
 * 선생님 제출 프로필에서 공개용 필드만 추린 정적 데이터다.
 * 전화번호·동의값·내부 id·원본 파일명은 넣지 않는다.
 * 직종 호칭은 전원 `치료사`로 통일한다(대표만 `대표 치료사`).
 */
export interface StaffMember {
  id: string;
  index: string;
  name: string;
  role: string;
  roleNote?: string;
  years?: string;
  tagline: string;
  /** 카드 본문에 항상 노출하는 대표 경력 요약 2~3줄 */
  careerSummary: string[];
  specialties: string[];
  careers: StaffCareer[];
  credentials: string[];
  intro?: string;
  message?: string;
  /** public/images/therapists/{id}.jpg (800×1000). 사진이 없으면 null → 이니셜 모노그램 */
  photo: string | null;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface SpaceInfo {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}
