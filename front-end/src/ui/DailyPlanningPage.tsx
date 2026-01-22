import React from 'react';
import { useTasksStore } from '../zustand/tasksStore';
import { useTimeBlockingStore } from '../zustand/timeBlockingStore';
import { format, isToday, isTomorrow, startOfDay, endOfDay } from 'date-fns';
import { tr } from 'date-fns/locale';
import { Sidebar } from '../components/Sidebar';

export function DailyPlanningPage(): React.ReactElement {
	const { tasks, fetchTasks } = useTasksStore();
	const { blocks, fetchBlocks, getBlocksByDate } = useTimeBlockingStore();
	const [selectedDate, setSelectedDate] = React.useState(new Date().toISOString().split('T')[0]!);

	React.useEffect(() => {
		fetchTasks();
		fetchBlocks(selectedDate);
	}, [fetchTasks, fetchBlocks, selectedDate]);

	const dateBlocks = getBlocksByDate(selectedDate);
	const todayTasks = tasks.filter(t => {
		if (t.completed) return false;
		if (!t.dueDate) return false;
		const taskDate = new Date(t.dueDate).toISOString().split('T')[0]!;
		return taskDate === selectedDate;
	});

	const completedToday = tasks.filter(t => {
		if (!t.completed) return false;
		const taskDate = t.dueDate ? new Date(t.dueDate).toISOString().split('T')[0]! : null;
		return taskDate === selectedDate;
	}).length;

	const getDateLabel = (dateStr: string) => {
		const date = new Date(dateStr);
		if (isToday(date)) return 'Bugün';
		if (isTomorrow(date)) return 'Yarın';
		return format(date, 'd MMMM yyyy EEEE', { locale: tr });
	};

	return (
		<div className="relative flex min-h-screen w-full">
			<Sidebar />
			<main className="flex-1 p-8 overflow-y-auto">
				<div className="max-w-6xl mx-auto space-y-6">
					<div className="flex items-center justify-between">
						<div className="flex flex-col gap-2">
							<h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">Günlük Planlama</h1>
							<p className="text-stone-400 text-base font-normal leading-normal">Gününüzü planlayın ve hedeflerinizi belirleyin.</p>
						</div>
						<input
							type="date"
							value={selectedDate}
							onChange={(e) => setSelectedDate(e.target.value)}
							className="px-4 py-2 rounded-lg bg-[#1a1a1a] border border-stone-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
						/>
					</div>

					<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
						<div className="lg:col-span-2 space-y-6">
							<div className="glass-card rounded-xl p-6">
								<div className="flex items-center justify-between mb-4">
									<h2 className="text-white text-2xl font-bold">{getDateLabel(selectedDate)}</h2>
									<div className="flex items-center gap-2">
										<span className="text-stone-400 text-sm">{todayTasks.length} görev</span>
										<span className="text-stone-500">•</span>
										<span className="text-stone-400 text-sm">{dateBlocks.length} zaman bloğu</span>
									</div>
								</div>

								<div className="space-y-4">
									{dateBlocks.length > 0 && (
										<div>
											<h3 className="text-white font-semibold mb-3">Zaman Blokları</h3>
											<div className="space-y-2">
												{dateBlocks.map((block) => (
													<div key={block.id} className="glass-card-sm p-4 rounded-lg">
														<div className="flex items-center justify-between">
															<div>
																<p className="text-white font-medium">{block.title}</p>
																<p className="text-stone-400 text-sm">
																	{block.startTime} - {block.endTime}
																</p>
															</div>
														</div>
													</div>
												))}
											</div>
										</div>
									)}

									{todayTasks.length > 0 && (
										<div>
											<h3 className="text-white font-semibold mb-3">Günün Görevleri</h3>
											<div className="space-y-2">
												{todayTasks.map((task) => (
													<div key={task.id} className="glass-card-sm p-4 rounded-lg">
														<div className="flex items-center gap-3">
															<div className="w-5 h-5 rounded-full border-2 border-stone-600"></div>
															<div className="flex-1">
																<p className="text-white font-medium">{task.title}</p>
																{task.dueTime && (
																	<p className="text-stone-400 text-sm">{task.dueTime}</p>
																)}
															</div>
														</div>
													</div>
												))}
											</div>
										</div>
									)}

									{dateBlocks.length === 0 && todayTasks.length === 0 && (
										<div className="text-center py-12 text-stone-500">
											<span className="material-symbols-outlined text-amber-400/40 text-6xl mb-4 block">calendar_today</span>
											<p>Bu tarih için plan yok</p>
										</div>
									)}
								</div>
							</div>
						</div>

						<div className="space-y-6">
							<div className="glass-card rounded-xl p-6">
								<h3 className="text-white text-xl font-bold mb-4">Günlük Özet</h3>
								<div className="space-y-4">
									<div>
										<p className="text-stone-400 text-sm mb-1">Toplam Görev</p>
										<p className="text-white text-3xl font-bold">{todayTasks.length}</p>
									</div>
									<div>
										<p className="text-stone-400 text-sm mb-1">Tamamlanan</p>
										<p className="text-white text-3xl font-bold">{completedToday}</p>
									</div>
									<div>
										<p className="text-stone-400 text-sm mb-1">Zaman Blokları</p>
										<p className="text-white text-3xl font-bold">{dateBlocks.length}</p>
									</div>
								</div>
							</div>

							<div className="glass-card rounded-xl p-6">
								<h3 className="text-white text-xl font-bold mb-4">Hızlı Eylemler</h3>
								<div className="space-y-2">
									<button
										onClick={() => window.location.href = '/gorevler'}
										className="w-full px-4 py-3 bg-amber-500 text-white rounded-lg hover:bg-amber-600 font-semibold transition-colors"
									>
										Yeni Görev Ekle
									</button>
									<button
										onClick={() => window.location.href = '/zaman-bloklari'}
										className="w-full px-4 py-3 bg-stone-700 text-white rounded-lg hover:bg-stone-600 font-semibold transition-colors"
									>
										Zaman Bloğu Ekle
									</button>
								</div>
							</div>
						</div>
					</div>
				</div>
			</main>
		</div>
	);
}

