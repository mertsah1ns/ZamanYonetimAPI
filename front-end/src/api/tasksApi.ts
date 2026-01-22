import { apiRequest } from './config';
import type { Task } from '../types/domain';

export interface CreateTaskRequest {
	title: string;
	description?: string;
	dueDate?: string;
	dueTime?: string;
	priority?: 'low' | 'medium' | 'high';
	completed?: boolean;
	categoryId?: string;
	estimatedTime?: number;
	recurring?: {
		pattern: 'daily' | 'weekly' | 'monthly' | 'yearly';
		interval: number;
		nextDate: string;
		endDate?: string;
	};
	projectId?: string;
}

export interface UpdateTaskRequest {
	title?: string;
	description?: string;
	dueDate?: string;
	dueTime?: string;
	priority?: 'low' | 'medium' | 'high';
	completed?: boolean;
	categoryId?: string;
	estimatedTime?: number;
	trackedTime?: number;
	recurring?: {
		pattern: 'daily' | 'weekly' | 'monthly' | 'yearly';
		interval: number;
		nextDate: string;
		endDate?: string;
	};
	projectId?: string;
}

// Tasks API calls
export const tasksApi = {
	getAll: async (): Promise<Task[]> => {
		return apiRequest<Task[]>('/Tasks');
	},

	getById: async (id: string): Promise<Task> => {
		return apiRequest<Task>(`/Tasks/${id}`);
	},

	create: async (task: CreateTaskRequest): Promise<Task> => {
		return apiRequest<Task>('/Tasks', {
			method: 'POST',
			body: JSON.stringify(task),
		});
	},

	update: async (id: string, updates: UpdateTaskRequest): Promise<void> => {
		return apiRequest<void>(`/Tasks/${id}`, {
			method: 'PUT',
			body: JSON.stringify(updates),
		});
	},

	toggle: async (id: string): Promise<Task> => {
		return apiRequest<Task>(`/Tasks/${id}/toggle`, {
			method: 'PATCH',
		});
	},

	delete: async (id: string): Promise<void> => {
		return apiRequest<void>(`/Tasks/${id}`, {
			method: 'DELETE',
		});
	},
};

