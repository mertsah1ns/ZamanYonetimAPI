import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { addMonths, eachDayOfInterval, endOfMonth, format, getDay, isSameMonth, startOfMonth } from 'date-fns';
import { tr } from 'date-fns/locale';
import { useCalendarStore } from '../zustand/calendarStore';
import { useMeetingsStore } from '../zustand/meetingsStore';
import { useTasksStore } from '../zustand/tasksStore';
import { EventModal } from './EventModal';

export function AppLayout(): React.ReactElement {
	const { currentMonth, setMonth, addEvent, fetchEvents } = useCalendarStore();
	const { meetings, fetchMeetings } = useMeetingsStore();
	const { tasks, toggleTask, addTask, fetchTasks } = useTasksStore();

	React.useEffect(() => {
		fetchEvents();
		fetchMeetings();
		fetchTasks();
	}, [fetchEvents, fetchMeetings, fetchTasks]);

	const start = startOfMonth(currentMonth);
	const end = endOfMonth(currentMonth);
	const days = eachDayOfInterval({ start, end });
	const leadingEmpty = (getDay(start) + 6) % 7;

	const upcoming = React.useMemo(() => {
		return meetings
			.filter(m => new Date(m.datetime) >= new Date())
			.sort((a,b)=> new Date(a.datetime).getTime() - new Date(b.datetime).getTime())
			.slice(0, 3);
	}, [meetings]);

	const [modalOpen, setModalOpen] = React.useState(false);
	const [modalDate, setModalDate] = React.useState<Date | undefined>();
	
	function quickAddEvent(date: Date) {
		setModalDate(date);
		setModalOpen(true);
	}
	
	async function createQuickTask() {
		try {
			await addTask('Yeni görev');
		} catch (err) {
			console.error('Görev eklenirken hata:', err);
		}
	}

	return (
		<div className="min-h-screen bg-background dark:bg-dark-background">
			{/* Header */}
			<header className="glass border-b border-border/20 dark:border-dark-border/20 sticky top-0 z-50">
				<div className="px-6 py-4">
					<div className="flex items-center justify-between">
						<div className="flex items-center gap-4">
							<div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-primary-dark dark:from-dark-primary dark:to-dark-primary-dark flex items-center justify-center shadow-lg">
								<span className="material-symbols-outlined text-white text-2xl">event</span>
							</div>
							<div>
								<h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary-dark dark:from-dark-primary dark:to-dark-primary-dark bg-clip-text text-transparent">
									Zaman Yönetimi
								</h1>
								<p className="text-sm text-text-secondary dark:text-dark-text-secondary">
									Kişisel takvim ve görev yöneticisi
								</p>
							</div>
						</div>
						<div className="flex items-center gap-4">
							<nav className="hidden md:flex items-center gap-2">
								<NavItem to="/">Takvim</NavItem>
								<NavItem to="/notlar">Notlar</NavItem>
								<NavItem to="/alisqanliklar">Alışkanlıklar</NavItem>
								<NavItem to="/toplantilar">Toplantılar</NavItem>
							</nav>
						</div>
					</div>
				</div>
			</header>

			{/* Main Content */}
			<div className="flex min-h-[calc(100vh-80px)]">
				{/* Left Sidebar - Mini Calendar */}
				<aside className="w-80 bg-surface dark:bg-dark-surface border-r border-border dark:border-dark-border animate-slide-in-left">
					<div className="p-6 space-y-6">
						{/* Quick Add Button */}
						<button 
							className="btn-primary w-full flex items-center justify-center gap-3" 
							onClick={() => quickAddEvent(new Date())}
						>
							<span className="material-symbols-outlined">add</span>
							<span>Yeni Etkinlik</span>
						</button>

						{/* Mini Calendar */}
						<div className="card p-4">
							<div className="flex items-center justify-between mb-4">
								<button 
									className="btn-ghost p-2" 
									onClick={() => setMonth(addMonths(currentMonth, -1))}
								>
									<span className="material-symbols-outlined">chevron_left</span>
								</button>
								<h3 className="font-semibold text-text-primary dark:text-dark-text-primary">
									{format(currentMonth, 'MMMM yyyy', { locale: tr })}
								</h3>
								<button 
									className="btn-ghost p-2" 
									onClick={() => setMonth(addMonths(currentMonth, 1))}
								>
									<span className="material-symbols-outlined">chevron_right</span>
								</button>
							</div>
							
							<div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-text-secondary dark:text-dark-text-secondary mb-2">
								{['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'].map(d => (
									<div key={d} className="py-2">{d}</div>
								))}
							</div>
							
							<div className="grid grid-cols-7 gap-1">
								{Array.from({ length: leadingEmpty }).map((_, i) => (
									<div key={`empty-${i}`} className="h-8" />
								))}
								{days.map((day) => (
									<button
										key={day.toISOString()}
										onClick={() => quickAddEvent(day)}
										className={`h-8 w-8 rounded-lg text-sm font-medium transition-all duration-200 hover:scale-110 ${
											isSameMonth(day, currentMonth) 
												? 'text-text-primary dark:text-dark-text-primary hover:bg-primary-light dark:hover:bg-dark-primary-light' 
												: 'text-text-tertiary dark:text-dark-text-tertiary hover:bg-surface-hover dark:hover:bg-dark-surface-hover'
										}`}
									>
										{format(day, 'd')}
									</button>
								))}
							</div>
						</div>

						{/* Upcoming Events */}
						<div className="space-y-3">
							<h4 className="font-semibold text-text-primary dark:text-dark-text-primary flex items-center gap-2">
								<span className="material-symbols-outlined text-primary dark:text-dark-primary">schedule</span>
								Yaklaşan Etkinlikler
							</h4>
							<div className="space-y-2">
								{upcoming.length === 0 ? (
									<div className="text-center py-6 text-text-secondary dark:text-dark-text-secondary">
										<span className="material-symbols-outlined text-4xl mb-2 block">event_available</span>
										<p className="text-sm">Yaklaşan etkinlik yok</p>
									</div>
								) : (
									upcoming.map((m) => (
										<div key={m.id} className="card p-3 hover:shadow-md transition-all duration-200">
											<div className="flex items-start gap-3">
												<div className="w-2 h-2 rounded-full bg-success mt-2 flex-shrink-0"></div>
												<div className="flex-1 min-w-0">
													<p className="font-medium text-text-primary dark:text-dark-text-primary text-sm truncate">
														{m.title}
													</p>
													<p className="text-xs text-text-secondary dark:text-dark-text-secondary">
														{format(new Date(m.datetime), 'dd MMM, HH:mm')}
													</p>
												</div>
											</div>
										</div>
									))
								)}
							</div>
						</div>
					</div>
				</aside>

				{/* Main Content Area */}
				<main className="flex-1 flex flex-col">
					<div className="flex-1 p-6">
						<Outlet />
					</div>
				</main>

				{/* Right Sidebar - Tasks */}
				<aside className="w-80 bg-surface dark:bg-dark-surface border-l border-border dark:border-dark-border animate-slide-in-right">
					<div className="p-6 space-y-6">
						{/* Tasks Header */}
						<div className="flex items-center justify-between">
							<h3 className="text-xl font-bold text-text-primary dark:text-dark-text-primary flex items-center gap-2">
								<span className="material-symbols-outlined text-primary dark:text-dark-primary">task_alt</span>
								Görevler
							</h3>
							<button 
								className="btn-primary p-2" 
								onClick={createQuickTask} 
								title="Hızlı görev ekle"
							>
								<span className="material-symbols-outlined">add</span>
							</button>
						</div>

						{/* Search and Filter */}
						<div className="space-y-3">
							<div className="relative">
								<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary dark:text-dark-text-secondary">
									search
								</span>
								<input 
									className="input pl-10" 
									placeholder="Görevlerde ara..." 
									type="text" 
								/>
							</div>
							<button className="btn-secondary w-full flex items-center justify-center gap-2">
								<span className="material-symbols-outlined">filter_list</span>
								<span>Filtrele</span>
							</button>
						</div>

						{/* Tasks List */}
						<div className="flex-1 space-y-3">
							{tasks.length === 0 ? (
								<div className="text-center py-8">
									<span className="material-symbols-outlined text-text-tertiary dark:text-dark-text-tertiary text-4xl mb-2 block">
										task_alt
									</span>
									<p className="text-text-secondary dark:text-dark-text-secondary text-sm">
										Henüz görev yok
									</p>
									<button 
										className="btn-ghost mt-2 text-primary dark:text-dark-primary"
										onClick={createQuickTask}
									>
										İlk görevi ekle
									</button>
								</div>
							) : (
								tasks.map(t => (
									<div key={t.id} className="card p-4 hover:shadow-md transition-all duration-200 group">
										<div className="flex items-start gap-3">
											<input 
												checked={t.completed} 
												onChange={async () => {
													try {
														await toggleTask(t.id);
													} catch (err) {
														console.error('Görev güncellenirken hata:', err);
													}
												}} 
												className="mt-1 h-5 w-5 rounded text-primary dark:text-dark-primary focus:ring-primary dark:focus:ring-dark-primary bg-surface dark:bg-dark-surface border-border dark:border-dark-border" 
												type="checkbox" 
											/>
											<div className="flex-1 min-w-0">
												<p className={`font-medium transition-all duration-200 ${
													t.completed 
														? 'text-text-secondary dark:text-dark-text-secondary line-through' 
														: 'text-text-primary dark:text-dark-text-primary'
												}`}>
													{t.title}
												</p>
												{t.dueDate && (
													<p className="text-xs text-text-secondary dark:text-dark-text-secondary mt-1 flex items-center gap-1">
														<span className="material-symbols-outlined text-xs">schedule</span>
														{t.dueDate}
													</p>
												)}
											</div>
											<button className="opacity-0 group-hover:opacity-100 btn-ghost p-2 transition-all duration-200">
												<span className="material-symbols-outlined">edit</span>
											</button>
										</div>
									</div>
								))
							)}
						</div>
					</div>
				</aside>
			</div>

			{/* Event Modal */}
			<EventModal
				open={modalOpen}
				defaultDate={modalDate}
				onClose={() => setModalOpen(false)}
				onSubmit={async (title, datetimeISO) => {
					try {
						await addEvent(datetimeISO, title);
						setModalOpen(false);
					} catch (err) {
						console.error('Etkinlik eklenirken hata:', err);
					}
				}}
			/>
		</div>
	);
}

function NavItem({ to, children }: { to: string; children: React.ReactNode }): React.ReactElement {
	return (
		<NavLink
			to={to}
			className={({ isActive }) =>
				`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
					isActive 
						? 'bg-gradient-to-r from-primary to-primary-dark dark:from-dark-primary dark:to-dark-primary-dark text-white shadow-lg' 
						: 'text-text-primary dark:text-dark-text-primary hover:bg-primary-light dark:hover:bg-dark-primary-light hover:text-primary dark:hover:text-dark-primary'
				}`
			}
		>
			{children}
		</NavLink>
	);
}