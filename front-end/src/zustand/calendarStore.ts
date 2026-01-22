import { create } from 'zustand';
import type { CalendarEvent } from '../types/domain';
import { calendarApi } from '../api/calendarApi';

type CalendarState = {
	currentMonth: Date;
	events: CalendarEvent[];
	loading: boolean;
	error: string | null;
	setMonth: (date: Date) => void;
	fetchEvents: () => Promise<void>;
	addEvent: (date: string, title: string) => Promise<void>;
	removeEvent: (id: string) => Promise<void>;
};

export const useCalendarStore = create<CalendarState>((set) => ({
	currentMonth: new Date(),
	events: [],
	loading: false,
	error: null,

	setMonth: (date) => set({ currentMonth: date }),

	fetchEvents: async () => {
		set({ loading: true, error: null });
		try {
			const events = await calendarApi.getAll();
			set({ events, loading: false });
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Etkinlikler yüklenirken hata oluştu', loading: false });
		}
	},

	addEvent: async (date: string, title: string) => {
		set({ error: null });
		try {
			const newEvent = await calendarApi.create({ date, title });
			set((s) => ({ events: [...s.events, newEvent] }));
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Etkinlik eklenirken hata oluştu' });
			throw error;
		}
	},

	removeEvent: async (id: string) => {
		set({ error: null });
		try {
			await calendarApi.delete(id);
			set((s) => ({ events: s.events.filter((e) => e.id !== id) }));
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Etkinlik silinirken hata oluştu' });
			throw error;
		}
	},
}));

