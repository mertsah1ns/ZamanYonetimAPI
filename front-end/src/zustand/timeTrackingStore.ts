import { create } from 'zustand';
import type { TimeEntry } from '../types/domain';
import { createDesignId, mockDelay } from '../utils/helpers';

type TimeTrackingState = {
	activeEntry: TimeEntry | null;
	entries: TimeEntry[];
	loading: boolean;
	error: string | null;
	startTracking: (taskId: string) => Promise<void>;
	stopTracking: () => Promise<void>;
	getEntriesByTask: (taskId: string) => TimeEntry[];
	getTotalTimeByTask: (taskId: string) => number; // dakika cinsinden
	getDailyTotal: (date: string) => number; // dakika cinsinden
	fetchEntries: () => Promise<void>;
	resetTaskTime: (taskId: string) => Promise<void>;
	resetAllEntries: () => Promise<void>;
};

export const useTimeTrackingStore = create<TimeTrackingState>((set, get) => ({
	activeEntry: null,
	entries: [],
	loading: false,
	error: null,

	startTracking: async (taskId: string) => {
		set({ error: null });
		try {
			const { activeEntry } = get();
			if (activeEntry) {
				await get().stopTracking();
			}
			await mockDelay(100);
			const newEntry: TimeEntry = {
				id: createDesignId('time-entry'),
				taskId,
				startTime: new Date().toISOString(),
				date: new Date().toISOString().split('T')[0]!,
			};
			set({ activeEntry: newEntry });
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Zaman takibi başlatılırken hata oluştu' });
			throw error;
		}
	},

	stopTracking: async () => {
		set({ error: null });
		try {
			const { activeEntry } = get();
			if (!activeEntry) return;
			await mockDelay(100);
			const endTime = new Date().toISOString();
			const start = new Date(activeEntry.startTime);
			const end = new Date(endTime);
			const duration = Math.round((end.getTime() - start.getTime()) / (1000 * 60)); // dakika
			const completedEntry: TimeEntry = {
				...activeEntry,
				endTime,
				duration,
			};
			set((s) => ({
				activeEntry: null,
				entries: [completedEntry, ...s.entries],
			}));
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Zaman takibi durdurulurken hata oluştu' });
			throw error;
		}
	},

	getEntriesByTask: (taskId: string) => {
		return get().entries.filter((e) => e.taskId === taskId);
	},

	getTotalTimeByTask: (taskId: string) => {
		const entries = get().getEntriesByTask(taskId);
		return entries.reduce((total, entry) => total + (entry.duration || 0), 0);
	},

	getDailyTotal: (date: string) => {
		return get().entries
			.filter((e) => e.date === date)
			.reduce((total, entry) => total + (entry.duration || 0), 0);
	},

	fetchEntries: async () => {
		set({ loading: true, error: null });
		try {
			await mockDelay();
			set({ entries: [], loading: false });
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Bir hata oluştu', loading: false });
		}
	},

	resetTaskTime: async (taskId: string) => {
		set({ error: null });
		try {
			await mockDelay(100);
			set((s) => ({
				entries: s.entries.filter((e) => e.taskId !== taskId),
			}));
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Zaman sıfırlanırken hata oluştu' });
			throw error;
		}
	},

	resetAllEntries: async () => {
		set({ error: null });
		try {
			await mockDelay(100);
			set({ entries: [] });
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Tüm kayıtlar sıfırlanırken hata oluştu' });
			throw error;
		}
	},
}));

