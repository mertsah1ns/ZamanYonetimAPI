import React from 'react';
import { useTimeTrackingStore } from '../zustand/timeTrackingStore';
import { useTasksStore } from '../zustand/tasksStore';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import { Sidebar } from '../components/Sidebar';

export function TimeTrackingPage(): React.ReactElement {
	const { activeEntry, entries, startTracking, stopTracking, getTotalTimeByTask, getDailyTotal, fetchEntries, resetTaskTime, resetAllEntries } = useTimeTrackingStore();
	const { tasks, fetchTasks } = useTasksStore();
	const [selectedDate, setSelectedDate] = React.useState(new Date().toISOString().split('T')[0]!);
	const [currentSeconds, setCurrentSeconds] = React.useState(0);

	React.useEffect(() => {
		fetchEntries();
		fetchTasks();
	}, [fetchEntries, fetchTasks]);

	React.useEffect(() => {
		if (activeEntry) {
			const interval = setInterval(() => {
				const now = new Date();
				const start = new Date(activeEntry.startTime);
				const diff = Math.floor((now.getTime() - start.getTime()) / 1000);
				setCurrentSeconds(diff);
			}, 1000);
			return () => clearInterval(interval);
		} else {
			setCurrentSeconds(0);
		}
	}, [activeEntry]);

	const formatTime = (totalSeconds: number) => {
		const hours = Math.floor(totalSeconds / 3600);
		const minutes = Math.floor((totalSeconds % 3600) / 60);
		const seconds = totalSeconds % 60;
		
		if (hours > 0) {
			return `${hours}s ${minutes.toString().padStart(2, '0')}dk ${seconds.toString().padStart(2, '0')}sn`;
		}
		if (minutes > 0) {
			return `${minutes}dk ${seconds.toString().padStart(2, '0')}sn`;
		}
		return `${seconds}sn`;
	};

	const formatTimeFromMinutes = (minutes: number) => {
		const totalSeconds = minutes * 60;
		return formatTime(totalSeconds);
	};

	const formatDuration = (startTime: string, endTime?: string) => {
		if (!endTime) {
			return formatTime(currentSeconds);
		}
		const start = new Date(startTime);
		const end = new Date(endTime);
		const diff = Math.floor((end.getTime() - start.getTime()) / 1000);
		return formatTime(diff);
	};

	const activeTask = activeEntry ? tasks.find(t => t.id === activeEntry.taskId) : null;
	const selectedDateTotal = getDailyTotal(selectedDate);
	const selectedDateEntries = entries.filter(e => e.date === selectedDate);
	const isToday = selectedDate === new Date().toISOString().split('T')[0];

	return (
		<div className="relative flex min-h-screen w-full">
			<Sidebar />
			<main className="flex-1 p-8 overflow-y-auto">
				<div className="max-w-6xl mx-auto space-y-6">
					<div className="flex flex-col gap-2">
						<h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">Zaman Takibi</h1>
						<p className="text-stone-400 text-base font-normal leading-normal">Görevlerinize harcadığınız zamanı takip edin.</p>
					</div>

					{activeEntry && activeTask && (
						<div className="glass-card p-6 rounded-xl border-2 border-amber-500/50">
							<div className="flex items-center justify-between">
								<div className="flex items-center gap-4">
									<div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center animate-pulse">
										<span className="material-symbols-outlined text-red-400 text-3xl">timer</span>
									</div>
									<div>
										<p className="text-white text-lg font-semibold">{activeTask.title}</p>
										<p className="text-stone-400 text-sm">
											Başlangıç: {format(new Date(activeEntry.startTime), 'HH:mm:ss', { locale: tr })}
										</p>
										<p className="text-amber-400 text-2xl font-bold mt-2 font-mono">
											{formatDuration(activeEntry.startTime)}
										</p>
									</div>
								</div>
								<div className="flex items-center gap-2">
									<button
										onClick={stopTracking}
										className="px-6 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 font-semibold shadow-lg transition-all flex items-center gap-2"
									>
										<span className="material-symbols-outlined">stop</span>
										Durdur
									</button>
									<button
										onClick={async () => {
											if (confirm('Zaman takibini sıfırlamak istediğinize emin misiniz? Bu işlem geri alınamaz.')) {
												await stopTracking();
												await resetTaskTime(activeEntry.taskId);
											}
										}}
										className="px-4 py-3 bg-stone-700 text-white rounded-xl hover:bg-stone-600 font-semibold shadow-lg transition-all flex items-center gap-2"
										title="Sıfırla"
									>
										<span className="material-symbols-outlined">refresh</span>
									</button>
								</div>
							</div>
						</div>
					)}

					<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
						<div className="glass-card-hover p-6 rounded-xl">
							<div className="flex items-center justify-between">
								<div className="flex-1">
									<div className="flex items-center justify-between mb-1">
										<p className="text-stone-400 text-sm">{isToday ? 'Bugün Toplam' : 'Seçili Tarih Toplam'}</p>
										{selectedDateTotal > 0 && (
											<button
												onClick={async () => {
													if (confirm('Bu tarihteki tüm zaman kayıtlarını sıfırlamak istediğinize emin misiniz?')) {
														const taskIds = entries.filter(e => e.date === selectedDate).map(e => e.taskId);
														for (const taskId of taskIds) {
															await resetTaskTime(taskId);
														}
													}
												}}
												className="p-1 rounded hover:bg-red-500/20 text-red-400 transition-colors"
												title="Sıfırla"
											>
												<span className="material-symbols-outlined text-sm">refresh</span>
											</button>
										)}
									</div>
									<p className="text-white text-3xl font-bold font-mono">{formatTimeFromMinutes(selectedDateTotal)}</p>
								</div>
								<span className="material-symbols-outlined text-amber-400 text-4xl">schedule</span>
							</div>
						</div>
						<div className="glass-card-hover p-6 rounded-xl">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-stone-400 text-sm mb-1">Aktif Takip</p>
									<p className="text-white text-3xl font-bold">{activeEntry ? '1' : '0'}</p>
								</div>
								<span className="material-symbols-outlined text-red-400 text-4xl">timer</span>
							</div>
						</div>
						<div className="glass-card-hover p-6 rounded-xl">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-stone-400 text-sm mb-1">Toplam Kayıt</p>
									<p className="text-white text-3xl font-bold">{entries.length}</p>
								</div>
								<span className="material-symbols-outlined text-blue-400 text-4xl">history</span>
							</div>
						</div>
					</div>

					<div className="glass-card rounded-xl p-6">
						<div className="flex items-center justify-between mb-6">
							<h2 className="text-white text-2xl font-bold">Görevler</h2>
							<div className="flex items-center gap-2">
								<input
									type="date"
									value={selectedDate}
									onChange={(e) => setSelectedDate(e.target.value)}
									className="px-4 py-2 rounded-lg bg-[#1a1a1a] border border-stone-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
								/>
								{entries.length > 0 && (
									<button
										onClick={async () => {
											if (confirm('Tüm zaman kayıtlarını sıfırlamak istediğinize emin misiniz? Bu işlem geri alınamaz.')) {
												await resetAllEntries();
											}
										}}
										className="px-3 py-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 font-semibold text-sm transition-colors flex items-center gap-1"
										title="Tümünü Sıfırla"
									>
										<span className="material-symbols-outlined text-sm">refresh</span>
										Tümünü Sıfırla
									</button>
								)}
							</div>
						</div>
						<div className="space-y-3">
							{tasks.filter(t => !t.completed).map((task) => {
								const totalTime = getTotalTimeByTask(task.id);
								const isTracking = activeEntry?.taskId === task.id;
								const taskEntries = entries.filter(e => e.taskId === task.id && e.date === selectedDate);
								return (
									<div key={task.id} className="glass-card-sm p-4 rounded-xl">
										<div className="flex items-center justify-between">
											<div className="flex-1">
												<div className="flex items-center gap-3 mb-2">
													<p className="text-white font-medium">{task.title}</p>
													{isTracking && (
														<span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-red-500/20 text-red-400 border border-red-500/30 animate-pulse">
															Takip Ediliyor
														</span>
													)}
												</div>
												<div className="flex items-center gap-4 text-sm text-stone-400">
													{totalTime > 0 && (
														<span className="flex items-center gap-1">
															<span className="material-symbols-outlined text-xs">timer</span>
															Toplam: {formatTimeFromMinutes(totalTime)}
														</span>
													)}
													{taskEntries.length > 0 && (
														<span className="flex items-center gap-1">
															<span className="material-symbols-outlined text-xs">today</span>
															{isToday ? 'Bugün' : 'Seçili Tarih'}: {taskEntries.length} kayıt
														</span>
													)}
												</div>
											</div>
											<div className="flex items-center gap-2">
												{totalTime > 0 && (
													<button
														onClick={async () => {
															if (confirm('Bu görevin zaman kayıtlarını sıfırlamak istediğinize emin misiniz?')) {
																await resetTaskTime(task.id);
															}
														}}
														className="p-2 rounded-lg bg-stone-700 text-white hover:bg-stone-600 transition-colors"
														title="Zamanı Sıfırla"
													>
														<span className="material-symbols-outlined text-sm">refresh</span>
													</button>
												)}
												<button
													onClick={async () => {
														if (isTracking) {
															await stopTracking();
														} else {
															if (activeEntry) await stopTracking();
															await startTracking(task.id);
														}
													}}
													className={`px-4 py-2 rounded-lg font-semibold transition-all flex items-center gap-2 ${
														isTracking
															? 'bg-red-500 text-white hover:bg-red-600'
															: 'bg-amber-500 text-white hover:bg-amber-600'
													}`}
												>
													<span className="material-symbols-outlined text-sm">
														{isTracking ? 'stop' : 'play_arrow'}
													</span>
													{isTracking ? 'Durdur' : 'Başlat'}
												</button>
											</div>
										</div>
									</div>
								);
							})}
							{tasks.filter(t => !t.completed).length === 0 && (
								<div className="text-center py-8 text-stone-400">
									Aktif görev bulunamadı
								</div>
							)}
						</div>
					</div>

					{selectedDateEntries.length > 0 && (
						<div className="glass-card rounded-xl p-6">
							<h2 className="text-white text-2xl font-bold mb-4">
								{format(new Date(selectedDate), 'd MMMM yyyy', { locale: tr })} Kayıtları
							</h2>
							<div className="space-y-2">
								{selectedDateEntries.map((entry) => {
									const task = tasks.find(t => t.id === entry.taskId);
									return (
										<div key={entry.id} className="glass-card-sm p-4 rounded-xl">
											<div className="flex items-center justify-between">
												<div>
													<p className="text-white font-medium">{task?.title || 'Bilinmeyen Görev'}</p>
													<p className="text-stone-400 text-sm">
														{format(new Date(entry.startTime), 'HH:mm:ss', { locale: tr })} -{' '}
														{entry.endTime
															? format(new Date(entry.endTime), 'HH:mm:ss', { locale: tr })
															: 'Devam ediyor'}
													</p>
												</div>
												<p className="text-amber-400 font-semibold font-mono">
													{entry.duration ? formatTimeFromMinutes(entry.duration) : formatDuration(entry.startTime, entry.endTime)}
												</p>
											</div>
										</div>
									);
								})}
							</div>
						</div>
					)}
				</div>
			</main>
		</div>
	);
}

