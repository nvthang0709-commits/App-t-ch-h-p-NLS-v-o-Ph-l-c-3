
export enum GradeLevel {
  L1_3 = 'Lớp 1, 2, 3',
  L4_5 = 'Lớp 4, 5',
  L6_7 = 'Lớp 6, 7',
  L8_9 = 'Lớp 8, 9',
  L10_12 = 'Lớp 10, 11, 12'
}

export interface CompetencyIndicator {
  level: GradeLevel;
  description: string;
}

export interface SubCompetency {
  id: string;
  name: string;
  definition: string;
  indicators: CompetencyIndicator[];
}

export interface CompetencyDomain {
  id: string;
  name: string;
  subCompetencies: SubCompetency[];
}

export interface LessonPlanInput {
  title: string;
  subject: string;
  grade: GradeLevel;
  topic: string;
  currentObjectives: string;
}
