import { create } from 'zustand';
import type { TimeBlock } from '../types/domain';
import { createDesignId, mockDelay } from '../utils/helpers';

type TimeBlockingState = {
	blocks: TimeBlock[];
	loading: boolean;
	error: string | null;
	fetchBlocks: (date: string) => Promise<void>;
	addBlock: (block: Omit<TimeBlock, 'id'>) => Promise<void>;
	updateBlock: (id: string, updates: Partial<Omit<TimeBlock, 'id'>>) => Promise<void>;
	removeBlock: (id: string) => Promise<void>;
	getBlocksByDate: (date: string) => TimeBlock[];
};

export const useTimeBlockingStore = create<TimeBlockingState>((set, get) => ({
	blocks: [],
	loading: false,
	error: null,

	fetchBlocks: async (date: string) => {
		set({ loading: true, error: null });
		try {
			await mockDelay();
			set({ blocks: [], loading: false });
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Bir hata oluştu', loading: false });
		}
	},

	addBlock: async (block: Omit<TimeBlock, 'id'>) => {
		set({ error: null });
		try {
			await mockDelay(150);
			const newBlock: TimeBlock = {
				id: createDesignId('time-block'),
				...block,
			};
			set((s) => ({ blocks: [...s.blocks, newBlock] }));
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Zaman bloğu eklenirken hata oluştu' });
			throw error;
		}
	},

	updateBlock: async (id: string, updates: Partial<Omit<TimeBlock, 'id'>>) => {
		set({ error: null });
		try {
			await mockDelay(120);
			set((s) => ({
				blocks: s.blocks.map((b) => (b.id === id ? { ...b, ...updates } : b)),
			}));
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Zaman bloğu güncellenirken hata oluştu' });
			throw error;
		}
	},

	removeBlock: async (id: string) => {
		set({ error: null });
		try {
			await mockDelay(120);
			set((s) => ({ blocks: s.blocks.filter((b) => b.id !== id) }));
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Zaman bloğu silinirken hata oluştu' });
			throw error;
		}
	},

	getBlocksByDate: (date: string) => {
		return get().blocks.filter((b) => b.date === date).sort((a, b) => a.startTime.localeCompare(b.startTime));
	},
}));

