import { apiRequest } from './config';
import type { Meeting } from '../types/domain';

export interface CreateMeetingRequest {
	title: string;
	datetime: string;
}

// Meetings API calls
export const meetingsApi = {
	getAll: async (): Promise<Meeting[]> => {
		return apiRequest<Meeting[]>('/Meetings');
	},

	getById: async (id: string): Promise<Meeting> => {
		return apiRequest<Meeting>(`/Meetings/${id}`);
	},

	create: async (meeting: CreateMeetingRequest): Promise<Meeting> => {
		return apiRequest<Meeting>('/Meetings', {
			method: 'POST',
			body: JSON.stringify(meeting),
		});
	},

	delete: async (id: string): Promise<void> => {
		return apiRequest<void>(`/Meetings/${id}`, {
			method: 'DELETE',
		});
	},
};

