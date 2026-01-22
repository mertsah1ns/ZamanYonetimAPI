import React from 'react';
import { useNavigate } from 'react-router-dom';
import { addMonths, eachDayOfInterval, endOfMonth, format, getDay, isSameDay, isSameMonth, startOfMonth } from 'date-fns';
import { tr } from 'date-fns/locale';
import { useCalendarStore } from '../zustand/calendarStore';
import { useTasksStore } from '../zustand/tasksStore';
import { Sidebar } from '../components/Sidebar';

export function CalendarPage(): React.ReactElement {
	const navigate = useNavigate();
	const { currentMonth, events, loading, error, fetchEvents, addEvent, setMonth } = useCalendarStore();
	const { tasks, fetchTasks } = useTasksStore();

	React.useEffect(() => {
		fetchEvents();
		fetchTasks();
	}, [fetchEvents, fetchTasks]);
	
	const start = startOfMonth(currentMonth);
	const end = endOfMonth(currentMonth);
	const days = eachDayOfInterval({ start, end });
	const leadingEmpty = (getDay(start) + 6) % 7;
	
	// Monthly tasks progress calculation
	const currentMonthTasks = tasks.filter(t => {
		if (!t.dueDate) return false;
		const taskDate = new Date(t.dueDate);
		return isSameMonth(taskDate, currentMonth);
	});
	const completedTasks = currentMonthTasks.filter(t => t.completed).length;
	const monthlyProgress = currentMonthTasks.length > 0 
		? Math.round((completedTasks / currentMonthTasks.length) * 100) 
		: 0;

	if (loading && events.length === 0) {
		return <div className="text-center py-8">Yükleniyor...</div>;
	}

	return (
		<div className="relative flex min-h-screen w-full">
			<Sidebar />

			{/* Main Content */}
			<main className="flex-1 p-8 overflow-y-auto">
				<div className="max-w-7xl mx-auto space-y-6">
					{error && (
						<div className="rounded-xl border-2 border-red-200 dark:border-red-800 p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm flex items-center gap-2">
							<span className="material-symbols-outlined text-lg">error</span>
							{error}
						</div>
					)}
					{/* Header */}
					<div className="flex flex-wrap items-center justify-between gap-4">
						<div className="flex flex-col gap-2">
							<h1 className="text-stone-900 dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">
								Takvim
							</h1>
							<p className="text-stone-500 dark:text-stone-400 text-base font-normal leading-normal">
								Etkinliklerinizi görüntüleyin ve yönetin
							</p>
						</div>
						
						<button
							onClick={() => navigate('/etkinlik/yeni')}
							className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary/90 font-semibold shadow-lg hover:shadow-xl transition-all"
						>
							<span className="material-symbols-outlined text-sm">add</span>
							Yeni Etkinlik
						</button>
					</div>

					{/* Modern Calendar Design */}
					<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
						{/* Calendar Main */}
						<div className="lg:col-span-3">
							<div className="glass-card rounded-2xl overflow-hidden">
								{/* Calendar Header */}
								<div className="bg-gradient-to-r from-primary/10 to-primary/5 dark:from-primary/20 dark:to-primary/10 p-6 border-b border-stone-200 dark:border-stone-800">
									<div className="flex items-center justify-between">
										<div className="flex items-center gap-4">
											<button 
												className="w-10 h-10 rounded-xl bg-white dark:bg-[#1f1f1f] hover:bg-stone-50 dark:hover:bg-[#1a1a1a] text-stone-700 dark:text-stone-300 transition-all shadow-sm flex items-center justify-center" 
												onClick={() => setMonth(addMonths(currentMonth, -1))}
											>
												<span className="material-symbols-outlined text-lg">chevron_left</span>
											</button>
											<h2 className="text-2xl font-black text-stone-900 dark:text-white min-w-[220px] text-center">
												{format(currentMonth, 'MMMM yyyy', { locale: tr })}
											</h2>
											<button 
												className="w-10 h-10 rounded-xl bg-white dark:bg-[#1f1f1f] hover:bg-stone-50 dark:hover:bg-[#1a1a1a] text-stone-700 dark:text-stone-300 transition-all shadow-sm flex items-center justify-center" 
												onClick={() => setMonth(addMonths(currentMonth, 1))}
											>
												<span className="material-symbols-outlined text-lg">chevron_right</span>
											</button>
										</div>
										<button
											onClick={() => navigate('/etkinlik/yeni')}
											className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary/90 font-semibold shadow-lg transition-all"
										>
											<span className="material-symbols-outlined text-sm">add</span>
											Etkinlik Ekle
										</button>
									</div>
								</div>

								{/* Week Headers */}
								<div className="grid grid-cols-7 bg-stone-50 dark:bg-[#1f1f1f] border-b border-stone-200 dark:border-stone-800">
									{['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'].map(d => (
										<div key={d} className="text-center py-4 text-sm font-bold text-stone-600 dark:text-stone-400 uppercase tracking-wider border-r border-stone-200 dark:border-stone-800 last:border-r-0">
											{d}
										</div>
									))}
								</div>

								{/* Calendar Days */}
								<div className="grid grid-cols-7 divide-x divide-y divide-stone-200 dark:divide-stone-800">
									{Array.from({ length: leadingEmpty }).map((_, i) => {
										const prevMonth = addMonths(currentMonth, -1);
										const prevEnd = endOfMonth(prevMonth);
										const dayNum = prevEnd.getDate() - leadingEmpty + i + 1;
										return (
											<div key={`empty-${i}`} className="h-32 bg-stone-50/50 dark:bg-[#1f1f1f]/30 p-3 flex flex-col">
												<span className="text-sm text-stone-300 dark:text-stone-700 font-medium">{dayNum}</span>
											</div>
										);
									})}
									{days.map(day => (
										<DayCell 
											key={day.toISOString()} 
											date={day} 
											isCurrentMonth={isSameMonth(day, currentMonth)} 
											events={events.filter(e => isSameDay(new Date(e.date), day))} 
											onAdd={async (title) => {
												try {
													await addEvent(day.toISOString(), title);
												} catch (err) {
													console.error('Etkinlik eklenirken hata:', err);
												}
											}}
											onEventClick={(eventId) => navigate(`/etkinlik/${eventId}`)}
										/>
									))}
								</div>
							</div>
						</div>

						{/* Sidebar - Stats & Upcoming Events */}
						<div className="lg:col-span-1 space-y-6">
							{/* Monthly Progress */}
							<div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-6 text-white shadow-xl">
								<div className="flex items-center gap-3 mb-4">
									<div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
										<span className="material-symbols-outlined text-2xl">task_alt</span>
									</div>
									<div>
										<p className="text-sm font-medium opacity-90">Aylık Görevler</p>
										<p className="text-2xl font-black">{monthlyProgress}%</p>
									</div>
								</div>
								<div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
									<div 
										className="h-full bg-white rounded-full transition-all duration-500"
										style={{ width: `${monthlyProgress}%` }}
									></div>
								</div>
							</div>

							{/* Upcoming Events */}
							<div className="glass-card rounded-2xl p-6">
								<h3 className="text-lg font-bold text-stone-900 dark:text-white mb-4 flex items-center gap-2">
									<span className="material-symbols-outlined text-primary">schedule</span>
									Yaklaşan Etkinlikler
								</h3>
								<div className="space-y-3 max-h-96 overflow-y-auto">
									{events
										.filter(e => new Date(e.date) >= new Date())
										.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
										.slice(0, 5)
										.map(event => (
											<button
												key={event.id}
												onClick={() => navigate(`/etkinlik/${event.id}`)}
												className="w-full text-left p-3 rounded-xl bg-stone-50 dark:bg-[#1f1f1f] hover:bg-stone-100 dark:hover:bg-[#1a1a1a] transition-all border border-stone-200 dark:border-stone-800"
											>
												<div className="flex items-start gap-3">
													<div className="w-10 h-10 rounded-lg bg-primary/10 dark:bg-primary/20 flex items-center justify-center shrink-0">
														<span className="material-symbols-outlined text-primary text-sm">event</span>
													</div>
													<div className="flex-1 min-w-0">
														<p className="text-sm font-semibold text-stone-900 dark:text-white truncate">{event.title}</p>
														<p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
															{format(new Date(event.date), 'd MMMM, EEEE', { locale: tr })}
														</p>
													</div>
												</div>
											</button>
										))}
									{events.filter(e => new Date(e.date) >= new Date()).length === 0 && (
										<p className="text-sm text-stone-500 dark:text-stone-400 text-center py-4">
											Yaklaşan etkinlik yok
										</p>
									)}
								</div>
							</div>
						</div>
					</div>

					{/* Quick Stats */}
					<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
						<div className="bg-gradient-to-br from-stone-500 to-stone-600 p-6 rounded-2xl text-white shadow-lg">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium opacity-90 mb-1">Toplam Etkinlik</p>
									<p className="text-3xl font-black">{events.length}</p>
								</div>
								<span className="material-symbols-outlined text-4xl opacity-80">event</span>
							</div>
						</div>
						
						<div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-2xl text-white shadow-lg">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium opacity-90 mb-1">Bu Ay</p>
									<p className="text-3xl font-black">
										{events.filter(e => isSameMonth(new Date(e.date), currentMonth)).length}
									</p>
								</div>
								<span className="material-symbols-outlined text-4xl opacity-80">calendar_month</span>
							</div>
						</div>
						
						<div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-2xl text-white shadow-lg">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium opacity-90 mb-1">Bugün</p>
									<p className="text-3xl font-black">
										{events.filter(e => isSameDay(new Date(e.date), new Date())).length}
									</p>
								</div>
								<span className="material-symbols-outlined text-4xl opacity-80">today</span>
							</div>
						</div>
					</div>
				</div>
			</main>
		</div>
	);
}

// Event colors for modern design
const getEventColor = (index: number) => {
	const colors = [
		'bg-gradient-to-r from-stone-500 to-stone-600',
		'bg-gradient-to-r from-purple-500 to-purple-600',
		'bg-gradient-to-r from-pink-500 to-pink-600',
		'bg-gradient-to-r from-orange-500 to-orange-600',
		'bg-gradient-to-r from-green-500 to-green-600',
		'bg-gradient-to-r from-stone-400 to-stone-500',
		'bg-gradient-to-r from-red-500 to-red-600',
	];
	return colors[index % colors.length];
};

function DayCell({ 
	date, 
	isCurrentMonth, 
	events, 
	onAdd,
	onEventClick
}: { 
	date: Date; 
	isCurrentMonth: boolean; 
	events: { id: string; date: string; title: string }[]; 
	onAdd: (title: string) => void;
	onEventClick?: (eventId: string) => void;
}): React.ReactElement {
	const [input, setInput] = React.useState('');
	const [showInput, setShowInput] = React.useState(false);
	const [isHovered, setIsHovered] = React.useState(false);
	const isToday = isSameDay(date, new Date());
	
	return (
		<div 
			className={`group relative glass-card-sm p-3 h-32 flex flex-col transition-all duration-200 cursor-pointer border-r border-b border-stone-200 dark:border-stone-800 ${
				!isCurrentMonth ? 'opacity-40 bg-stone-50/50 dark:bg-[#1f1f1f]/30' : ''
			} ${isToday ? 'ring-2 ring-primary ring-offset-2 dark:ring-offset-[#121212] bg-primary/5 dark:bg-primary/10' : ''}`}
			onMouseEnter={() => setIsHovered(true)}
			onMouseLeave={() => setIsHovered(false)}
			onClick={() => setShowInput(true)}
		>
			{/* Date Number */}
			<div className={`flex items-center justify-between mb-2 ${
				isToday 
					? 'text-primary' 
					: isCurrentMonth 
						? 'text-stone-900 dark:text-white' 
						: 'text-stone-400 dark:text-stone-600'
			}`}>
				<span className={`text-base font-bold ${isToday ? 'w-7 h-7 rounded-lg bg-primary text-white flex items-center justify-center' : ''}`}>
					{format(date, 'd')}
				</span>
				{isHovered && isCurrentMonth && (
					<button
						onClick={(e) => {
							e.stopPropagation();
							setShowInput(true);
						}}
						className="w-6 h-6 rounded-lg bg-primary/10 dark:bg-primary/20 hover:bg-primary/20 dark:hover:bg-primary/30 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100"
					>
						<span className="material-symbols-outlined text-primary text-sm">add</span>
					</button>
				)}
			</div>

			{/* Events - Modern Design */}
			<div className="flex-1 space-y-1 overflow-hidden">
				{events.slice(0, 3).map((calendarEvent, idx) => {
					const eventColor = getEventColor(idx);
					return (
						<button
							key={calendarEvent.id}
							onClick={(event) => {
								event.stopPropagation();
								onEventClick?.(calendarEvent.id);
							}}
							className={`w-full ${eventColor} text-white rounded-md px-2 py-1 text-xs font-medium text-left truncate hover:opacity-90 transition-opacity shadow-sm`}
							title={calendarEvent.title}
						>
							{calendarEvent.title}
						</button>
					);
				})}
				{events.length > 3 && (
					<div className="text-xs text-stone-500 dark:text-stone-400 font-medium px-2">
						+{events.length - 3} daha
					</div>
				)}
			</div>

			{/* Quick Add Input Modal */}
			{showInput && (
				<div 
					className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
					onClick={() => {
						setShowInput(false);
						setInput('');
					}}
				>
					<form 
						onSubmit={(e) => { 
							e.preventDefault(); 
							if (!input.trim()) return; 
							onAdd(input.trim()); 
							setInput(''); 
							setShowInput(false); 
						}}
						onClick={(e) => e.stopPropagation()}
						className="glass-card rounded-2xl p-6 w-full max-w-md"
					>
						<h3 className="text-lg font-bold text-stone-900 dark:text-white mb-4">
							{format(date, 'd MMMM yyyy', { locale: tr })} - Yeni Etkinlik
						</h3>
						<input 
							value={input} 
							onChange={e => setInput(e.target.value)} 
							placeholder="Etkinlik başlığı..." 
							className="w-full text-sm px-4 py-3 border-2 border-stone-200 dark:border-stone-700 rounded-xl bg-stone-50 dark:bg-[#1f1f1f] text-stone-800 dark:text-white placeholder:text-stone-400 dark:placeholder-stone-500 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 mb-4" 
							autoFocus
						/>
						<div className="flex gap-3">
							<button 
								type="button"
								onClick={() => {
									setShowInput(false);
									setInput('');
								}}
								className="flex-1 text-sm px-4 py-2.5 rounded-xl bg-white dark:bg-[#1a1a1a] text-stone-900 dark:text-stone-300 border border-stone-200 dark:border-stone-800 hover:bg-stone-50 dark:hover:bg-[#344a61] transition-colors font-semibold"
							>
								İptal
							</button>
							<button 
								type="submit"
								className="flex-1 text-sm px-4 py-2.5 rounded-xl bg-primary text-white hover:bg-primary/90 transition-all font-semibold shadow-lg"
							>
								Ekle
							</button>
						</div>
					</form>
				</div>
			)}
		</div>
	);
}
