import type {
  AlertHistory,
  Caregiver,
  CreateCaregiverRequest,
  CreateDailyLogRequest,
  CreateElderRequest,
  CreateMedicationRequest,
  DailyLog,
  Elder,
  MedicationSchedule,
} from '../types/api';

const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim() ?? '';
const API_BASE_URL = configuredBaseUrl.replace(/\/$/, '');

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new Error('Could not reach the backend. Check that Spring Boot is running and the API URL is correct.');
  }

  const responseText = await response.text();
  if (!response.ok) {
    let message = `The backend returned ${response.status}.`;
    if (responseText) {
      try {
        const body = JSON.parse(responseText) as { message?: string; error?: string };
        message = body.message ?? body.error ?? message;
      } catch {
        message = responseText;
      }
    }
    throw new Error(message);
  }

  if (!responseText) return undefined as T;
  try {
    return JSON.parse(responseText) as T;
  } catch {
    return responseText as T;
  }
}

export function getElders(): Promise<Elder[]> {
  return request<Elder[]>('/api/elders');
}

export function createElder(input: CreateElderRequest): Promise<Elder> {
  return request<Elder>('/api/elders', { method: 'POST', body: JSON.stringify(input) });
}

export function getCaregivers(): Promise<Caregiver[]> {
  return request<Caregiver[]>('/api/caregivers');
}

export function createCaregiver(input: CreateCaregiverRequest): Promise<Caregiver> {
  return request<Caregiver>('/api/caregivers', { method: 'POST', body: JSON.stringify(input) });
}

export function linkCaregiver(elderId: number, caregiverId: number): Promise<Elder> {
  return request<Elder>(`/api/elders/${elderId}/caregivers/${caregiverId}`, { method: 'POST' });
}

export function getMedications(elderId: number): Promise<MedicationSchedule[]> {
  return request<MedicationSchedule[]>(`/api/elders/${elderId}/medications`);
}

export function createMedication(elderId: number, input: CreateMedicationRequest): Promise<MedicationSchedule> {
  return request<MedicationSchedule>(`/api/elders/${elderId}/medications`, {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function getDailyLogs(elderId: number, days = 30): Promise<DailyLog[]> {
  return request<DailyLog[]>(`/api/elders/${elderId}/logs?days=${days}`);
}

export function createDailyLog(elderId: number, input: CreateDailyLogRequest): Promise<DailyLog> {
  return request<DailyLog>(`/api/elders/${elderId}/logs`, {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function getAlerts(elderId: number): Promise<AlertHistory[]> {
  return request<AlertHistory[]>(`/api/elders/${elderId}/alerts`);
}

export function acknowledgeAlert(alertId: number): Promise<AlertHistory> {
  return request<AlertHistory>(`/api/alerts/${alertId}/acknowledge`, { method: 'PATCH' });
}
