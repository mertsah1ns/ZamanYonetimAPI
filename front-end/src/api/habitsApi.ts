import { apiRequest } from './config';
import type { Habit } from '../types/domain';

export interface CreateHabitRequest {
	name: string;
	icon: string;
	frequency: 'daily' | 'weekly';
	targetDays: number;
	marks?: Record<string, boolean>;
}

// Habits API calls
export const habitsApi = {
	getAll: async (): Promise<Habit[]> => {
		return apiRequest<Habit[]>('/Habits');
	},

	getById: async (id: string): Promise<Habit> => {
		return apiRequest<Habit>(`/Habits/${id}`);
	},

	create: async (habit: CreateHabitRequest): Promise<Habit> => {
		return apiRequest<Habit>('/Habits', {
			method: 'POST',
			body: JSON.stringify(habit),
		});
	},

	toggleMark: async (id: string, dayKey: string): Promise<Habit> => {
		const encodedDayKey = encodeURIComponent(dayKey);
		return apiRequest<Habit>(`/Habits/${id}/toggle/${encodedDayKey}`, {
			method: 'PUT',
		});
	},

	delete: async (id: string): Promise<void> => {
		return apiRequest<void>(`/Habits/${id}`, {
			method: 'DELETE',
		});
	},
};

