import { apiRequest } from './config';
import type { CalendarEvent } from '../types/domain';

export interface CreateCalendarEventRequest {
	date: string;
	title: string;
}

// Calendar API calls
export const calendarApi = {
	getAll: async (): Promise<CalendarEvent[]> => {
		return apiRequest<CalendarEvent[]>('/Calendar');
	},

	getById: async (id: string): Promise<CalendarEvent> => {
		return apiRequest<CalendarEvent>(`/Calendar/${id}`);
	},

	getByDate: async (date: string): Promise<CalendarEvent[]> => {
		return apiRequest<CalendarEvent[]>(`/Calendar/date/${date}`);
	},

	create: async (event: CreateCalendarEventRequest): Promise<CalendarEvent> => {
		return apiRequest<CalendarEvent>('/Calendar', {
			method: 'POST',
			body: JSON.stringify(event),
		});
	},

	delete: async (id: string): Promise<void> => {
		return apiRequest<void>(`/Calendar/${id}`, {
			method: 'DELETE',
		});
	},
};

