import React from 'react';
import { Sidebar } from '../components/Sidebar';
import { useCalendarStore } from '../zustand/calendarStore';
import { useMeetingsStore } from '../zustand/meetingsStore';
import { useNotesStore } from '../zustand/notesStore';
import { useHabitsStore } from '../zustand/habitsStore';
import { useTasksStore } from '../zustand/tasksStore';
import { useTimeTrackingStore } from '../zustand/timeTrackingStore';
import { useCategoriesStore } from '../zustand/categoriesStore';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, startOfWeek, endOfWeek, subMonths, subDays } from 'date-fns';
import { tr } from 'date-fns/locale';

export function AnalyticsPage(): React.ReactElement {
	const { events, fetchEvents } = useCalendarStore();
	const { meetings, fetchMeetings } = useMeetingsStore();
	const { notes, fetchNotes } = useNotesStore();
	const { habits, fetchHabits } = useHabitsStore();
	const { tasks, fetchTasks } = useTasksStore();
	const { entries, fetchEntries, getTotalTimeByTask } = useTimeTrackingStore();
	const { categories, fetchCategories } = useCategoriesStore();
	const [selectedPeriod, setSelectedPeriod] = React.useState<'week' | 'month' | 'year'>('month');

	React.useEffect(() => {
		fetchEvents();
		fetchMeetings();
		fetchNotes();
		fetchHabits();
		fetchTasks();
		fetchEntries();
		fetchCategories();
	}, [fetchEvents, fetchMeetings, fetchNotes, fetchHabits, fetchTasks, fetchEntries, fetchCategories]);

	const now = new Date();
	const currentMonth = startOfMonth(now);
	const lastMonth = startOfMonth(subMonths(now, 1));
	const currentWeek = startOfWeek(now, { weekStartsOn: 1 });

	// Event statistics
	const monthlyEvents = events.filter(e => {
		const eventDate = new Date(e.date);
		return eventDate >= currentMonth && eventDate <= endOfMonth(now);
	}).length;

	const lastMonthEvents = events.filter(e => {
		const eventDate = new Date(e.date);
		return eventDate >= lastMonth && eventDate <= endOfMonth(subMonths(now, 1));
	}).length;

	// Task statistics
	const completedTasks = tasks.filter(t => t.completed).length;
	const totalTasks = tasks.length;
	const taskCompletionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

	// Habit statistics
	const activeHabits = habits.length;
	const totalHabitMarks = habits.reduce((sum, habit) => {
		return sum + Object.values(habit.marks).filter(Boolean).length;
	}, 0);
	const avgHabitCompletion = activeHabits > 0 ? Math.round(totalHabitMarks / activeHabits / 7) : 0;

	// Weekly activity chart data
	const getWeeklyActivity = () => {
		const weekDays = eachDayOfInterval({ start: currentWeek, end: endOfWeek(currentWeek, { weekStartsOn: 1 }) });
		return weekDays.map(day => {
			const dayEvents = events.filter(e => isSameDay(new Date(e.date), day)).length;
			const dayMeetings = meetings.filter(m => isSameDay(new Date(m.datetime), day)).length;
			return {
				day: format(day, 'EEE', { locale: tr }),
				date: format(day, 'd'),
				events: dayEvents,
				meetings: dayMeetings,
				total: dayEvents + dayMeetings,
			};
		});
	};

	const weeklyData = getWeeklyActivity();
	const maxActivity = Math.max(...weeklyData.map(d => d.total), 1);

	// Monthly distribution
	const getMonthlyDistribution = () => {
		const months = [];
		for (let i = 5; i >= 0; i--) {
			const month = startOfMonth(subMonths(now, i));
			const monthEnd = endOfMonth(month);
			const monthEvents = events.filter(e => {
				const eventDate = new Date(e.date);
				return eventDate >= month && eventDate <= monthEnd;
			}).length;
			months.push({
				name: format(month, 'MMM', { locale: tr }),
				value: monthEvents,
			});
		}
		return months;
	};

	const monthlyData = getMonthlyDistribution();
	const maxMonthly = Math.max(...monthlyData.map(d => d.value), 1);

	// Habit completion rates
	const getHabitStats = () => {
		return habits.map(habit => {
			const marks = Object.values(habit.marks).filter(Boolean).length;
			const totalDays = 30; // Last 30 days
			const completionRate = Math.round((marks / totalDays) * 100);
			return {
				name: habit.name,
				completionRate: Math.min(completionRate, 100),
				marks,
			};
		});
	};

	const habitStats = getHabitStats();

	// Time tracking statistics
	const formatTime = (minutes: number) => {
		const hours = Math.floor(minutes / 60);
		const mins = minutes % 60;
		if (hours > 0) return `${hours}s ${mins}dk`;
		return `${mins}dk`;
	};

	const today = new Date().toISOString().split('T')[0]!;
	const weekStart = format(startOfWeek(now, { weekStartsOn: 1 }), 'yyyy-MM-dd');
	const weekDays = eachDayOfInterval({ start: startOfWeek(now, { weekStartsOn: 1 }), end: endOfWeek(now, { weekStartsOn: 1 }) });
	
	const todayTime = entries.filter(e => e.date === today).reduce((sum, e) => sum + (e.duration || 0), 0);
	const weekTime = entries.filter(e => {
		const entryDate = e.date;
		return weekDays.some(day => format(day, 'yyyy-MM-dd') === entryDate);
	}).reduce((sum, e) => sum + (e.duration || 0), 0);
	const monthTime = entries.filter(e => {
		const entryDate = new Date(e.date);
		return entryDate >= currentMonth && entryDate <= endOfMonth(now);
	}).reduce((sum, e) => sum + (e.duration || 0), 0);

	// Category time distribution
	const categoryTimeData = categories.map(cat => {
		const categoryTasks = tasks.filter(t => t.categoryId === cat.id);
		const totalTime = categoryTasks.reduce((sum, task) => sum + getTotalTimeByTask(task.id), 0);
		return {
			name: cat.name,
			color: cat.color,
			time: totalTime,
		};
	}).filter(c => c.time > 0).sort((a, b) => b.time - a.time);

	const maxCategoryTime = Math.max(...categoryTimeData.map(c => c.time), 1);

	// Daily time tracking for last 7 days
	const getDailyTimeData = () => {
		const days = [];
		for (let i = 6; i >= 0; i--) {
			const day = subDays(now, i);
			const dayStr = format(day, 'yyyy-MM-dd');
			const dayTime = entries.filter(e => e.date === dayStr).reduce((sum, e) => sum + (e.duration || 0), 0);
			days.push({
				day: format(day, 'EEE', { locale: tr }),
				date: format(day, 'd'),
				time: dayTime,
			});
		}
		return days;
	};

	const dailyTimeData = getDailyTimeData();
	const maxDailyTime = Math.max(...dailyTimeData.map(d => d.time), 1);

	return (
		<div className="relative flex min-h-screen w-full">
			<Sidebar />

			<main className="flex-1 p-8 overflow-y-auto">
				<div className="max-w-7xl mx-auto space-y-6">
					<div className="flex flex-col gap-2">
						<h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">İstatistikler</h1>
						<p className="text-stone-400 text-base font-normal leading-normal">Aktivite ve performans analiziniz.</p>
					</div>

					<div className="flex gap-2">
						<button
							onClick={() => setSelectedPeriod('week')}
							className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
								selectedPeriod === 'week'
									? 'bg-amber-500 text-white shadow-lg'
									: 'bg-[#1a1a1a] text-stone-300 hover:bg-white/10'
							}`}
						>
							Haftalık
						</button>
						<button
							onClick={() => setSelectedPeriod('month')}
							className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
								selectedPeriod === 'month'
									? 'bg-amber-500 text-white shadow-lg'
									: 'bg-[#1a1a1a] text-stone-300 hover:bg-white/10'
							}`}
						>
							Aylık
						</button>
						<button
							onClick={() => setSelectedPeriod('year')}
							className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
								selectedPeriod === 'year'
									? 'bg-amber-500 text-white shadow-lg'
									: 'bg-[#1a1a1a] text-stone-300 hover:bg-white/10'
							}`}
						>
							Yıllık
						</button>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
						<div className="glass-card-hover p-6 rounded-xl">
							<div className="flex items-center justify-between mb-4">
								<span className="material-symbols-outlined text-amber-400 text-3xl">event</span>
								<span className={`text-sm font-semibold ${monthlyEvents >= lastMonthEvents ? 'text-green-400' : 'text-red-400'}`}>
									{monthlyEvents >= lastMonthEvents ? '↑' : '↓'} {Math.abs(monthlyEvents - lastMonthEvents)}
								</span>
							</div>
							<p className="text-stone-400 text-sm mb-1">Bu Ay Etkinlik</p>
							<p className="text-white text-3xl font-bold">{monthlyEvents}</p>
						</div>

						<div className="glass-card-hover p-6 rounded-xl">
							<div className="flex items-center justify-between mb-4">
								<span className="material-symbols-outlined text-amber-400 text-3xl">checklist</span>
							</div>
							<p className="text-stone-400 text-sm mb-1">Görev Tamamlama</p>
							<p className="text-white text-3xl font-bold">{taskCompletionRate}%</p>
							<p className="text-stone-500 text-xs mt-1">{completedTasks}/{totalTasks} tamamlandı</p>
						</div>

						<div className="glass-card-hover p-6 rounded-xl">
							<div className="flex items-center justify-between mb-4">
								<span className="material-symbols-outlined text-green-400 text-3xl">schedule</span>
							</div>
							<p className="text-stone-400 text-sm mb-1">Bu Ay Toplam Zaman</p>
							<p className="text-white text-3xl font-bold">{formatTime(monthTime)}</p>
							<p className="text-stone-500 text-xs mt-1">Bugün: {formatTime(todayTime)}</p>
						</div>

						<div className="glass-card-hover p-6 rounded-xl">
							<div className="flex items-center justify-between mb-4">
								<span className="material-symbols-outlined text-blue-400 text-3xl">trending_up</span>
							</div>
							<p className="text-stone-400 text-sm mb-1">Aktif Alışkanlık</p>
							<p className="text-white text-3xl font-bold">{activeHabits}</p>
							<p className="text-stone-500 text-xs mt-1">Ortalama %{avgHabitCompletion} tamamlama</p>
						</div>
					</div>

					<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
						<div className="glass-card p-6 rounded-xl">
							<h2 className="text-white text-xl font-bold mb-6">Son 7 Gün Zaman Takibi</h2>
							<div className="space-y-4">
								{dailyTimeData.map((day, index) => (
									<div key={index} className="flex items-center gap-4">
										<div className="w-16 text-sm font-medium text-stone-300">
											<div>{day.day}</div>
											<div className="text-xs text-stone-500">{day.date}</div>
										</div>
										<div className="flex-1 flex items-center gap-2">
											<div className="flex-1 bg-stone-800 rounded-full h-8 relative overflow-hidden">
												<div
													className="bg-amber-500 h-full rounded-full transition-all flex items-center justify-end pr-2"
													style={{ width: `${(day.time / maxDailyTime) * 100}%` }}
												>
													{day.time > 0 && (
														<span className="text-white text-xs font-semibold">{formatTime(day.time)}</span>
													)}
												</div>
											</div>
										</div>
									</div>
								))}
							</div>
						</div>

						{categoryTimeData.length > 0 && (
							<div className="glass-card p-6 rounded-xl">
								<h2 className="text-white text-xl font-bold mb-6">Kategori Bazında Zaman Dağılımı</h2>
								<div className="space-y-4">
									{categoryTimeData.map((cat, index) => (
										<div key={index}>
											<div className="flex items-center justify-between mb-2">
												<div className="flex items-center gap-2">
													<div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }}></div>
													<span className="text-sm font-medium text-white">{cat.name}</span>
												</div>
												<span className="text-sm font-semibold text-amber-400">{formatTime(cat.time)}</span>
											</div>
											<div className="w-full bg-stone-800 rounded-full h-3">
												<div
													className="h-3 rounded-full transition-all"
													style={{ width: `${(cat.time / maxCategoryTime) * 100}%`, backgroundColor: cat.color }}
												></div>
											</div>
										</div>
									))}
								</div>
							</div>
						)}
					</div>

					<div className="glass-card p-6 rounded-xl">
						<h2 className="text-white text-xl font-bold mb-6">Haftalık Aktivite</h2>
						<div className="space-y-4">
							{weeklyData.map((day, index) => (
								<div key={index} className="flex items-center gap-4">
									<div className="w-16 text-sm font-medium text-stone-300">
										<div>{day.day}</div>
										<div className="text-xs text-stone-500">{day.date}</div>
									</div>
									<div className="flex-1 flex items-center gap-2">
										<div className="flex-1 bg-stone-800 rounded-full h-8 relative overflow-hidden">
											<div
												className="bg-amber-500 h-full rounded-full transition-all flex items-center justify-end pr-2"
												style={{ width: `${(day.total / maxActivity) * 100}%` }}
											>
												{day.total > 0 && (
													<span className="text-white text-xs font-semibold">{day.total}</span>
												)}
											</div>
										</div>
									</div>
									<div className="w-20 text-right text-sm text-stone-400">
										{day.events > 0 && <span className="mr-2">📅 {day.events}</span>}
										{day.meetings > 0 && <span>👥 {day.meetings}</span>}
									</div>
								</div>
							))}
						</div>
					</div>

					<div className="glass-card p-6 rounded-xl">
						<h2 className="text-white text-xl font-bold mb-6">Aylık Dağılım (Son 6 Ay)</h2>
						<div className="grid grid-cols-6 gap-4">
							{monthlyData.map((month, index) => (
								<div key={index} className="flex flex-col items-center">
									<div className="w-full bg-stone-800 rounded-lg h-48 flex items-end relative">
										<div
											className="w-full bg-amber-500 rounded-lg transition-all flex items-center justify-center"
											style={{ height: `${(month.value / maxMonthly) * 100}%` }}
										>
											{month.value > 0 && (
												<span className="text-white text-xs font-semibold">{month.value}</span>
											)}
										</div>
									</div>
									<p className="text-sm font-medium text-white mt-2">{month.name}</p>
								</div>
							))}
						</div>
					</div>

					{habitStats.length > 0 && (
						<div className="glass-card-hover p-6 rounded-xl">
							<h2 className="text-white text-xl font-bold mb-6">Alışkanlık Tamamlama Oranları</h2>
							<div className="space-y-4">
								{habitStats.map((habit, index) => (
									<div key={index}>
										<div className="flex items-center justify-between mb-2">
											<span className="text-sm font-medium text-white">{habit.name}</span>
											<span className="text-sm font-semibold text-amber-400">{habit.completionRate}%</span>
										</div>
										<div className="w-full bg-stone-800 rounded-full h-3">
											<div
												className="bg-amber-500 h-3 rounded-full transition-all"
												style={{ width: `${habit.completionRate}%` }}
											></div>
										</div>
										<p className="text-xs text-stone-500 mt-1">{habit.marks} gün tamamlandı</p>
									</div>
								))}
							</div>
						</div>
					)}
				</div>
			</main>
		</div>
	);
}

