import { apiRequest } from './config';
import type { TimeBlock } from '../types/domain';

export interface CreateTimeBlockRequest {
	date: string;
	startTime: string;
	endTime: string;
	taskId?: string;
	title: string;
	description?: string;
	color?: string;
}

export interface UpdateTimeBlockRequest {
	date?: string;
	startTime?: string;
	endTime?: string;
	taskId?: string;
	title?: string;
	description?: string;
	color?: string;
}

// TimeBlocks API calls
export const timeBlocksApi = {
	getAll: async (): Promise<TimeBlock[]> => {
		return apiRequest<TimeBlock[]>('/TimeBlocks');
	},

	getById: async (id: string): Promise<TimeBlock> => {
		return apiRequest<TimeBlock>(`/TimeBlocks/${id}`);
	},

	create: async (timeBlock: CreateTimeBlockRequest): Promise<TimeBlock> => {
		return apiRequest<TimeBlock>('/TimeBlocks', {
			method: 'POST',
			body: JSON.stringify(timeBlock),
		});
	},

	update: async (id: string, updates: UpdateTimeBlockRequest): Promise<void> => {
		return apiRequest<void>(`/TimeBlocks/${id}`, {
			method: 'PUT',
			body: JSON.stringify(updates),
		});
	},

	delete: async (id: string): Promise<void> => {
		return apiRequest<void>(`/TimeBlocks/${id}`, {
			method: 'DELETE',
		});
	},
};

