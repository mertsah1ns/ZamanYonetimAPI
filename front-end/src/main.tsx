import React, { Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import './index.css';
import { ProtectedRoute } from './ui/routes/ProtectedRoute';
import { PublicRoute } from './ui/routes/PublicRoute';
import { LoadingScreen } from './ui/LoadingScreen';
import { AppErrorBoundary } from './ui/AppErrorBoundary';
import { NotFoundPage } from './ui/NotFoundPage';

const CalendarDashboardPage = lazy(() =>
	import('./ui/CalendarDashboardPage').then((module) => ({ default: module.CalendarDashboardPage }))
);
const CalendarPage = lazy(() => import('./ui/CalendarPage').then((module) => ({ default: module.CalendarPage })));
const NotesPage = lazy(() => import('./ui/NotesPage').then((module) => ({ default: module.NotesPage })));
const HabitsPage = lazy(() => import('./ui/HabitsPage').then((module) => ({ default: module.HabitsPage })));
const MeetingsPage = lazy(() => import('./ui/MeetingsPage').then((module) => ({ default: module.MeetingsPage })));
const CategoriesPage = lazy(() =>
	import('./ui/CategoriesPage').then((module) => ({ default: module.CategoriesPage }))
);
const TasksPage = lazy(() => import('./ui/TasksPage').then((module) => ({ default: module.TasksPage })));
const AnalyticsPage = lazy(() =>
	import('./ui/AnalyticsPage').then((module) => ({ default: module.AnalyticsPage }))
);
const LoginPage = lazy(() => import('./ui/LoginPage').then((module) => ({ default: module.LoginPage })));
const UserProfilePage = lazy(() =>
	import('./ui/UserProfilePage').then((module) => ({ default: module.UserProfilePage }))
);
const EventCreatePage = lazy(() =>
	import('./ui/EventCreatePage').then((module) => ({ default: module.EventCreatePage }))
);
const EventDetailPage = lazy(() =>
	import('./ui/EventDetailPage').then((module) => ({ default: module.EventDetailPage }))
);
const PomodoroPage = lazy(() =>
	import('./ui/PomodoroPage').then((module) => ({ default: module.PomodoroPage }))
);
const TimeTrackingPage = lazy(() =>
	import('./ui/TimeTrackingPage').then((module) => ({ default: module.TimeTrackingPage }))
);
const TimeBlockingPage = lazy(() =>
	import('./ui/TimeBlockingPage').then((module) => ({ default: module.TimeBlockingPage }))
);
const EisenhowerMatrixPage = lazy(() =>
	import('./ui/EisenhowerMatrixPage').then((module) => ({ default: module.EisenhowerMatrixPage }))
);
const GoalsPage = lazy(() =>
	import('./ui/GoalsPage').then((module) => ({ default: module.GoalsPage }))
);
const FocusModePage = lazy(() =>
	import('./ui/FocusModePage').then((module) => ({ default: module.FocusModePage }))
);
const DailyPlanningPage = lazy(() =>
	import('./ui/DailyPlanningPage').then((module) => ({ default: module.DailyPlanningPage }))
);
const TimelinePage = lazy(() =>
	import('./ui/TimelinePage').then((module) => ({ default: module.TimelinePage }))
);

const router = createBrowserRouter(
	[
		{
			path: '/login',
			element: (
				<PublicRoute>
					<LoginPage />
				</PublicRoute>
			),
		},
		{
			path: '/',
			element: (
				<ProtectedRoute>
					<CalendarDashboardPage />
				</ProtectedRoute>
			),
		},
		{
			path: '/profil',
			element: (
				<ProtectedRoute>
					<UserProfilePage />
				</ProtectedRoute>
			),
		},
		{
			path: '/etkinlik/yeni',
			element: (
				<ProtectedRoute>
					<EventCreatePage />
				</ProtectedRoute>
			),
		},
		{
			path: '/etkinlik/:id',
			element: (
				<ProtectedRoute>
					<EventDetailPage />
				</ProtectedRoute>
			),
		},
		{
			path: '/takvim',
			element: (
				<ProtectedRoute>
					<CalendarPage />
				</ProtectedRoute>
			),
		},
		{
			path: '/notlar',
			element: (
				<ProtectedRoute>
					<NotesPage />
				</ProtectedRoute>
			),
		},
		{
			path: '/alisqanliklar',
			element: (
				<ProtectedRoute>
					<HabitsPage />
				</ProtectedRoute>
			),
		},
		{
			path: '/toplantilar',
			element: (
				<ProtectedRoute>
					<MeetingsPage />
				</ProtectedRoute>
			),
		},
		{
			path: '/kategoriler',
			element: (
				<ProtectedRoute>
					<CategoriesPage />
				</ProtectedRoute>
			),
		},
		{
			path: '/gorevler',
			element: (
				<ProtectedRoute>
					<TasksPage />
				</ProtectedRoute>
			),
		},
		{
			path: '/istatistikler',
			element: (
				<ProtectedRoute>
					<AnalyticsPage />
				</ProtectedRoute>
			),
		},
		{
			path: '/pomodoro',
			element: (
				<ProtectedRoute>
					<PomodoroPage />
				</ProtectedRoute>
			),
		},
		{
			path: '/zaman-takibi',
			element: (
				<ProtectedRoute>
					<TimeTrackingPage />
				</ProtectedRoute>
			),
		},
		{
			path: '/zaman-bloklari',
			element: (
				<ProtectedRoute>
					<TimeBlockingPage />
				</ProtectedRoute>
			),
		},
		{
			path: '/eisenhower',
			element: (
				<ProtectedRoute>
					<EisenhowerMatrixPage />
				</ProtectedRoute>
			),
		},
		{
			path: '/hedefler',
			element: (
				<ProtectedRoute>
					<GoalsPage />
				</ProtectedRoute>
			),
		},
		{
			path: '/focus-mode',
			element: (
				<ProtectedRoute>
					<FocusModePage />
				</ProtectedRoute>
			),
		},
		{
			path: '/gunluk-planlama',
			element: (
				<ProtectedRoute>
					<DailyPlanningPage />
				</ProtectedRoute>
			),
		},
		{
			path: '/zaman-cizelgesi',
			element: (
				<ProtectedRoute>
					<TimelinePage />
				</ProtectedRoute>
			),
		},
		{
			path: '*',
			element: <NotFoundPage />,
		},
	],
	{
		future: {
			v7_fetcherPersist: true,
			v7_normalizeFormMethod: true,
			v7_partialHydration: true,
			v7_relativeSplatPath: true,
			v7_skipActionErrorRevalidation: true,
		},
	}
);

// Always use dark theme
if (typeof window !== 'undefined') {
	document.documentElement.classList.add('dark');
}

if (import.meta.env.DEV) {
	console.log('[ZamanYonetimi] Uygulama başlatılıyor...');
}

createRoot(document.getElementById('root')!).render(
	<React.StrictMode>
		<AppErrorBoundary>
			<Suspense fallback={<LoadingScreen />}>
				<RouterProvider router={router} />
			</Suspense>
		</AppErrorBoundary>
	</React.StrictMode>
);

