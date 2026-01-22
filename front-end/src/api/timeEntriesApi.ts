import { apiRequest } from './config';
import type { TimeEntry } from '../types/domain';

export interface CreateTimeEntryRequest {
	taskId: string;
	startTime: string;
	endTime?: string;
	duration?: number;
	date: string;
}

export interface UpdateTimeEntryRequest {
	startTime?: string;
	endTime?: string;
	duration?: number;
	date?: string;
}

// TimeEntries API calls
export const timeEntriesApi = {
	getAll: async (): Promise<TimeEntry[]> => {
		return apiRequest<TimeEntry[]>('/TimeEntries');
	},

	getById: async (id: string): Promise<TimeEntry> => {
		return apiRequest<TimeEntry>(`/TimeEntries/${id}`);
	},

	create: async (timeEntry: CreateTimeEntryRequest): Promise<TimeEntry> => {
		return apiRequest<TimeEntry>('/TimeEntries', {
			method: 'POST',
			body: JSON.stringify(timeEntry),
		});
	},

	update: async (id: string, updates: UpdateTimeEntryRequest): Promise<void> => {
		return apiRequest<void>(`/TimeEntries/${id}`, {
			method: 'PUT',
			body: JSON.stringify(updates),
		});
	},

	delete: async (id: string): Promise<void> => {
		return apiRequest<void>(`/TimeEntries/${id}`, {
			method: 'DELETE',
		});
	},
};

