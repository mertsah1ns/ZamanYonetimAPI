import { create } from 'zustand';
import type { Category } from '../types/domain';
import { categoriesApi } from '../api/categoriesApi';

type CategoriesState = {
	categories: Category[];
	loading: boolean;
	error: string | null;
	fetchCategories: () => Promise<void>;
	addCategory: (name: string, color: string, icon?: string, description?: string) => Promise<void>;
	updateCategory: (id: string, category: Partial<Omit<Category, 'id'>>) => Promise<void>;
	removeCategory: (id: string) => Promise<void>;
};

export const useCategoriesStore = create<CategoriesState>((set, get) => ({
	categories: [],
	loading: false,
	error: null,

	fetchCategories: async () => {
		set({ loading: true, error: null });
		try {
			const categories = await categoriesApi.getAll();
			set({ categories, loading: false });
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Kategoriler yüklenirken hata oluştu', loading: false });
		}
	},

	addCategory: async (name: string, color: string, icon?: string, description?: string) => {
		set({ error: null });
		try {
			const newCategory = await categoriesApi.create({ name, color, icon, description });
			set((s) => ({ categories: [newCategory, ...s.categories] }));
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Kategori eklenirken hata oluştu' });
			throw error;
		}
	},

	updateCategory: async (id: string, category: Partial<Omit<Category, 'id'>>) => {
		set({ error: null });
		try {
			await categoriesApi.update(id, category);
			await get().fetchCategories();
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Kategori güncellenirken hata oluştu' });
			throw error;
		}
	},

	removeCategory: async (id: string) => {
		set({ error: null });
		try {
			await categoriesApi.delete(id);
			set((s) => ({ categories: s.categories.filter((c) => c.id !== id) }));
		} catch (error) {
			set({ error: error instanceof Error ? error.message : 'Kategori silinirken hata oluştu' });
			throw error;
		}
	},
}));
