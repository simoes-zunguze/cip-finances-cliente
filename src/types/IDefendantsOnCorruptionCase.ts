export interface IDefendantOnCorruptionCase {
  corruption_case_id: string;
  defendante_id: string;
  created_at: Date;
  updated_at: Date;
}

export interface IDefendantOnCorruptionCaseDTO {
  corruption_case_id: string;
  defendant_id: string;
}
