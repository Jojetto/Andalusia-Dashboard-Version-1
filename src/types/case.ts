export interface Patient {
  name: string;
  age: number;
  businessUnit: string;
}

export interface Procedure {
  name: string;
  description: string;
}

export interface MedicalCode {
  code: string;
  description: string;
}

export interface HistoryEntry {
  timestamp: Date;
  actor: string;
  action: string;
  notes?: string;
}

export interface Case {
  id: string;
  patient: Patient;
  procedure: Procedure;
  reportFile?: File | null;
  reportFileName?: string;
  status: 'uploaded' | 'received_insurance' | 'coding' | 'insurance_review' | 'audit_review' | 'completed';
  codes?: MedicalCode[];
  insuranceNotes?: string;
  codingNotes?: string;
  auditNotes?: string;
  history: HistoryEntry[];
  createdAt: Date;
  completedAt?: Date;
}

export type TeamRole = 'surgeon' | 'insurance' | 'coding' | 'audit';
