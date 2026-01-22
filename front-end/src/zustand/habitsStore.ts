import { create } from 'zustand';
import type { Habit } from '../types/domain';
import { habitsApi } from '../api/habitsApi';

export type { Habit };

type HabitsState = {
	habits: Habit[];
	loading: boolean;
	error: string | null;
	fetchHabits: () => Promise<void>;
	addHabit: (name: string, icon: string, frequency: 'daily' | 'weekly', targetDays: number) => Promise<void>;
	toggleMark: (id: string, dayKey: string) => Promise<void>;
	removeHabit: (id: string) => Promise<void>;
};

export const useHabitsStore = create<HabitsState>((set, get) => ({
	habits: [],
	loading: false,
	error: null,

	fetchHabits: async () => {
		set({ loading: true, error: null });
		try {
			const habits = await habitsApi.getAll();
			set({ habits, loading: false });
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Alışkanlıklar yüklenirken hata oluştu', loading: false });
		}
	},

	addHabit: async (name: string, icon: string, frequency: 'daily' | 'weekly', targetDays: number) => {
		set({ error: null });
		try {
			const newHabit = await habitsApi.create({ name, icon, frequency, targetDays });
			set((s) => ({ habits: [...s.habits, newHabit] }));
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Alışkanlık eklenirken hata oluştu' });
			throw error;
		}
	},

	toggleMark: async (id: string, dayKey: string) => {
		set({ error: null });
		try {
			const updatedHabit = await habitsApi.toggleMark(id, dayKey);
			set((s) => ({
				habits: s.habits.map((habit) => (habit.id === id ? updatedHabit : habit)),
			}));
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'İşaretlenirken hata oluştu' });
			throw error;
		}
	},

	removeHabit: async (id: string) => {
		set({ error: null });
		try {
			await habitsApi.delete(id);
			set((s) => ({ habits: s.habits.filter((h) => h.id !== id) }));
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Alışkanlık silinirken hata oluştu' });
			throw error;
		}
	},
}));

