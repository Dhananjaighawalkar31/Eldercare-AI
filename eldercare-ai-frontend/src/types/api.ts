export interface Elder {
  id: number;
  name: string;
  dateOfBirth: string | null;
  address: string | null;
  baselineWakeTime: string | null;
  baselineSleepTime: string | null;
}

export interface CreateElderRequest {
  name: string;
  dateOfBirth: string | null;
  address: string | null;
  baselineWakeTime: string | null;
  baselineSleepTime: string | null;
}

export interface Caregiver {
  id: number;
  name: string;
  relationToElder: string;
  phone: string | null;
  email: string;
  escalationPriority: number | null;
}

export interface CreateCaregiverRequest {
  name: string;
  relationToElder: string;
  phone: string | null;
  email: string;
  escalationPriority: number;
}

export interface MedicationSchedule {
  id: number;
  elderId: number;
  medicationName: string;
  scheduledTime: string;
  dosage: string;
}

export interface CreateMedicationRequest {
  medicationName: string;
  scheduledTime: string;
  dosage: string;
}

export interface DailyLog {
  id: number;
  logDate: string;
  wakeTime: string | null;
  sleepTime: string | null;
  activityCount: number;
  outgoingCallsCount: number;
}

export interface MedicationTakenEntry {
  medicationScheduleId: number;
  wasTaken: boolean;
}

export interface CreateDailyLogRequest {
  logDate: string;
  wakeTime: string | null;
  sleepTime: string | null;
  activityCount: number;
  outgoingCallsCount: number;
  medicationTaken: MedicationTakenEntry[];
}

export type AlertSeverity = 'NUDGE' | 'FAMILY_ALERT' | 'EMERGENCY' | string;

export interface AlertHistory {
  id: number;
  triggeredAt: string;
  severity: AlertSeverity;
  source: string;
  explanation: string | null;
  resolved: boolean;
  resolvedAt: string | null;
}
