import React from 'react';
import { useTasksStore } from '../zustand/tasksStore';
import { useCategoriesStore } from '../zustand/categoriesStore';
import { useTimeTrackingStore } from '../zustand/timeTrackingStore';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import { Sidebar } from '../components/Sidebar';

export function TasksPage(): React.ReactElement {
	const { tasks, loading, error, fetchTasks, addTask, toggleTask, updateTask, removeTask } = useTasksStore();
	const { categories, fetchCategories } = useCategoriesStore();
	const { activeEntry, startTracking, stopTracking, getTotalTimeByTask } = useTimeTrackingStore();
	const [currentSeconds, setCurrentSeconds] = React.useState(0);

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
	const [title, setTitle] = React.useState('');
	const [description, setDescription] = React.useState('');
	const [dueDate, setDueDate] = React.useState('');
	const [dueTime, setDueTime] = React.useState('');
	const [priority, setPriority] = React.useState<'low' | 'medium' | 'high' | ''>('');
	const [taskCategoryId, setTaskCategoryId] = React.useState<string>('');
	const [recurringPattern, setRecurringPattern] = React.useState<'daily' | 'weekly' | 'monthly' | 'yearly' | ''>('');
	const [recurringInterval, setRecurringInterval] = React.useState(1);
	const [recurringEndDate, setRecurringEndDate] = React.useState('');
	const [filter, setFilter] = React.useState<'all' | 'active' | 'completed'>('all');
	const [selectedCategoryId, setSelectedCategoryId] = React.useState<string | null>(null);
	const [showModal, setShowModal] = React.useState(false);
	const [editingTask, setEditingTask] = React.useState<{ id: string; title: string; description?: string; dueDate?: string; dueTime?: string; priority?: 'low' | 'medium' | 'high'; categoryId?: string; recurring?: any } | null>(null);

	React.useEffect(() => {
		fetchTasks();
		fetchCategories();
	}, [fetchTasks, fetchCategories]);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!title.trim()) return;

		const recurring = recurringPattern ? {
			pattern: recurringPattern,
			interval: recurringInterval,
			nextDate: dueDate || new Date().toISOString().split('T')[0]!,
			endDate: recurringEndDate || undefined,
		} : undefined;

		try {
			if (editingTask) {
				await updateTask(editingTask.id, {
					title: title.trim(),
					description: description.trim() || undefined,
					dueDate: dueDate || undefined,
					dueTime: dueTime || undefined,
					priority: priority || undefined,
					categoryId: taskCategoryId || undefined,
					recurring,
				});
				setEditingTask(null);
			} else {
				await addTask(
					title.trim(),
					dueDate || undefined,
					dueTime || undefined,
					priority || undefined,
					description.trim() || undefined,
					taskCategoryId || undefined
				);
				// Recurring will be handled separately if needed
			}
			setTitle('');
			setDescription('');
			setDueDate('');
			setDueTime('');
			setPriority('');
			setTaskCategoryId('');
			setRecurringPattern('');
			setRecurringInterval(1);
			setRecurringEndDate('');
			setShowModal(false);
		} catch (err) {
			console.error('Görev eklenirken hata:', err);
		}
	};

	const handleEdit = (task: Task) => {
		setEditingTask({
			id: task.id,
			title: task.title,
			description: task.description,
			dueDate: task.dueDate,
			dueTime: task.dueTime,
			priority: task.priority,
			categoryId: task.categoryId,
			recurring: task.recurring,
		});
		setTitle(task.title);
		setDescription(task.description || '');
		setDueDate(task.dueDate || '');
		setDueTime(task.dueTime || '');
		setPriority(task.priority || '');
		setTaskCategoryId(task.categoryId || '');
		setRecurringPattern(task.recurring?.pattern || '');
		setRecurringInterval(task.recurring?.interval || 1);
		setRecurringEndDate(task.recurring?.endDate || '');
		setShowModal(true);
	};

	const handleDelete = async (id: string) => {
		if (confirm('Bu görevi silmek istediğinize emin misiniz?')) {
			try {
				await removeTask(id);
			} catch (err) {
				console.error('Görev silinirken hata:', err);
			}
		}
	};

	const filteredTasks = React.useMemo(() => {
		let filtered = tasks;
		if (filter === 'active') {
			filtered = tasks.filter(t => !t.completed);
		} else if (filter === 'completed') {
			filtered = tasks.filter(t => t.completed);
		}
		if (selectedCategoryId) {
			filtered = filtered.filter(t => t.categoryId === selectedCategoryId);
		}
		return filtered.sort((a, b) => {
			if (a.completed !== b.completed) return a.completed ? 1 : -1;
			const priorityOrder = { high: 3, medium: 2, low: 1 };
			const aPriority = priorityOrder[a.priority || 'low'];
			const bPriority = priorityOrder[b.priority || 'low'];
			if (aPriority !== bPriority) return bPriority - aPriority;
			if (a.dueDate && b.dueDate) {
				const dateCompare = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
				if (dateCompare !== 0) return dateCompare;
				if (a.dueTime && b.dueTime) {
					return a.dueTime.localeCompare(b.dueTime);
				}
				if (a.dueTime) return -1;
				if (b.dueTime) return 1;
			}
			if (a.dueDate) return -1;
			if (b.dueDate) return 1;
			return 0;
		});
	}, [tasks, filter, selectedCategoryId]);

	const activeTasks = tasks.filter(t => !t.completed).length;
	const completedTasks = tasks.filter(t => t.completed).length;
	const overdueTasks = tasks.filter(t => !t.completed && t.dueDate && new Date(t.dueDate) < new Date()).length;

	return (
		<div className="relative flex min-h-screen w-full">
			<Sidebar />

			{/* Main Content */}
			<main className="flex-1 p-8 overflow-y-auto">
				<div className="max-w-6xl mx-auto space-y-6">
					{/* Header */}
					<div className="flex flex-col gap-2">
						<h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">Görevler</h1>
						<p className="text-stone-400 text-base font-normal leading-normal">Görevlerinizi yönetin ve takip edin.</p>
					</div>

					{/* Stats Cards */}
					<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
						<div className="glass-card-hover p-6 rounded-xl relative">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-stone-400 text-sm mb-1">Toplam Görev</p>
									<p className="text-white text-3xl font-bold">{tasks.length}</p>
								</div>
								<span className="material-symbols-outlined text-amber-400 text-4xl">task</span>
							</div>
						</div>
						<div className="glass-card-hover p-6 rounded-xl relative">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-stone-400 text-sm mb-1">Aktif</p>
									<p className="text-white text-3xl font-bold">{activeTasks}</p>
								</div>
								<span className="material-symbols-outlined text-amber-400 text-4xl">pending</span>
							</div>
						</div>
						<div className="glass-card-hover p-6 rounded-xl relative">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-stone-400 text-sm mb-1">Tamamlanan</p>
									<p className="text-white text-3xl font-bold">{completedTasks}</p>
								</div>
								<span className="material-symbols-outlined text-green-400 text-4xl">check_circle</span>
							</div>
						</div>
						<div className="glass-card-hover p-6 rounded-xl relative">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-stone-400 text-sm mb-1">Geciken</p>
									<p className="text-white text-3xl font-bold">{overdueTasks}</p>
								</div>
								<span className="material-symbols-outlined text-red-400 text-4xl">warning</span>
							</div>
						</div>
					</div>

					<div className="flex flex-wrap items-center justify-between gap-4">
						<div className="flex flex-wrap gap-2">
							<button
								onClick={() => setFilter('all')}
								className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
									filter === 'all'
										? 'bg-amber-500 text-white shadow-lg'
										: 'bg-[#1a1a1a] text-stone-300 hover:bg-white/10'
								}`}
							>
								Tümü ({tasks.length})
							</button>
							<button
								onClick={() => setFilter('active')}
								className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
									filter === 'active'
										? 'bg-amber-500 text-white shadow-lg'
										: 'bg-[#1a1a1a] text-stone-300 hover:bg-white/10'
								}`}
							>
								Aktif ({activeTasks})
							</button>
							<button
								onClick={() => setFilter('completed')}
								className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
									filter === 'completed'
										? 'bg-amber-500 text-white shadow-lg'
										: 'bg-[#1a1a1a] text-stone-300 hover:bg-white/10'
								}`}
							>
								Tamamlanan ({completedTasks})
							</button>
							<select
								value={selectedCategoryId || ''}
								onChange={(e) => setSelectedCategoryId(e.target.value || null)}
								className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#1a1a1a] text-stone-300 border border-stone-800 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
							>
								<option value="">Tüm Kategoriler</option>
								{categories.map((cat) => (
									<option key={cat.id} value={cat.id}>{cat.name}</option>
								))}
							</select>
						</div>
						<button
							onClick={() => {
								setShowModal(true);
								setEditingTask(null);
								setTitle('');
								setDescription('');
								setDueDate('');
								setDueTime('');
								setPriority('');
								setTaskCategoryId('');
							}}
							className="flex items-center gap-2 px-6 py-2 bg-amber-500 text-white rounded-xl hover:bg-amber-500/90 font-semibold"
						>
							<span className="material-symbols-outlined">add</span>
							Yeni Görev
						</button>
					</div>

					{/* Tasks List */}
					<div className="glass-card rounded-xl p-6">
						{loading && tasks.length === 0 ? (
							<div className="text-center py-8 text-stone-400">Yükleniyor...</div>
						) : error ? (
							<div className="text-center py-8 text-red-400">{error}</div>
						) : filteredTasks.length === 0 ? (
							<div className="text-center py-12">
								<span className="material-symbols-outlined text-amber-400/40 text-6xl mb-4">task_alt</span>
								<p className="text-stone-400 text-lg mb-2">Henüz görev yok</p>
								<p className="text-stone-500 text-sm">Yeni bir görev ekleyerek başlayın</p>
							</div>
						) : (
							<div className="space-y-3">
								{filteredTasks.map((task) => {
									const isOverdue = !task.completed && task.dueDate && new Date(task.dueDate) < new Date();
									const taskCategory = task.categoryId ? categories.find(c => c.id === task.categoryId) : null;
									const isTracking = activeEntry?.taskId === task.id;
									const totalTime = getTotalTimeByTask(task.id);
									const formatTime = (minutes: number) => {
										const totalSeconds = minutes * 60;
										const hours = Math.floor(totalSeconds / 3600);
										const mins = Math.floor((totalSeconds % 3600) / 60);
										const secs = totalSeconds % 60;
										if (hours > 0) {
											return `${hours}s ${mins.toString().padStart(2, '0')}dk ${secs.toString().padStart(2, '0')}sn`;
										}
										if (mins > 0) {
											return `${mins}dk ${secs.toString().padStart(2, '0')}sn`;
										}
										return `${secs}sn`;
									};
									const formatLiveTime = (seconds: number) => {
										const hours = Math.floor(seconds / 3600);
										const mins = Math.floor((seconds % 3600) / 60);
										const secs = seconds % 60;
										if (hours > 0) {
											return `${hours}s ${mins.toString().padStart(2, '0')}dk ${secs.toString().padStart(2, '0')}sn`;
										}
										if (mins > 0) {
											return `${mins}dk ${secs.toString().padStart(2, '0')}sn`;
										}
										return `${secs}sn`;
									};
									const liveTime = isTracking && activeEntry ? currentSeconds : 0;
									const priorityColors = {
										high: 'text-red-400 bg-red-500/20 border-red-500/30',
										medium: 'text-amber-400 bg-amber-500/20 border-amber-500/30',
										low: 'text-blue-400 bg-blue-500/20 border-blue-500/30',
									};
									const priorityLabels = {
										high: 'Yüksek',
										medium: 'Orta',
										low: 'Düşük',
									};
									return (
										<div
											key={task.id}
											className={`flex items-start gap-4 p-4 rounded-xl transition-all relative ${
												task.completed
													? 'glass-card-sm opacity-60'
													: isOverdue
													? 'glass-card-sm border-l-4 border-l-red-500'
													: 'glass-card-hover'
											}`}
										>
											<button
												onClick={() => toggleTask(task.id)}
												className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all mt-0.5 ${
													task.completed
														? 'bg-amber-500 border-amber-500 text-white'
														: 'border-stone-600 hover:border-amber-500'
												}`}
											>
												{task.completed && <span className="material-symbols-outlined text-sm">check</span>}
											</button>
											<div className="flex-1 min-w-0">
												<div className="flex items-start justify-between gap-2 mb-1">
													<div className="flex-1 min-w-0">
														<div className="flex items-center gap-2 flex-wrap">
															<p
																className={`text-base font-medium ${
																	task.completed
																		? 'text-stone-500 line-through'
																		: 'text-white'
																}`}
															>
																{task.title}
															</p>
															{task.priority && (
																<span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${priorityColors[task.priority]}`}>
																	{priorityLabels[task.priority]}
																</span>
															)}
															{taskCategory && (
																<div 
																	className="flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium shrink-0"
																	style={{ backgroundColor: `${taskCategory.color}20`, color: taskCategory.color }}
																>
																	{taskCategory.icon && (
																		<span className="material-symbols-outlined text-xs">{taskCategory.icon}</span>
																	)}
																	{taskCategory.name}
																</div>
															)}
														</div>
														{task.description && (
															<p className={`text-sm mt-1.5 line-clamp-2 ${
																task.completed ? 'text-stone-500' : 'text-stone-300'
															}`}>
																{task.description}
															</p>
														)}
													</div>
												</div>
												<div className="flex items-center gap-4 mt-2 flex-wrap">
													{(task.dueDate || task.dueTime) && (
														<div className={`flex items-center gap-2 text-sm ${
															isOverdue && !task.completed
																? 'text-red-400'
																: 'text-stone-400'
														}`}>
															<span className="material-symbols-outlined text-xs text-amber-400">schedule</span>
															{task.dueDate && (
																<span>{format(new Date(task.dueDate), 'd MMMM yyyy', { locale: tr })}</span>
															)}
															{task.dueTime && (
																<span className="font-semibold">{task.dueTime}</span>
															)}
															{isOverdue && !task.completed && (
																<span className="text-red-400 font-semibold">(Gecikti)</span>
															)}
														</div>
													)}
													{(totalTime > 0 || isTracking) && (
														<div className="flex items-center gap-2 text-sm text-amber-400">
															<span className="material-symbols-outlined text-xs">timer</span>
															<span className="font-medium font-mono">
																{isTracking && liveTime > 0 ? (
																	<>
																		{formatLiveTime(liveTime)}
																		<span className="ml-1 animate-pulse">• Takip ediliyor</span>
																	</>
																) : (
																	totalTime > 0 && formatTime(totalTime)
																)}
															</span>
														</div>
													)}
													{task.recurring && (
														<div className="flex items-center gap-2 text-sm text-blue-400">
															<span className="material-symbols-outlined text-xs">repeat</span>
															<span className="font-medium">
																{task.recurring.pattern === 'daily' && 'Günlük'}
																{task.recurring.pattern === 'weekly' && 'Haftalık'}
																{task.recurring.pattern === 'monthly' && 'Aylık'}
																{task.recurring.pattern === 'yearly' && 'Yıllık'}
															</span>
														</div>
													)}
												</div>
											</div>
											<div className="flex items-center gap-2 shrink-0">
												{!task.completed && (
													<button
														onClick={async () => {
															if (isTracking) {
																await stopTracking();
															} else {
																if (activeEntry) await stopTracking();
																await startTracking(task.id);
															}
														}}
														className={`p-2 rounded-lg transition-all ${
															isTracking
																? 'bg-red-500/20 text-red-400 hover:bg-red-500/30 animate-pulse'
																: 'hover:bg-white/10 text-amber-400'
														}`}
														title={isTracking ? 'Zaman takibini durdur' : 'Zaman takibini başlat'}
													>
														<span className="material-symbols-outlined text-sm">
															{isTracking ? 'stop_circle' : 'play_circle'}
														</span>
													</button>
												)}
												<button
													onClick={() => handleEdit(task)}
													className="p-2 rounded-lg hover:bg-white/10 text-amber-400"
												>
													<span className="material-symbols-outlined text-sm">edit</span>
												</button>
												<button
													onClick={() => handleDelete(task.id)}
													className="p-2 rounded-lg hover:bg-red-500/20 text-red-400"
												>
													<span className="material-symbols-outlined text-sm">delete</span>
												</button>
											</div>
										</div>
									);
								})}
							</div>
						)}
					</div>
				</div>
			</main>

			{/* Add/Edit Modal */}
			{showModal && (
				<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
					<div className="glass-card rounded-xl max-w-md w-full p-6">
						<div className="flex items-center justify-between mb-6">
							<h2 className="text-white text-2xl font-bold">
								{editingTask ? 'Görevi Düzenle' : 'Yeni Görev'}
							</h2>
							<button
								onClick={() => {
									setShowModal(false);
									setEditingTask(null);
									setTitle('');
									setDescription('');
									setDueDate('');
									setDueTime('');
									setPriority('');
									setTaskCategoryId('');
									setRecurringPattern('');
									setRecurringInterval(1);
									setRecurringEndDate('');
								}}
								className="p-2 rounded-lg hover:bg-white/10"
							>
								<span className="material-symbols-outlined text-amber-400">close</span>
							</button>
						</div>
						<form onSubmit={handleSubmit} className="space-y-4">
							<div>
								<label className="block text-sm font-medium text-stone-300 mb-1.5">
									Görev Başlığı *
								</label>
								<input
									type="text"
									value={title}
									onChange={(e) => setTitle(e.target.value)}
									placeholder="Görev başlığını girin"
									className="w-full h-11 px-4 rounded-lg bg-[#1a1a1a] border border-stone-800 focus:border-amber-500 focus:ring-amber-500/20 text-white placeholder:text-stone-500"
									required
									autoFocus
								/>
							</div>
							<div>
								<label className="block text-sm font-medium text-stone-300 mb-1.5">
									Açıklama (Opsiyonel)
								</label>
								<textarea
									value={description}
									onChange={(e) => setDescription(e.target.value)}
									placeholder="Görev hakkında detaylar..."
									rows={3}
									className="w-full px-4 py-2.5 rounded-lg bg-[#1a1a1a] border border-stone-800 focus:border-amber-500 focus:ring-amber-500/20 text-white placeholder:text-stone-500 resize-none"
								/>
							</div>
							<div className="grid grid-cols-2 gap-4">
								<div>
									<label className="block text-sm font-medium text-stone-300 mb-1.5">
										Bitiş Tarihi
									</label>
									<input
										type="date"
										value={dueDate}
										onChange={(e) => setDueDate(e.target.value)}
										className="w-full h-11 px-4 rounded-lg bg-[#1a1a1a] border border-stone-800 focus:border-amber-500 focus:ring-amber-500/20 text-white"
									/>
								</div>
								<div>
									<label className="block text-sm font-medium text-stone-300 mb-1.5">
										Saat
									</label>
									<input
										type="time"
										value={dueTime}
										onChange={(e) => setDueTime(e.target.value)}
										className="w-full h-11 px-4 rounded-lg bg-[#1a1a1a] border border-stone-800 focus:border-amber-500 focus:ring-amber-500/20 text-white"
									/>
								</div>
							</div>
							<div className="grid grid-cols-2 gap-4">
								<div>
									<label className="block text-sm font-medium text-stone-300 mb-1.5">
										Öncelik
									</label>
									<select
										value={priority}
										onChange={(e) => setPriority(e.target.value as typeof priority)}
										className="w-full h-11 px-4 rounded-lg bg-[#1a1a1a] border border-stone-800 focus:border-amber-500 focus:ring-amber-500/20 text-white"
									>
										<option value="">Öncelik Seçin</option>
										<option value="low">Düşük</option>
										<option value="medium">Orta</option>
										<option value="high">Yüksek</option>
									</select>
								</div>
								<div>
									<label className="block text-sm font-medium text-stone-300 mb-1.5">
										Tahmini Süre (dakika)
									</label>
									<input
										type="number"
										value={editingTask && 'estimatedTime' in editingTask ? (editingTask as any).estimatedTime || '' : ''}
										onChange={(e) => {
											const val = e.target.value;
											if (editingTask) {
												setEditingTask({ ...editingTask, estimatedTime: val ? parseInt(val) : undefined } as any);
											}
										}}
										placeholder="30"
										min="0"
										className="w-full h-11 px-4 rounded-lg bg-[#1a1a1a] border border-stone-800 focus:border-amber-500 focus:ring-amber-500/20 text-white placeholder:text-stone-500"
									/>
								</div>
								<div>
									<label className="block text-sm font-medium text-stone-300 mb-1.5">
										Kategori
									</label>
									<select
										value={taskCategoryId}
										onChange={(e) => setTaskCategoryId(e.target.value)}
										className="w-full h-11 px-4 rounded-lg bg-[#1a1a1a] border border-stone-800 focus:border-amber-500 focus:ring-amber-500/20 text-white"
									>
										<option value="">Kategori Seçin</option>
										{categories.map((cat) => (
											<option key={cat.id} value={cat.id}>{cat.name}</option>
										))}
									</select>
								</div>
							</div>
							<div>
								<label className="block text-sm font-medium text-stone-300 mb-1.5">
									Tekrarlama (Opsiyonel)
								</label>
								<select
									value={recurringPattern}
									onChange={(e) => setRecurringPattern(e.target.value as typeof recurringPattern)}
									className="w-full h-11 px-4 rounded-lg bg-[#1a1a1a] border border-stone-800 focus:border-amber-500 focus:ring-amber-500/20 text-white"
								>
									<option value="">Tekrarlama Yok</option>
									<option value="daily">Günlük</option>
									<option value="weekly">Haftalık</option>
									<option value="monthly">Aylık</option>
									<option value="yearly">Yıllık</option>
								</select>
								{recurringPattern && (
									<div className="mt-2 space-y-2">
										<div className="flex items-center gap-2">
											<label className="text-xs text-stone-400">Her</label>
											<input
												type="number"
												value={recurringInterval}
												onChange={(e) => setRecurringInterval(parseInt(e.target.value) || 1)}
												min="1"
												className="w-16 h-8 px-2 rounded bg-[#1a1a1a] border border-stone-800 text-white text-sm"
											/>
											<span className="text-xs text-stone-400">
												{recurringPattern === 'daily' && 'gün'}
												{recurringPattern === 'weekly' && 'hafta'}
												{recurringPattern === 'monthly' && 'ay'}
												{recurringPattern === 'yearly' && 'yıl'}
											</span>
										</div>
										<input
											type="date"
											value={recurringEndDate}
											onChange={(e) => setRecurringEndDate(e.target.value)}
											placeholder="Bitiş tarihi (opsiyonel)"
											className="w-full h-8 px-3 rounded bg-[#1a1a1a] border border-stone-800 text-white text-xs"
										/>
									</div>
								)}
							</div>
							<div className="flex gap-3 pt-4">
								<button
									type="button"
									onClick={() => {
										setShowModal(false);
										setEditingTask(null);
										setTitle('');
										setDescription('');
										setDueDate('');
										setDueTime('');
										setPriority('');
										setTaskCategoryId('');
										setRecurringPattern('');
										setRecurringInterval(1);
										setRecurringEndDate('');
									}}
									className="flex-1 px-4 py-2 rounded-lg bg-[#1a1a1a] text-white font-semibold hover:bg-white/10"
								>
									İptal
								</button>
								<button
									type="submit"
									className="flex-1 px-4 py-2 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-500/90"
								>
									{editingTask ? 'Güncelle' : 'Ekle'}
								</button>
							</div>
						</form>
					</div>
				</div>
			)}
		</div>
	);
}

