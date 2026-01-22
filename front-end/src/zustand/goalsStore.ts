import { create } from 'zustand';
import type { Goal } from '../types/domain';
import { createDesignId, mockDelay } from '../utils/helpers';

type GoalsState = {
	goals: Goal[];
	loading: boolean;
	error: string | null;
	fetchGoals: () => Promise<void>;
	addGoal: (title: string, description?: string, targetDate?: string, type?: 'short' | 'long') => Promise<void>;
	updateGoal: (id: string, updates: Partial<Omit<Goal, 'id'>>) => Promise<void>;
	removeGoal: (id: string) => Promise<void>;
};

export const useGoalsStore = create<GoalsState>((set, get) => ({
	goals: [],
	loading: false,
	error: null,

	fetchGoals: async () => {
		set({ loading: true, error: null });
		try {
			await mockDelay();
			set({ goals: [], loading: false });
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Bir hata oluştu', loading: false });
		}
	},

	addGoal: async (title: string, description?: string, targetDate?: string, type?: 'short' | 'long') => {
		set({ error: null });
		try {
			await mockDelay(150);
			const newGoal: Goal = {
				id: createDesignId('goal'),
				title,
				description,
				targetDate,
				progress: 0,
				type: type || 'short',
				createdAt: new Date().toISOString(),
			};
			set((s) => ({ goals: [newGoal, ...s.goals] }));
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Hedef eklenirken hata oluştu' });
			throw error;
		}
	},

	updateGoal: async (id: string, updates: Partial<Omit<Goal, 'id'>>) => {
		set({ error: null });
		try {
			await mockDelay(120);
			set((s) => ({
				goals: s.goals.map((g) => (g.id === id ? { ...g, ...updates } : g)),
			}));
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Hedef güncellenirken hata oluştu' });
			throw error;
		}
	},

	removeGoal: async (id: string) => {
		set({ error: null });
		try {
			await mockDelay(120);
			set((s) => ({ goals: s.goals.filter((g) => g.id !== id) }));
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Hedef silinirken hata oluştu' });
			throw error;
		}
	},
}));

