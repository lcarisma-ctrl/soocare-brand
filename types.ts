
import React from 'react';

export interface Program {
  id: string;
  title: string;
  target: string;
  goal: string;
  description: string;
  icon: React.ElementType;
}

export interface StaffMember {
  id: string;
  name: string;
  title: string;
  specialty: string;
  description: string;
  imageUrl: string;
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
