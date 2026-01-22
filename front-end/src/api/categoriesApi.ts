import { apiRequest } from './config';
import type { Category } from '../types/domain';

export interface CreateCategoryRequest {
	name: string;
	color: string;
	icon?: string;
	description?: string;
}

export interface UpdateCategoryRequest {
	name?: string;
	color?: string;
	icon?: string;
	description?: string;
}

// Categories API calls
export const categoriesApi = {
	getAll: async (): Promise<Category[]> => {
		return apiRequest<Category[]>('/Categories');
	},

	getById: async (id: string): Promise<Category> => {
		return apiRequest<Category>(`/Categories/${id}`);
	},

	create: async (category: CreateCategoryRequest): Promise<Category> => {
		return apiRequest<Category>('/Categories', {
			method: 'POST',
			body: JSON.stringify(category),
		});
	},

	update: async (id: string, updates: UpdateCategoryRequest): Promise<void> => {
		return apiRequest<void>(`/Categories/${id}`, {
			method: 'PUT',
			body: JSON.stringify(updates),
		});
	},

	delete: async (id: string): Promise<void> => {
		return apiRequest<void>(`/Categories/${id}`, {
			method: 'DELETE',
		});
	},
};

