export type CalendarEvent = {
	id: string;
	date: string;
	title: string;
};

export type Task = {
	id: string;
	title: string;
	description?: string;
	dueDate?: string;
	dueTime?: string;
	priority?: 'low' | 'medium' | 'high';
	completed: boolean;
	categoryId?: string;
	createdAt: string;
	estimatedTime?: number; // dakika cinsinden
	trackedTime?: number; // dakika cinsinden toplam süre
	recurring?: {
		pattern: 'daily' | 'weekly' | 'monthly' | 'yearly';
		interval: number;
		nextDate: string;
		endDate?: string;
	};
	projectId?: string;
};

export type TimeEntry = {
	id: string;
	taskId: string;
	startTime: string;
	endTime?: string;
	duration?: number; // dakika cinsinden
	date: string;
};

export type Project = {
	id: string;
	name: string;
	description?: string;
	color: string;
	icon?: string;
	createdAt: string;
};

export type Goal = {
	id: string;
	title: string;
	description?: string;
	targetDate?: string;
	progress: number; // 0-100
	type: 'short' | 'long';
	createdAt: string;
};

export type RecurringTask = {
	id: string;
	taskId: string;
	pattern: 'daily' | 'weekly' | 'monthly' | 'yearly';
	interval: number; // her X gün/hafta/ay
	nextDate: string;
	endDate?: string;
};

export type TimeBlock = {
	id: string;
	date: string;
	startTime: string;
	endTime: string;
	taskId?: string;
	title: string;
	description?: string;
	color?: string;
};

export type Category = {
	id: string;
	name: string;
	color: string;
	icon?: string;
	description?: string;
};

export type Habit = {
	id: string;
	name: string;
	icon: string;
	frequency: 'daily' | 'weekly';
	targetDays: number;
	marks: Record<string, boolean>;
};

export type Meeting = {
	id: string;
	title: string;
	datetime: string;
};

export type Note = {
	id: string;
	text: string;
	createdAt: string;
	categoryIds?: string[];
};

export type User = {
	id: string;
	name: string;
	email: string;
	avatar?: string;
};

export type LoginCredentials = {
	email: string;
	password: string;
};

export type RegisterData = {
	name: string;
	email: string;
	password: string;
};

