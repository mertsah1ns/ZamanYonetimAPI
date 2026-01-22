import React from 'react';
import { addMonths, addWeeks, addDays, eachDayOfInterval, endOfMonth, endOfWeek, format, getDay, isSameDay, startOfMonth, startOfWeek } from 'date-fns';
import { tr } from 'date-fns/locale';
import { useMeetingsStore } from '../zustand/meetingsStore';
import { useCalendarStore } from '../zustand/calendarStore';
import { useNotesStore } from '../zustand/notesStore';
import { useTasksStore } from '../zustand/tasksStore';
import { useAuthStore } from '../zustand/authStore';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';

const EVENT_COLORS = [
	'bg-gradient-to-r from-stone-500 to-stone-600',
	'bg-gradient-to-r from-purple-500 to-purple-600',
	'bg-gradient-to-r from-pink-500 to-pink-600',
	'bg-gradient-to-r from-orange-500 to-orange-600',
	'bg-gradient-to-r from-green-500 to-green-600',
	'bg-gradient-to-r from-blue-500 to-blue-600',
	'bg-gradient-to-r from-rose-500 to-rose-600',
] as const;

const WEEK_DAYS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
const VIEWS = ['Aylık', 'Haftalık', 'Günlük'] as const;
const FILTERS = ['all', 'today', 'upcoming'] as const;

const getEventColor = (index: number) => EVENT_COLORS[index % EVENT_COLORS.length];

export function CalendarDashboardPage(): React.ReactElement {
	const { currentMonth, setMonth, fetchEvents, events } = useCalendarStore();
	const { meetings, fetchMeetings } = useMeetingsStore();
	const { notes, fetchNotes } = useNotesStore();
	const { tasks, fetchTasks } = useTasksStore();
	const { user } = useAuthStore();
	const navigate = useNavigate();

	React.useEffect(() => {
		fetchEvents();
		fetchMeetings();
		fetchNotes();
		fetchTasks();
	}, [fetchEvents, fetchMeetings, fetchNotes, fetchTasks]);

	const start = startOfMonth(currentMonth);
	const end = endOfMonth(currentMonth);
	const days = eachDayOfInterval({ start, end });
	const leadingEmpty = (getDay(start) + 6) % 7;

	const [view, setView] = React.useState<typeof VIEWS[number]>('Aylık');
	const [currentWeek, setCurrentWeek] = React.useState(new Date());
	const [currentDay, setCurrentDay] = React.useState(new Date());
	const [selectedFilter, setSelectedFilter] = React.useState<typeof FILTERS[number]>('all');

	const now = React.useMemo(() => new Date(), []);
	const todayEventsCount = React.useMemo(() => events.filter(e => isSameDay(new Date(e.date), now)).length, [events, now]);
	const upcomingEventsCount = React.useMemo(() => events.filter(e => new Date(e.date) > now).length, [events, now]);
	const completedTasksCount = React.useMemo(() => tasks.filter(t => t.completed).length, [tasks]);

	const filteredEvents = React.useMemo(() => {
		if (selectedFilter === 'today') return events.filter(e => isSameDay(new Date(e.date), now));
		if (selectedFilter === 'upcoming') return events.filter(e => new Date(e.date) >= now);
		return events;
	}, [events, selectedFilter, now]);

	const upcoming = React.useMemo(() => 
		meetings
			.filter(m => new Date(m.datetime) >= now)
			.sort((a, b) => new Date(a.datetime).getTime() - new Date(b.datetime).getTime())
			.slice(0, 5),
		[meetings, now]
	);

	const quickAddEvent = (date: Date) => navigate(`/etkinlik/yeni?date=${date.toISOString().split('T')[0]}`);
	const getEventsForDay = (day: Date) => filteredEvents.filter(e => isSameDay(new Date(e.date), day));
	const getWeekDays = () => {
		const weekStart = startOfWeek(currentWeek, { weekStartsOn: 1 });
		return eachDayOfInterval({ start: weekStart, end: endOfWeek(weekStart, { weekStartsOn: 1 }) });
	};
	const getDayEvents = () => events.filter(e => isSameDay(new Date(e.date), currentDay));

	const formatUpcomingEvent = (datetime: string) => {
		const date = new Date(datetime);
		const today = new Date(now);
		today.setHours(0, 0, 0, 0);
		const tomorrow = new Date(today);
		tomorrow.setDate(tomorrow.getDate() + 1);
		const eventDate = new Date(date);
		eventDate.setHours(0, 0, 0, 0);
		return eventDate.getTime() === tomorrow.getTime()
			? { label: 'YARIN', day: format(date, 'd'), month: format(date, 'MMM', { locale: tr }) }
			: { label: format(date, 'MMM', { locale: tr }), day: format(date, 'd'), month: format(date, 'MMM', { locale: tr }) };
	};

	const stats = [
		{ icon: 'event', label: 'Toplam Etkinlik', value: events.length, color: 'text-amber-400' },
		{ icon: 'today', label: 'Bugünkü Etkinlik', value: todayEventsCount, color: 'text-amber-300' },
		{ icon: 'alarm', label: 'Yaklaşan Etkinlik', value: upcomingEventsCount, color: 'text-amber-500' },
		{ icon: 'check_circle', label: 'Tamamlanan Görev', value: `${completedTasksCount}/${tasks.length}`, color: 'text-amber-400' },
	];

	return (
		<div className="relative flex min-h-screen w-full">
			<Sidebar />
			<main className="flex-1 p-8 grid grid-cols-1 lg:grid-cols-3 gap-8 overflow-y-auto">
				<div className="lg:col-span-2 flex flex-col gap-6 p-6">
					<div className="flex flex-wrap justify-between items-start gap-4">
						<div className="flex flex-col gap-2">
							<h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">
								Merhaba, {user?.name?.split(' ')[0] || 'Kullanıcı'} 👋
							</h1>
							<p className="text-stone-400 text-base font-normal leading-normal">
								{format(now, 'EEEE, d MMMM yyyy', { locale: tr })}
							</p>
						</div>
						<button
							onClick={() => navigate('/etkinlik/yeni')}
							className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary/90 font-semibold shadow-lg hover:shadow-xl transition-all"
						>
							<span className="material-symbols-outlined">add</span>
							Yeni Etkinlik
						</button>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
						{stats.map((stat) => (
							<div key={stat.label} className="glass-card-hover p-6 rounded-xl">
								<div className="flex items-center justify-between mb-2">
									<div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
										<span className={`material-symbols-outlined text-2xl ${stat.color}`}>{stat.icon}</span>
									</div>
									<span className="text-2xl font-black text-white">{stat.value}</span>
								</div>
								<p className="text-sm font-medium text-stone-400">{stat.label}</p>
							</div>
						))}
					</div>

					<div className="glass-card p-4 rounded-xl flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
						<div>
							<p className="text-sm font-medium text-stone-400">Takvim Filtresi</p>
							<h3 className="text-base font-semibold text-white">Etkinlikleri süz</h3>
						</div>
						<div className="flex flex-wrap gap-2">
							{[
								{ value: 'all', label: `Tümü (${events.length})` },
								{ value: 'today', label: `Bugün (${todayEventsCount})` },
								{ value: 'upcoming', label: `Yaklaşan (${upcomingEventsCount})` },
							].map((filter) => (
								<button
									key={filter.value}
									onClick={() => setSelectedFilter(filter.value as typeof selectedFilter)}
									className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
										selectedFilter === filter.value
											? 'bg-primary text-white shadow-lg'
											: 'bg-[#1a1a1a] text-stone-300 hover:bg-white/10'
									}`}
								>
									{filter.label}
								</button>
							))}
						</div>
					</div>

					<div className="flex h-12 w-full lg:w-auto items-center justify-center rounded-xl bg-[#1f1f1f] border border-stone-800 p-1.5 shadow-sm">
						{VIEWS.map((v) => (
							<label
								key={v}
								className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-4 has-[:checked]:bg-amber-500 has-[:checked]:text-white has-[:checked]:shadow-md transition-all text-amber-300 has-[:checked]:text-white text-sm font-semibold"
							>
								<span className="material-symbols-outlined text-base mr-2">
									{v === 'Aylık' ? 'calendar_month' : v === 'Haftalık' ? 'view_week' : 'today'}
								</span>
								<span className="truncate">{v}</span>
								<input
									checked={view === v}
									onChange={() => {
										setView(v);
										if (v === 'Haftalık') setCurrentWeek(new Date());
										if (v === 'Günlük') setCurrentDay(new Date());
									}}
									className="invisible w-0"
									name="calendarView"
									type="radio"
									value={v}
								/>
							</label>
						))}
					</div>

					{view === 'Aylık' && (
						<div className="flex flex-col gap-2 bg-[#1f1f1f] border border-stone-800 p-6 rounded-2xl shadow-sm">
							<div className="flex items-center justify-between mb-4">
								<button className="p-2 rounded-xl hover:bg-amber-500/10 transition-colors" onClick={() => setMonth(addMonths(currentMonth, -1))}>
									<span className="material-symbols-outlined text-amber-400">chevron_left</span>
								</button>
								<p className="text-white text-xl font-bold flex-1 text-center">{format(currentMonth, 'LLLL yyyy', { locale: tr })}</p>
								<button className="p-2 rounded-xl hover:bg-amber-500/10 transition-colors" onClick={() => setMonth(addMonths(currentMonth, 1))}>
									<span className="material-symbols-outlined text-amber-400">chevron_right</span>
								</button>
							</div>
							<div className="grid grid-cols-7 gap-2">
								{WEEK_DAYS.map((day) => (
									<div key={day} className="text-center text-sm font-bold text-stone-400 py-2">
										{day}
									</div>
								))}
								{Array.from({ length: leadingEmpty }).map((_, i) => {
									const prevMonth = addMonths(currentMonth, -1);
									const prevEnd = endOfMonth(prevMonth);
									const dayNum = prevEnd.getDate() - leadingEmpty + i + 1;
									return (
										<button key={`empty-${i}`} className="h-24 w-full bg-[#1f1f1f] text-stone-600 text-sm font-medium rounded-xl hover:bg-white/5 transition-colors p-2">
											{dayNum}
										</button>
									);
								})}
								{days.map((day) => {
									const dayEvents = getEventsForDay(day);
									const isToday = isSameDay(day, now);
									return (
										<button
											key={day.toISOString()}
											onClick={() => quickAddEvent(day)}
											className={`h-24 w-full text-sm font-semibold rounded-xl hover:bg-white/10 text-left p-2 flex flex-col transition-all ${
												isToday
													? 'bg-gradient-to-br from-primary to-primary/80 text-white shadow-lg scale-105'
													: 'bg-[#1f1f1f] text-white'
											}`}
										>
											<span className="text-white font-bold">{format(day, 'd')}</span>
											<div className="flex flex-col gap-0.5 mt-1">
												{dayEvents.slice(0, 2).map((event, idx) => (
													<span
														key={event.id}
														onClick={(e) => {
															e.stopPropagation();
															navigate(`/etkinlik/${event.id}`);
														}}
														className={`text-[10px] text-white rounded px-1.5 py-0.5 truncate ${getEventColor(idx)} shadow-sm hover:opacity-90 transition`}
													>
														{event.title}
													</span>
												))}
												{dayEvents.length > 2 && (
													<span className={`text-[10px] ${isToday ? 'text-white/80' : 'text-stone-500'}`}>
														+{dayEvents.length - 2} daha
													</span>
												)}
											</div>
										</button>
									);
								})}
							</div>
						</div>
					)}

					{view === 'Haftalık' && (
						<div className="flex flex-col gap-0.5 bg-[#1f1f1f] border border-stone-800 p-4 rounded-xl shadow-sm">
							<div className="flex items-center p-1 justify-between">
								<button className="p-2 rounded-full hover:bg-amber-500/10" onClick={() => setCurrentWeek(addWeeks(currentWeek, -1))}>
									<span className="material-symbols-outlined text-amber-400">chevron_left</span>
								</button>
								<p className="text-white text-base font-bold flex-1 text-center">
									{format(startOfWeek(currentWeek, { weekStartsOn: 1 }), 'd MMMM', { locale: tr })} -{' '}
									{format(endOfWeek(currentWeek, { weekStartsOn: 1 }), 'd MMMM yyyy', { locale: tr })}
								</p>
								<button className="p-2 rounded-full hover:bg-amber-500/10" onClick={() => setCurrentWeek(addWeeks(currentWeek, 1))}>
									<span className="material-symbols-outlined text-amber-400">chevron_right</span>
								</button>
							</div>
							<div className="grid grid-cols-7 gap-1">
								{getWeekDays().map((day) => {
									const dayEvents = getEventsForDay(day);
									const isToday = isSameDay(day, now);
									return (
										<div key={day.toISOString()} className="flex flex-col">
											<div className={`text-center text-sm font-bold py-2 ${isToday ? 'bg-primary text-white rounded-t-lg' : 'text-white'}`}>
												<p className="text-xs text-stone-400">{format(day, 'EEE', { locale: tr })}</p>
												<p className="text-lg text-white">{format(day, 'd')}</p>
											</div>
											<div className="flex-1 min-h-[120px] bg-[#1f1f1f] border border-stone-800 rounded-b-lg p-2">
												{dayEvents.map((event, idx) => (
													<button
														key={event.id}
														onClick={() => navigate(`/etkinlik/${event.id}`)}
														className={`w-full text-left text-xs text-white rounded px-2 py-1 mb-1 truncate ${getEventColor(idx)} hover:opacity-90 transition`}
													>
														{event.title}
													</button>
												))}
												{dayEvents.length === 0 && (
													<button onClick={() => quickAddEvent(day)} className="w-full text-center text-xs text-stone-400 hover:text-amber-400 py-2">
														+ Etkinlik Ekle
													</button>
												)}
											</div>
										</div>
									);
								})}
							</div>
						</div>
					)}

					{view === 'Günlük' && (
						<div className="flex flex-col gap-0.5 bg-[#1f1f1f] border border-stone-800 p-4 rounded-xl shadow-sm">
							<div className="flex items-center p-1 justify-between">
								<button className="p-2 rounded-full hover:bg-amber-500/10" onClick={() => setCurrentDay(addDays(currentDay, -1))}>
									<span className="material-symbols-outlined text-amber-400">chevron_left</span>
								</button>
								<p className="text-white text-base font-bold flex-1 text-center">
									{format(currentDay, 'd MMMM yyyy, EEEE', { locale: tr })}
								</p>
								<button className="p-2 rounded-full hover:bg-amber-500/10" onClick={() => setCurrentDay(addDays(currentDay, 1))}>
									<span className="material-symbols-outlined text-amber-400">chevron_right</span>
								</button>
							</div>
							<div className="mt-4 space-y-3">
								{getDayEvents().length === 0 ? (
									<div className="text-center py-12">
										<p className="text-stone-400 mb-4">Bu gün için etkinlik yok</p>
										<button onClick={() => quickAddEvent(currentDay)} className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 font-semibold">
											Etkinlik Ekle
										</button>
									</div>
								) : (
									getDayEvents().map((event) => {
										const eventDate = new Date(event.date);
										return (
											<div key={event.id} onClick={() => navigate(`/etkinlik/${event.id}`)} className="glass-card-sm p-4 rounded-xl cursor-pointer">
												<div className="flex items-start gap-4">
													<div className="flex flex-col items-center justify-center p-3 rounded-lg bg-amber-500/20 text-amber-300 shrink-0">
														<span className="text-xs font-bold">{format(eventDate, 'HH:mm')}</span>
													</div>
													<div className="flex-1">
														<h3 className="text-lg font-bold text-white mb-1">{event.title}</h3>
														<p className="text-sm text-stone-400">
															{format(eventDate, 'HH:mm')} - {format(new Date(eventDate.getTime() + 90 * 60000), 'HH:mm')}
														</p>
													</div>
												</div>
											</div>
										);
									})
								)}
							</div>
						</div>
					)}
				</div>

				<div className="lg:col-span-1 flex flex-col gap-6">
					<div className="relative">
						<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-amber-400 z-10">search</span>
						<input
							className="w-full h-12 pl-12 pr-4 rounded-xl bg-[#1f1f1f] border border-stone-800 text-white placeholder:text-amber-400/60 shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
							placeholder="Etkinlik ve notlarda ara..."
							type="text"
						/>
					</div>

					<div className="glass-card rounded-2xl p-6">
						<div className="flex items-center justify-between mb-4">
							<h3 className="text-white text-xl font-bold">Yaklaşan Etkinlikler</h3>
							<div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
								<span className="material-symbols-outlined text-amber-400 text-lg">event</span>
							</div>
						</div>
						<div className="flex flex-col gap-3">
							{upcoming.length === 0 ? (
								<div className="text-center py-8">
									<span className="material-symbols-outlined text-amber-400/40 text-5xl mb-2">event_busy</span>
									<p className="text-stone-400 text-sm">Yaklaşan etkinlik yok</p>
								</div>
							) : (
								upcoming.map((m) => {
									const formatted = formatUpcomingEvent(m.datetime);
									const date = new Date(m.datetime);
									return (
										<button key={m.id} onClick={() => navigate(`/etkinlik/${m.id}`)} className="flex items-center gap-4 glass-card-sm p-4 rounded-xl">
											<div
												className={`flex flex-col items-center justify-center p-3 rounded-xl w-16 shrink-0 shadow-sm ${
													formatted.label === 'YARIN'
														? 'bg-primary/90 text-white border border-primary/50'
														: 'bg-[#1f1f1f]/80 text-white border border-stone-800/50'
												}`}
											>
												<span className="text-[10px] font-bold uppercase">{formatted.label}</span>
												<span className="text-2xl font-black">{formatted.day}</span>
											</div>
											<div className="flex-1 text-left">
												<p className="font-bold text-white mb-1">{m.title}</p>
												<p className="text-sm text-stone-400 flex items-center gap-1">
													<span className="material-symbols-outlined text-xs text-amber-400">schedule</span>
													{format(date, 'HH:mm')} - {format(new Date(date.getTime() + 90 * 60000), 'HH:mm')}
												</p>
											</div>
										</button>
									);
								})
							)}
						</div>
					</div>

					<div className="glass-card rounded-2xl p-6">
						<div className="flex items-center justify-between mb-4">
							<h3 className="text-white text-xl font-bold">Hızlı Notlar</h3>
							<div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
								<span className="material-symbols-outlined text-amber-400">note</span>
							</div>
						</div>
						<div className="flex flex-col gap-3">
							{notes.slice(0, 3).map((note) => {
								const lines = note.text.split('\n');
								const title = lines[0] || 'Not';
								const content = lines.slice(1).join('\n') || lines[0] || '';
								return (
									<button key={note.id} onClick={() => navigate('/notlar')} className="glass-card-sm p-4 rounded-xl text-left">
										<h4 className="font-bold text-white mb-2 flex items-center gap-2">
											<span className="material-symbols-outlined text-amber-400 text-sm">sticky_note_2</span>
											{title}
										</h4>
										<p className="text-sm text-stone-300 line-clamp-2">{content}</p>
									</button>
								);
							})}
							{notes.length === 0 && (
								<div className="text-center py-8">
									<span className="material-symbols-outlined text-amber-400/40 text-5xl mb-2">note_add</span>
									<p className="text-stone-400 text-sm">Henüz not yok</p>
								</div>
							)}
							{notes.length > 0 && (
								<button
									className="w-full text-center py-3 text-sm font-semibold text-primary hover:bg-primary/10 rounded-xl transition-colors mt-2"
									onClick={() => navigate('/notlar')}
								>
									Tüm Notları Gör →
								</button>
							)}
						</div>
					</div>

					<div className="glass-card rounded-2xl p-6">
						<h3 className="text-white text-lg font-bold mb-4">Hızlı Erişim</h3>
						<div className="grid grid-cols-2 gap-3">
							{[
								{ path: '/gorevler', icon: 'checklist', label: 'Görevler' },
								{ path: '/istatistikler', icon: 'analytics', label: 'İstatistikler' },
							].map((action) => (
								<button key={action.path} onClick={() => navigate(action.path)} className="flex flex-col items-center gap-2 p-4 glass-card-sm rounded-xl">
									<div className="w-12 h-12 rounded-lg bg-amber-500/20 flex items-center justify-center">
										<span className="material-symbols-outlined text-amber-400 text-2xl">{action.icon}</span>
									</div>
									<span className="text-xs font-semibold text-stone-300">{action.label}</span>
								</button>
							))}
						</div>
					</div>
				</div>
			</main>
		</div>
	);
}
