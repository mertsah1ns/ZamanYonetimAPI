import { create } from 'zustand';
import type { Task } from '../types/domain';
import { tasksApi } from '../api/tasksApi';

export type { Task };

type TasksState = {
	tasks: Task[];
	loading: boolean;
	error: string | null;
	fetchTasks: () => Promise<void>;
	addTask: (title: string, dueDate?: string, dueTime?: string, priority?: 'low' | 'medium' | 'high', description?: string, categoryId?: string, recurring?: any, projectId?: string, estimatedTime?: number) => Promise<void>;
	toggleTask: (id: string) => Promise<void>;
	updateTask: (id: string, updates: Partial<Omit<Task, 'id'>>) => Promise<void>;
	removeTask: (id: string) => Promise<void>;
};

export const useTasksStore = create<TasksState>((set, get) => ({
	tasks: [],
	loading: false,
	error: null,

	fetchTasks: async () => {
		set({ loading: true, error: null });
		try {
			const tasks = await tasksApi.getAll();
			set({ tasks, loading: false });
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Görevler yüklenirken hata oluştu', loading: false });
		}
	},

	addTask: async (title: string, dueDate?: string, dueTime?: string, priority?: 'low' | 'medium' | 'high', description?: string, categoryId?: string, recurring?: any, projectId?: string, estimatedTime?: number) => {
		set({ error: null });
		try {
			const newTask = await tasksApi.create({
				title,
				description,
				dueDate,
				dueTime,
				priority,
				completed: false,
				categoryId,
				recurring,
				projectId,
				estimatedTime,
			});
			set((s) => ({ tasks: [newTask, ...s.tasks] }));
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Görev eklenirken hata oluştu' });
			throw error;
		}
	},

	toggleTask: async (id: string) => {
		set({ error: null });
		try {
			const updatedTask = await tasksApi.toggle(id);
			set((s) => ({
				tasks: s.tasks.map((t) => (t.id === id ? updatedTask : t)),
			}));
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Görev güncellenirken hata oluştu' });
			throw error;
		}
	},

	updateTask: async (id: string, updates: Partial<Omit<Task, 'id'>>) => {
		set({ error: null });
		try {
			await tasksApi.update(id, updates);
			// Refresh tasks to get updated data
			await get().fetchTasks();
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Görev güncellenirken hata oluştu' });
			throw error;
		}
	},

	removeTask: async (id: string) => {
		set({ error: null });
		try {
			await tasksApi.delete(id);
			set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) }));
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Görev silinirken hata oluştu' });
			throw error;
		}
	},
}));

