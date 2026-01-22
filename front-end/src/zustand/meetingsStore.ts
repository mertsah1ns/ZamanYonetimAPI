import { create } from 'zustand';
import type { Meeting } from '../types/domain';
import { meetingsApi } from '../api/meetingsApi';

type MeetingsState = {
	meetings: Meeting[];
	loading: boolean;
	error: string | null;
	fetchMeetings: () => Promise<void>;
	addMeeting: (title: string, datetime: string) => Promise<void>;
	removeMeeting: (id: string) => Promise<void>;
};

export const useMeetingsStore = create<MeetingsState>((set) => ({
	meetings: [],
	loading: false,
	error: null,

	fetchMeetings: async () => {
		set({ loading: true, error: null });
		try {
			const meetings = await meetingsApi.getAll();
			set({ meetings, loading: false });
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Toplantılar yüklenirken hata oluştu', loading: false });
		}
	},

	addMeeting: async (title: string, datetime: string) => {
		set({ error: null });
		try {
			const newMeeting = await meetingsApi.create({ title, datetime });
			set((s) => ({ meetings: [newMeeting, ...s.meetings] }));
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Toplantı eklenirken hata oluştu' });
			throw error;
		}
	},

	removeMeeting: async (id: string) => {
		set({ error: null });
		try {
			await meetingsApi.delete(id);
			set((s) => ({ meetings: s.meetings.filter((x) => x.id !== id) }));
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Toplantı silinirken hata oluştu' });
			throw error;
		}
	},
}));

