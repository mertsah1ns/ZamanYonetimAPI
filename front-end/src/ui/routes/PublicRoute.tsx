import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../../zustand/authStore';
import { useAuthBootstrap } from '../../hooks/useAuthBootstrap';
import { LoadingScreen } from '../LoadingScreen';

type PublicRouteProps = {
	children: React.ReactElement;
};

export function PublicRoute({ children }: PublicRouteProps): React.ReactElement {
	const token = useAuthStore((state) => state.token);
	const user = useAuthStore((state) => state.user);
	const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
	const checking = useAuthBootstrap();

	// Auth kontrolü yapılırken loading göster
	if (checking) {
		return <LoadingScreen />;
	}

	// Token var ama user henüz yüklenmediyse loading göster
	if (token && !user) {
		return <LoadingScreen />;
	}

	// Giriş yapılmışsa ana sayfaya yönlendir (login sayfasından uzak tut)
	const shouldRedirect = isAuthenticated && token && user;
	if (shouldRedirect) {
		return <Navigate to="/" replace />;
	}

	// Giriş yapılmamışsa public içeriği göster
	return children;
}


