import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../zustand/authStore';
import { useAuthBootstrap } from '../../hooks/useAuthBootstrap';
import { LoadingScreen } from '../LoadingScreen';

type ProtectedRouteProps = {
	children: React.ReactElement;
};

export function ProtectedRoute({ children }: ProtectedRouteProps): React.ReactElement {
	const location = useLocation();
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

	// Giriş yapılmamışsa login sayfasına yönlendir
	const shouldRedirect = !isAuthenticated || !token || !user;
	if (shouldRedirect) {
		return <Navigate to="/login" state={{ from: location }} replace />;
	}

	// Giriş yapılmışsa içeriği göster
	return children;
}


