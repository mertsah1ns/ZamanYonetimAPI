import { apiRequest } from './config';
import type { Project } from '../types/domain';

export interface CreateProjectRequest {
	name: string;
	description?: string;
	color: string;
	icon?: string;
}

export interface UpdateProjectRequest {
	name?: string;
	description?: string;
	color?: string;
	icon?: string;
}

// Projects API calls
export const projectsApi = {
	getAll: async (): Promise<Project[]> => {
		return apiRequest<Project[]>('/Projects');
	},

	getById: async (id: string): Promise<Project> => {
		return apiRequest<Project>(`/Projects/${id}`);
	},

	create: async (project: CreateProjectRequest): Promise<Project> => {
		return apiRequest<Project>('/Projects', {
			method: 'POST',
			body: JSON.stringify(project),
		});
	},

	update: async (id: string, updates: UpdateProjectRequest): Promise<void> => {
		return apiRequest<void>(`/Projects/${id}`, {
			method: 'PUT',
			body: JSON.stringify(updates),
		});
	},

	delete: async (id: string): Promise<void> => {
		return apiRequest<void>(`/Projects/${id}`, {
			method: 'DELETE',
		});
	},
};

