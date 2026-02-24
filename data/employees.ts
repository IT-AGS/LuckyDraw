import employeesData from './employees.json';

export interface Employee {
  id: string;
  code: string;
  name: string;
  department: string;
}

export const employees: Employee[] = employeesData as Employee[];

export type PrizeType = 'GRAND' | 'SPECIAL' | 'FIRST' | 'SECOND' | 'THIRD';

export interface PrizeConfig {
  id: PrizeType;
  name: string;
  maxSpins: number;
}

export const PRIZES: PrizeConfig[] = [
  { id: 'GRAND', name: 'GIẢI ĐẶC BIỆT', maxSpins: 1 },
  { id: 'SPECIAL', name: 'GIẢI NHẤT', maxSpins: 1 },
  { id: 'FIRST', name: 'GIẢI NHÌ', maxSpins: 2 },
  { id: 'SECOND', name: 'GIẢI BA', maxSpins: 3 },
  { id: 'THIRD', name: 'GIẢI KHUYẾN KHÍCH', maxSpins: 10 },
];
