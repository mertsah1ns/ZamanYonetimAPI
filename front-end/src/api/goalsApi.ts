import { apiRequest } from './config';
import type { Goal } from '../types/domain';

export interface CreateGoalRequest {
	title: string;
	description?: string;
	targetDate?: string;
	progress?: number;
	type?: 'short' | 'long';
}

export interface UpdateGoalRequest {
	title?: string;
	description?: string;
	targetDate?: string;
	progress?: number;
	type?: 'short' | 'long';
}

// Goals API calls
export const goalsApi = {
	getAll: async (): Promise<Goal[]> => {
		return apiRequest<Goal[]>('/Goals');
	},

	getById: async (id: string): Promise<Goal> => {
		return apiRequest<Goal>(`/Goals/${id}`);
	},

	create: async (goal: CreateGoalRequest): Promise<Goal> => {
		return apiRequest<Goal>('/Goals', {
			method: 'POST',
			body: JSON.stringify(goal),
		});
	},

	update: async (id: string, updates: UpdateGoalRequest): Promise<void> => {
		return apiRequest<void>(`/Goals/${id}`, {
			method: 'PUT',
			body: JSON.stringify(updates),
		});
	},

	delete: async (id: string): Promise<void> => {
		return apiRequest<void>(`/Goals/${id}`, {
			method: 'DELETE',
		});
	},
};

