import { create } from 'zustand';
import type { LoginCredentials, RegisterData, User } from '../types/domain';
import { authApi } from '../api/authApi';
import { getAuthToken } from '../api/config';

type AuthState = {
	user: User | null;
	token: string | null;
	loading: boolean;
	error: string | null;
	isAuthenticated: boolean;
	isBootstrapping: boolean;
	login: (credentials: LoginCredentials) => Promise<void>;
	register: (data: RegisterData) => Promise<void>;
	logout: () => Promise<void>;
	fetchCurrentUser: () => Promise<void>;
	updateProfile: (updates: Partial<Omit<User, 'id'>>) => Promise<void>;
};

// Initial state from localStorage (only once)
const getInitialToken = (): string | null => {
	if (typeof window === 'undefined') return null;
	return getAuthToken();
};

export const useAuthStore = create<AuthState>((set, get) => {
	// Initialize from localStorage (only on store creation)
	const initialToken = getInitialToken();
	
	return {
		user: null,
		token: initialToken,
		loading: false,
		error: null,
		isAuthenticated: !!initialToken,
		isBootstrapping: false,

		login: async (credentials: LoginCredentials) => {
			set({ loading: true, error: null, isBootstrapping: false });
			try {
				const response = await authApi.login(credentials);
				// Store user in localStorage
				if (typeof window !== 'undefined') {
					localStorage.setItem('zy:user', JSON.stringify(response.user));
				}
				set({
					user: response.user,
					token: response.token,
					isAuthenticated: true,
					loading: false,
					error: null,
					isBootstrapping: false,
				});
			} catch (error) {
				console.error('[AuthStore] Login error:', error);
				set({
					error: error instanceof Error ? error.message : 'Giriş yapılırken hata oluştu',
					loading: false,
					isAuthenticated: false,
					token: null,
					user: null,
					isBootstrapping: false,
				});
				throw error;
			}
		},

		register: async (data: RegisterData) => {
			set({ loading: true, error: null, isBootstrapping: false });
			try {
				const response = await authApi.register(data);
				// Store user in localStorage
				if (typeof window !== 'undefined') {
					localStorage.setItem('zy:user', JSON.stringify(response.user));
				}
				set({
					user: response.user,
					token: response.token,
					isAuthenticated: true,
					loading: false,
					error: null,
					isBootstrapping: false,
				});
			} catch (error) {
				console.error('[AuthStore] Register error:', error);
				set({
					error: error instanceof Error ? error.message : 'Kayıt olurken hata oluştu',
					loading: false,
					isAuthenticated: false,
					token: null,
					user: null,
					isBootstrapping: false,
				});
				throw error;
			}
		},

		logout: async () => {
			set({ loading: true, error: null, isBootstrapping: false });
			try {
				await authApi.logout();
			} catch (error) {
				console.error('Logout error:', error);
			} finally {
				set({
					user: null,
					token: null,
					isAuthenticated: false,
					loading: false,
					error: null,
					isBootstrapping: false,
				});
			}
		},

		fetchCurrentUser: async () => {
			const { token, isBootstrapping } = get();
			if (!token) {
				set({ isAuthenticated: false, user: null, isBootstrapping: false });
				return;
			}

			// Zaten bootstrap yapılıyorsa, tekrar başlatma
			if (isBootstrapping) {
				return;
			}

			set({ loading: true, error: null, isBootstrapping: true });
			try {
				const user = await authApi.getCurrentUser();
				set({
					user,
					isAuthenticated: true,
					loading: false,
					error: null,
					isBootstrapping: false,
				});
			} catch (error) {
				set({
					error: error instanceof Error ? error.message : 'Kullanıcı bilgileri alınamadı',
					loading: false,
					isAuthenticated: false,
					token: null,
					user: null,
					isBootstrapping: false,
				});
			}
		},

		updateProfile: async (updates: Partial<Omit<User, 'id'>>) => {
			set({ loading: true, error: null });
			try {
				const user = await authApi.updateProfile(updates);
				set((state) => ({
					...state,
					user,
					loading: false,
					error: null,
				}));
			} catch (error) {
				set({
					error: error instanceof Error ? error.message : 'Profil güncellenirken hata oluştu',
					loading: false,
				});
				throw error;
			}
		},
	};
});

