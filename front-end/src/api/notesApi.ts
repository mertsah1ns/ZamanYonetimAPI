import { apiRequest } from './config';
import type { Note } from '../types/domain';

export interface CreateNoteRequest {
	text: string;
	categoryIds?: string[];
}

// Notes API calls
export const notesApi = {
	getAll: async (): Promise<Note[]> => {
		return apiRequest<Note[]>('/Notes');
	},

	getById: async (id: string): Promise<Note> => {
		return apiRequest<Note>(`/Notes/${id}`);
	},

	create: async (note: CreateNoteRequest): Promise<Note> => {
		return apiRequest<Note>('/Notes', {
			method: 'POST',
			body: JSON.stringify(note),
		});
	},

	delete: async (id: string): Promise<void> => {
		return apiRequest<void>(`/Notes/${id}`, {
			method: 'DELETE',
		});
	},
};

