import * as React from 'react';
import { useAuthStore } from '../zustand/authStore';

export function useAuthBootstrap(): boolean {
	const token = useAuthStore((state) => state.token);
	const user = useAuthStore((state) => state.user);
	const isBootstrapping = useAuthStore((state) => state.isBootstrapping);
	const fetchCurrentUser = useAuthStore((state) => state.fetchCurrentUser);

	React.useEffect(() => {
		// Token yoksa veya user varsa, bootstrap gerekmez
		if (!token || user) {
			return;
		}

		// Zaten bootstrap yapılıyorsa, tekrar başlatma
		if (isBootstrapping) {
			return;
		}

		// Token var ama user yoksa, user'ı fetch et
		fetchCurrentUser().catch((error) => {
			// Hata durumunda sessizce devam et
			console.error('Auth bootstrap error:', error);
		});
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [token, user, isBootstrapping]); // fetchCurrentUser'ı dependency'den çıkarıyoruz

	// Bootstrap yapılıyorsa veya token var ama user yoksa checking true
	return isBootstrapping || Boolean(token && !user);
}


