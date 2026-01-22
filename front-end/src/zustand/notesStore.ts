import { create } from 'zustand';
import type { Note } from '../types/domain';
import { notesApi } from '../api/notesApi';

type NotesState = {
	notes: Note[];
	loading: boolean;
	error: string | null;
	fetchNotes: () => Promise<void>;
	addNote: (text: string, categoryIds?: string[]) => Promise<void>;
	removeNote: (id: string) => Promise<void>;
};

export const useNotesStore = create<NotesState>((set) => ({
	notes: [],
	loading: false,
	error: null,

	fetchNotes: async () => {
		set({ loading: true, error: null });
		try {
			const notes = await notesApi.getAll();
			set({ notes, loading: false });
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Notlar yüklenirken hata oluştu', loading: false });
		}
	},

	addNote: async (text: string, categoryIds?: string[]) => {
		set({ error: null });
		try {
			const newNote = await notesApi.create({ text, categoryIds });
			set((s) => ({ notes: [newNote, ...s.notes] }));
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Not eklenirken hata oluştu' });
			throw error;
		}
	},

	removeNote: async (id: string) => {
		set({ error: null });
		try {
			await notesApi.delete(id);
			set((s) => ({ notes: s.notes.filter((n) => n.id !== id) }));
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Not silinirken hata oluştu' });
			throw error;
		}
	},
}));

