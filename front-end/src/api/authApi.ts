import { apiRequest, setAuthToken, removeAuthToken } from './config';
import type { LoginCredentials, RegisterData, User } from '../types/domain';

export interface AuthResponse {
	user: User;
	token: string;
}

export interface UpdateProfileRequest {
	name?: string;
	email?: string;
	avatar?: string;
}

// Auth API calls
export const authApi = {
	register: async (data: RegisterData): Promise<AuthResponse> => {
		try {
			const response = await apiRequest<any>('/Auth/register', {
				method: 'POST',
				body: JSON.stringify(data),
			});
			
			// Handle both camelCase and PascalCase responses
			const authResponse: AuthResponse = {
				user: response.user || response.User,
				token: response.token || response.Token,
			};
			
			if (!authResponse.token) {
				throw new Error('Token alınamadı');
			}
			
			if (!authResponse.user) {
				throw new Error('Kullanıcı bilgileri alınamadı');
			}
			
			setAuthToken(authResponse.token);
			return authResponse;
		} catch (error) {
			console.error('[AuthAPI] Register error:', error);
			throw error;
		}
	},

	login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
		try {
			const response = await apiRequest<any>('/Auth/login', {
				method: 'POST',
				body: JSON.stringify(credentials),
			});
			
			// Handle both camelCase and PascalCase responses
			const authResponse: AuthResponse = {
				user: response.user || response.User,
				token: response.token || response.Token,
			};
			
			if (!authResponse.token) {
				throw new Error('Token alınamadı');
			}
			
			if (!authResponse.user) {
				throw new Error('Kullanıcı bilgileri alınamadı');
			}
			
			setAuthToken(authResponse.token);
			return authResponse;
		} catch (error) {
			console.error('[AuthAPI] Login error:', error);
			throw error;
		}
	},

	logout: async (): Promise<void> => {
		await apiRequest('/Auth/logout', {
			method: 'POST',
		});
		removeAuthToken();
	},

	getCurrentUser: async (): Promise<User> => {
		return apiRequest<User>('/Auth/me');
	},

	updateProfile: async (updates: UpdateProfileRequest): Promise<User> => {
		return apiRequest<User>('/Auth/profile', {
			method: 'PUT',
			body: JSON.stringify(updates),
		});
	},
};

