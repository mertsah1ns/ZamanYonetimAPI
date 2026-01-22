import React from 'react';
import { useTasksStore } from '../zustand/tasksStore';
import { useTimeTrackingStore } from '../zustand/timeTrackingStore';
import { Sidebar } from '../components/Sidebar';

export function FocusModePage(): React.ReactElement {
	const { tasks, fetchTasks } = useTasksStore();
	const { activeEntry, startTracking, stopTracking } = useTimeTrackingStore();
	const [selectedTaskId, setSelectedTaskId] = React.useState<string | null>(null);
	const [isFullscreen, setIsFullscreen] = React.useState(false);
	const [currentSeconds, setCurrentSeconds] = React.useState(0);

	React.useEffect(() => {
		fetchTasks();
	}, [fetchTasks]);

	React.useEffect(() => {
		if (activeEntry && selectedTaskId === activeEntry.taskId) {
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
	}, [activeEntry, selectedTaskId]);

	React.useEffect(() => {
		if (isFullscreen) {
			document.documentElement.requestFullscreen?.();
		} else {
			document.exitFullscreen?.();
		}
	}, [isFullscreen]);

	const formatTime = (seconds: number) => {
		const hours = Math.floor(seconds / 3600);
		const mins = Math.floor((seconds % 3600) / 60);
		const secs = seconds % 60;
		if (hours > 0) {
			return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
		}
		return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
	};

	const selectedTask = selectedTaskId ? tasks.find(t => t.id === selectedTaskId) : null;
	const isTracking = activeEntry?.taskId === selectedTaskId;

	const handleStart = async () => {
		if (selectedTaskId) {
			if (activeEntry) await stopTracking();
			await startTracking(selectedTaskId);
		}
	};

	const handleStop = async () => {
		await stopTracking();
	};

	const activeTasks = tasks.filter(t => !t.completed);

	return (
		<div className="relative flex min-h-screen w-full">
			{!isFullscreen && <Sidebar />}
			<main className={`flex-1 ${isFullscreen ? 'p-0' : 'p-8'} overflow-hidden`}>
				<div className={`${isFullscreen ? 'h-screen' : 'max-w-6xl mx-auto'} flex flex-col items-center justify-center`}>
					{!selectedTask ? (
						<div className="space-y-6 w-full max-w-2xl">
							<div className="text-center mb-8">
								<h1 className="text-white text-5xl font-black mb-4">Focus Mode</h1>
								<p className="text-stone-400 text-lg">Odaklanmak istediğiniz görevi seçin</p>
							</div>
							<div className="glass-card rounded-xl p-6">
								<h2 className="text-white text-xl font-bold mb-4">Aktif Görevler</h2>
								<div className="space-y-2 max-h-96 overflow-y-auto">
									{activeTasks.map((task) => (
										<button
											key={task.id}
											onClick={() => setSelectedTaskId(task.id)}
											className="w-full text-left glass-card-sm p-4 rounded-lg hover:bg-white/5 transition-all"
										>
											<p className="text-white font-medium">{task.title}</p>
											{task.description && (
												<p className="text-stone-400 text-sm mt-1 line-clamp-2">{task.description}</p>
											)}
										</button>
									))}
									{activeTasks.length === 0 && (
										<div className="text-center py-8 text-stone-500">
											Aktif görev bulunamadı
										</div>
									)}
								</div>
							</div>
						</div>
					) : (
						<div className="text-center space-y-8">
							<div className="flex items-center justify-between w-full max-w-4xl mb-8">
								<button
									onClick={() => {
										setSelectedTaskId(null);
										if (isTracking) stopTracking();
									}}
									className="p-3 rounded-xl bg-stone-800 text-white hover:bg-stone-700 transition-colors"
								>
									<span className="material-symbols-outlined">arrow_back</span>
								</button>
								<button
									onClick={() => setIsFullscreen(!isFullscreen)}
									className="p-3 rounded-xl bg-stone-800 text-white hover:bg-stone-700 transition-colors"
								>
									<span className="material-symbols-outlined">
										{isFullscreen ? 'fullscreen_exit' : 'fullscreen'}
									</span>
								</button>
							</div>
							<div className="space-y-6">
								<h2 className="text-white text-4xl font-bold">{selectedTask.title}</h2>
								{selectedTask.description && (
									<p className="text-stone-300 text-xl max-w-2xl mx-auto">{selectedTask.description}</p>
								)}
								<div className="relative w-80 h-80 mx-auto">
									<svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
										<circle
											className="text-stone-800"
											strokeWidth="8"
											stroke="currentColor"
											fill="transparent"
											r="40"
											cx="50"
											cy="50"
										/>
										<circle
											className="text-amber-500"
											strokeWidth="8"
											strokeDasharray={2 * Math.PI * 40}
											strokeDashoffset={(2 * Math.PI * 40) * (1 - (currentSeconds / 3600))}
											strokeLinecap="round"
											stroke="currentColor"
											fill="transparent"
											r="40"
											cx="50"
											cy="50"
										/>
									</svg>
									<div className="absolute inset-0 flex flex-col items-center justify-center">
										<p className="text-white text-7xl font-bold font-mono mb-2">
											{formatTime(currentSeconds)}
										</p>
										<p className="text-amber-400 text-lg font-medium">
											{isTracking ? 'Takip Ediliyor' : 'Durduruldu'}
										</p>
									</div>
								</div>
								<div className="flex items-center justify-center gap-4">
									{!isTracking ? (
										<button
											onClick={handleStart}
											className="px-8 py-4 bg-amber-500 text-white rounded-xl hover:bg-amber-600 font-semibold text-lg shadow-lg transition-all flex items-center gap-2"
										>
											<span className="material-symbols-outlined">play_arrow</span>
											Başlat
										</button>
									) : (
										<button
											onClick={handleStop}
											className="px-8 py-4 bg-red-500 text-white rounded-xl hover:bg-red-600 font-semibold text-lg shadow-lg transition-all flex items-center gap-2"
										>
											<span className="material-symbols-outlined">stop</span>
											Durdur
										</button>
									)}
								</div>
							</div>
						</div>
					)}
				</div>
			</main>
		</div>
	);
}

