import { ICorruptionCase, ICorruptionCaseDTO } from './ICorruptionCase';

export interface IDefendant {
  id: string;
  first_name: string;
  last_name: string | null;
  nationality: string;
  province: string;
  corruption_cases?: ICorruptionCase[];
  gender: string;
  company: string;
  position: string;
  birth_date: string;
  created_at: Date;
  updated_at: Date;
}

export interface IDefendantDTO {
  id?: string;
  first_name: string;
  last_name: string;
  corruption_cases?: ICorruptionCaseDTO[];
  nationality: string;
  defendant_type: string;
  position: string;
  gender: string;
  birth_date: string;
  company: string;
  province: string;
}
