// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// Token storage key
export const TOKEN_STORAGE_KEY = 'zy:auth_token';
export const USER_STORAGE_KEY = 'zy:user';

// Get auth token from localStorage
export function getAuthToken(): string | null {
	if (typeof window === 'undefined') return null;
	return localStorage.getItem(TOKEN_STORAGE_KEY);
}

// Set auth token to localStorage
export function setAuthToken(token: string): void {
	if (typeof window === 'undefined') return;
	localStorage.setItem(TOKEN_STORAGE_KEY, token);
}

// Remove auth token from localStorage
export function removeAuthToken(): void {
	if (typeof window === 'undefined') return;
	localStorage.removeItem(TOKEN_STORAGE_KEY);
	localStorage.removeItem(USER_STORAGE_KEY);
}

// API Request helper
export async function apiRequest<T>(
	endpoint: string,
	options: RequestInit = {}
): Promise<T> {
	const token = getAuthToken();
	
	const headers: HeadersInit = {
		'Content-Type': 'application/json',
		...options.headers,
	};

	if (token) {
		headers['Authorization'] = `Bearer ${token}`;
	}

	try {
		const response = await fetch(`${API_BASE_URL}${endpoint}`, {
			...options,
			headers,
		});

		if (!response.ok) {
			if (response.status === 401) {
				// Unauthorized - clear token and redirect to login
				removeAuthToken();
				window.location.href = '/login';
				throw new Error('Oturum süresi doldu. Lütfen tekrar giriş yapın.');
			}

			const errorData = await response.json().catch(() => ({}));
			const errorMessage = errorData.message || errorData.Message || `HTTP error! status: ${response.status}`;
			throw new Error(errorMessage);
		}

		// Handle empty responses
		if (response.status === 204 || response.headers.get('content-length') === '0') {
			return null as T;
		}

		const data = await response.json();
		
		// Debug logging (development only)
		if (import.meta.env.DEV) {
			console.log(`[API] ${options.method || 'GET'} ${endpoint}:`, data);
		}
		
		return data;
	} catch (error) {
		// Network errors
		if (error instanceof TypeError && error.message.includes('fetch')) {
			console.error('[API] Network error:', error);
			throw new Error('Backend\'e bağlanılamıyor. Backend\'in çalıştığından emin olun.');
		}
		throw error;
	}
}
