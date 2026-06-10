import { ICorruptionCase } from './ICorruptionCase';

export interface ICourt {
  id: number;
  name: string;
  court_code: string;
  description: string;
  province: string;
  corruption_cases?: ICorruptionCase[];
}
