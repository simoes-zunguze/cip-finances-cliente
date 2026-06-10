import { ICategory } from './ICategory';
import { ICourt } from './ICourt';
import { IDefendant, IDefendantDTO } from './IDefendant';
import { IPhase } from './IPhase';

export interface ICorruptionCase {
  id: string;
  court_type: number;
  title: string;
  description: string;
  comments: string | null;
  court_id: number | null;
  court?: ICourt;
  process_number: string;
  phase_id: number;
  start_date?: Date | null;
  end_date?: Date | null;
  province: string;
  city: string;
  location: string | null;
  crime?: string;
  priority: number;
  defendants: IDefendant[];
  category: ICategory;
  defendant_type: string;
  address?: string;
  amount: number;
  phase?: IPhase;
  phase_of_preparatory_instruction: Date | null;
  phase_of_contradictory_instruction: Date | null;
  phase_of_utterance_office: Date | null;
  phase_of_judgment: Date | null;
  phase_of_resource: Date | null;
  phase_of_termination: Date | null;
  created_at: Date;
  updated_at: Date;
  male_quant: number;
  female_quant: number;
}

export interface ICorruptionCaseDTO {
  id?: string;
  court_type: number;
  title: string;
  description: string;
  comments?: string | null;
  process_number: string;
  province: string;
  city: string;
  phase_id: number;
  crime: string;
  phase?: IPhase;
  amount: number;
  priority: number;
  category?: ICategory;
  category_id: number;
  court_id: number | null;
  court?: ICourt;

  start_date?: string;
  end_date?: string;
  location?: string | null;
  defendantIDs: string[];
  defendant_type: string;
  defendants: IDefendantDTO[];
  address?: string;
  phase_of_preparatory_instruction?: Date | null;
  phase_of_contradictory_instruction?: Date | null;
  phase_of_utterance_office?: Date | null;
  phase_of_judgment?: Date | null;
  phase_of_resource?: Date | null;
  phase_of_termination?: Date | null;
  male_quant: number;
  female_quant: number;
}
