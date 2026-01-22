import React from 'react';
import { useTasksStore } from '../zustand/tasksStore';
import { format, startOfWeek, endOfWeek, eachDayOfInterval, addWeeks, subWeeks } from 'date-fns';
import { tr } from 'date-fns/locale';
import { Sidebar } from '../components/Sidebar';

export function TimelinePage(): React.ReactElement {
	const { tasks, fetchTasks } = useTasksStore();
	const [currentWeek, setCurrentWeek] = React.useState(new Date());

	React.useEffect(() => {
		fetchTasks();
	}, [fetchTasks]);

	const weekStart = startOfWeek(currentWeek, { weekStartsOn: 1 });
	const weekEnd = endOfWeek(currentWeek, { weekStartsOn: 1 });
	const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });

	const getTasksForDate = (date: Date) => {
		const dateStr = format(date, 'yyyy-MM-dd');
		return tasks.filter(t => {
			if (!t.dueDate) return false;
			const taskDate = format(new Date(t.dueDate), 'yyyy-MM-dd');
			return taskDate === dateStr;
		});
	};

	const getTaskPosition = (task: any, date: Date) => {
		if (!task.dueTime) return 0;
		const [hours, minutes] = task.dueTime.split(':').map(Number);
		return (hours * 60 + minutes) / 60;
	};

	return (
		<div className="relative flex min-h-screen w-full">
			<Sidebar />
			<main className="flex-1 p-8 overflow-y-auto">
				<div className="max-w-7xl mx-auto space-y-6">
					<div className="flex items-center justify-between">
						<div className="flex flex-col gap-2">
							<h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">Zaman Çizelgesi</h1>
							<p className="text-stone-400 text-base font-normal leading-normal">Görevlerinizi zaman çizelgesi görünümünde görün.</p>
						</div>
						<div className="flex items-center gap-2">
							<button
								onClick={() => setCurrentWeek(subWeeks(currentWeek, 1))}
								className="p-2 rounded-lg bg-[#1a1a1a] text-white hover:bg-white/10"
							>
								<span className="material-symbols-outlined">chevron_left</span>
							</button>
							<button
								onClick={() => setCurrentWeek(new Date())}
								className="px-4 py-2 rounded-lg bg-amber-500 text-white hover:bg-amber-600 font-semibold"
							>
								Bugün
							</button>
							<button
								onClick={() => setCurrentWeek(addWeeks(currentWeek, 1))}
								className="p-2 rounded-lg bg-[#1a1a1a] text-white hover:bg-white/10"
							>
								<span className="material-symbols-outlined">chevron_right</span>
							</button>
						</div>
					</div>

					<div className="glass-card rounded-xl p-6 overflow-x-auto">
						<div className="min-w-[800px]">
							<div className="flex items-center justify-between mb-4">
								<h2 className="text-white text-xl font-bold">
									{format(weekStart, 'd MMMM', { locale: tr })} - {format(weekEnd, 'd MMMM yyyy', { locale: tr })}
								</h2>
							</div>
							<div className="grid grid-cols-8 gap-2">
								<div className="col-span-1"></div>
								{weekDays.map((day) => (
									<div key={day.toISOString()} className="text-center">
										<p className="text-white font-semibold">{format(day, 'EEE', { locale: tr })}</p>
										<p className="text-stone-400 text-sm">{format(day, 'd', { locale: tr })}</p>
									</div>
								))}
							</div>
							<div className="mt-4 space-y-2">
								{Array.from({ length: 24 }, (_, i) => i).map((hour) => (
									<div key={hour} className="grid grid-cols-8 gap-2">
										<div className="text-stone-500 text-xs text-right pr-2 pt-1">
											{hour}:00
										</div>
										{weekDays.map((day) => {
											const dayTasks = getTasksForDate(day);
											const hourTasks = dayTasks.filter(t => {
												if (!t.dueTime) return false;
												const [taskHour] = t.dueTime.split(':').map(Number);
												return taskHour === hour;
											});
											return (
												<div key={day.toISOString()} className="border-t border-stone-800 min-h-[40px] relative">
													{hourTasks.map((task) => (
														<div
															key={task.id}
															className="absolute left-0 right-0 top-0 glass-card-sm p-2 rounded text-xs"
															style={{
																backgroundColor: task.priority === 'high' ? 'rgba(239, 68, 68, 0.2)' : 
																               task.priority === 'medium' ? 'rgba(251, 191, 36, 0.2)' : 
																               'rgba(59, 130, 246, 0.2)',
																borderLeft: `3px solid ${task.priority === 'high' ? '#ef4444' : 
																                            task.priority === 'medium' ? '#fbbf24' : '#3b82f6'}`,
															}}
														>
															<p className="text-white font-medium truncate">{task.title}</p>
															{task.dueTime && (
																<p className="text-stone-400 text-xs">{task.dueTime}</p>
															)}
														</div>
													))}
												</div>
											);
										})}
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</main>
		</div>
	);
}

