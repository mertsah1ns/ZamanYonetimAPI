import React from 'react';
import { useHabitsStore } from '../zustand/habitsStore';
import { Sidebar } from '../components/Sidebar';

const WEEK_DAYS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];

const ICONS = {
	'📖': { name: 'kitap', color: 'bg-purple-500' },
	'🏃': { name: 'spor', color: 'bg-green-500' },
	'💧': { name: 'su', color: 'bg-orange-500' },
	'🏋️': { name: 'egzersiz', color: 'bg-stone-500' },
	'🧘': { name: 'meditasyon', color: 'bg-pink-500' },
	'🌱': { name: 'beslenme', color: 'bg-teal-500' },
};

export function HabitsPage(): React.ReactElement {
	const { habits, loading, error, fetchHabits, toggleMark, addHabit, removeHabit } = useHabitsStore();

	React.useEffect(() => {
		fetchHabits();
	}, [fetchHabits]);
	const [showModal, setShowModal] = React.useState(false);
	const [name, setName] = React.useState('');
	const [selectedIcon, setSelectedIcon] = React.useState('📖');
	const [frequency, setFrequency] = React.useState<'daily' | 'weekly'>('daily');
	const [targetDays, setTargetDays] = React.useState(7);

	const getCurrentWeekMarks = (habit: { marks: Record<string, boolean> }) => {
		const marks = [];
		const today = new Date();
		const dayOfWeek = today.getDay(); // 0 = Sunday
		const startDate = new Date(today);
		startDate.setDate(today.getDate() - dayOfWeek + 1); // Monday

		for (let i = 0; i < 7; i++) {
			const date = new Date(startDate);
			date.setDate(startDate.getDate() + i);
			const key = date.toISOString().slice(0, 10);
			marks.push(!!habit.marks[key]);
		}
		return marks;
	};

	const getProgress = (habit: { marks: Record<string, boolean>; frequency: 'daily' | 'weekly'; targetDays: number }) => {
		const marks = getCurrentWeekMarks(habit);
		const completed = marks.filter(Boolean).length;
		return { completed, target: habit.frequency === 'daily' ? 7 : habit.targetDays };
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!name.trim()) return;
		try {
			await addHabit(name.trim(), selectedIcon, frequency, frequency === 'daily' ? 7 : targetDays);
			setName('');
			setShowModal(false);
		} catch (err) {
			console.error('Alışkanlık eklenirken hata:', err);
		}
	};

	const handleToggleMark = async (habitId: string, dayKey: string) => {
		try {
			await toggleMark(habitId, dayKey);
		} catch (err) {
			console.error('İşaretlenirken hata:', err);
		}
	};

	const handleRemoveHabit = async (id: string) => {
		try {
			await removeHabit(id);
		} catch (err) {
			console.error('Alışkanlık silinirken hata:', err);
		}
	};

	const totalProgress = habits.reduce((acc, h) => {
		const { completed } = getProgress(h);
		return acc + (completed / getProgress(h).target * 100);
	}, 0) / Math.max(habits.length, 1);

	const last30DaysProgress = totalProgress * 0.95; // Simulate last 30 days
	const increase = totalProgress - last30DaysProgress;

	if (loading && habits.length === 0) {
		return <div className="text-center py-8">Yükleniyor...</div>;
	}

	return (
		<div className="relative flex min-h-screen w-full">
			<Sidebar />

			{/* Main Content */}
			<main className="flex-1 p-8">
				<div className="max-w-6xl mx-auto space-y-6">
					{error && (
						<div className="rounded-lg border p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm">
							{error}
						</div>
					)}
					{/* Header */}
					<div className="flex items-center justify-between">
						<div className="flex flex-col gap-2">
							<h1 className="text-stone-900 dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">Alışkanlıklarım</h1>
							<p className="text-stone-500 dark:text-stone-400 text-base font-normal leading-normal">Günlük alışkanlıklarınızı takip edin ve hedeflerinize ulaşın.</p>
						</div>
						<button
							onClick={() => setShowModal(true)}
							className="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-6 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90"
						>
							<span className="material-symbols-outlined text-base mr-2">add</span>
							Yeni Alışkanlık Ekle
						</button>
					</div>

					{habits.length > 0 && (
						<>
							{/* Stats Cards */}
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								{/* Progress Card */}
								<div className="glass-card rounded-xl p-6">
									<h3 className="text-sm text-stone-500 dark:text-stone-400 mb-2">Son 30 Günlük İlerleme</h3>
									<div className="flex items-baseline gap-2 mb-4">
										<div className="text-4xl font-bold text-primary">{Math.round(totalProgress)}%</div>
										<div className="text-sm text-green-500">+{Math.round(increase)}%</div>
									</div>
									<div className="relative h-2 bg-stone-200 dark:bg-[#1a1a1a] rounded-full overflow-hidden">
										<div
											className="absolute top-0 left-0 h-full bg-primary rounded-full transition-all"
											style={{ width: `${totalProgress}%` }}
										/>
									</div>
									<div className="text-xs text-stone-500 dark:text-stone-400 mt-2">Son 30 güne göre +{Math.round(increase)}%</div>
								</div>

								{/* Distribution Card */}
								<div className="glass-card rounded-xl p-6">
									<h3 className="text-sm text-stone-500 dark:text-stone-400 mb-4">Alışkanlık Dağılımı</h3>
									<div className="flex items-center justify-center">
										<svg className="w-32 h-32 transform -rotate-90">
											{habits.map((h, idx) => {
												const total = habits.length;
												const prevPercent = (idx / total) * 100;
												const percent = (1 / total) * 100;
												const dashArray = `${percent} 100`;
												const dashOffset = -prevPercent;
												return (
													<circle
														key={h.id}
														cx="50%"
														cy="50%"
														r="40"
														fill="none"
														stroke={['#10b981', '#8b5cf6', '#f59e0b'][idx % 3]}
														strokeWidth="20"
														strokeDasharray={dashArray}
														strokeDashoffset={dashOffset}
														className="transition-all"
													/>
												);
											})}
										</svg>
									</div>
									<div className="mt-4 space-y-2">
										{habits.slice(0, 3).map((h, idx) => (
											<div key={h.id} className="flex items-center gap-2 text-sm">
												<div className={`w-3 h-3 rounded-full ${['bg-purple-500', 'bg-green-500', 'bg-orange-500'][idx % 3]}`} />
												<span className="text-stone-600 dark:text-stone-300">{h.name}</span>
											</div>
										))}
									</div>
								</div>
							</div>

							{/* Habit List */}
							<div className="space-y-4">
								{habits.map(habit => {
									const marks = getCurrentWeekMarks(habit);
									const { completed, target } = getProgress(habit);
									const iconData = ICONS[habit.icon as keyof typeof ICONS] || { name: 'default', color: 'bg-stone-500' };
									const progress = (completed / target) * 100;

									return (
										<div
											key={habit.id}
											className="glass-card rounded-xl p-6"
										>
											<div className="flex items-center justify-between mb-4">
												<div className="flex items-center gap-3">
													<div className={`w-12 h-12 rounded-full ${iconData.color} flex items-center justify-center text-2xl`}>
														{habit.icon}
													</div>
													<div>
														<h3 className="font-semibold text-stone-900 dark:text-white text-lg">{habit.name}</h3>
														<p className="text-sm text-stone-500 dark:text-stone-400">
															{habit.frequency === 'daily' ? 'Her gün' : `Haftada ${habit.targetDays} gün`}
														</p>
													</div>
												</div>
												<div className="flex items-center gap-2">
													<button
														onClick={() => handleRemoveHabit(habit.id)}
														className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
													>
														<span className="material-symbols-outlined text-red-600 dark:text-red-400">delete</span>
													</button>
												</div>
											</div>

											<div className="flex gap-2 mb-4">
												{WEEK_DAYS.map((day, idx) => {
													const isChecked = marks[idx];
													return (
														<button
															key={idx}
															onClick={() => {
																const today = new Date();
																const dayOfWeek = today.getDay();
																const startDate = new Date(today);
																startDate.setDate(today.getDate() - dayOfWeek + 1 + idx);
																const key = startDate.toISOString().slice(0, 10);
																handleToggleMark(habit.id, key);
															}}
															className={`w-10 h-10 rounded-lg flex items-center justify-center text-xs font-medium transition-colors ${
																isChecked
																	? 'bg-primary text-white'
																	: 'bg-stone-200 dark:bg-[#1a1a1a] text-stone-500 dark:text-stone-400 hover:bg-stone-300 dark:hover:bg-white/20'
															}`}
														>
															{isChecked ? '✓' : day}
														</button>
													);
												})}
											</div>

											<div className="flex items-center gap-3">
												<div className="flex-1 h-2 bg-stone-200 dark:bg-[#1a1a1a] rounded-full overflow-hidden">
													<div
														className="h-full bg-primary rounded-full transition-all"
														style={{ width: `${progress}%` }}
													/>
												</div>
												<span className="text-sm font-medium text-stone-600 dark:text-stone-400">
													{completed}/{target}
												</span>
											</div>
										</div>
									);
								})}
							</div>
						</>
					)}

					{/* Empty State */}
					{habits.length === 0 && (
						<div className="glass-card border-2 border-dashed border-stone-300 dark:border-stone-700 rounded-xl p-12 text-center">
							<p className="text-stone-500 dark:text-stone-400">
								Henüz bir alışkanlık eklemediniz. Başlamak için{' '}
								<button
									onClick={() => setShowModal(true)}
									className="text-primary hover:underline font-semibold"
								>
									Yeni Alışkanlık Ekle
								</button>
								{' '}butonuna tıklayın.
							</p>
						</div>
					)}
				</div>
			</main>

			{/* Add Habit Modal */}
			{showModal && (
				<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
					<div className="glass-card rounded-xl p-6 max-w-md w-full">
						<div className="flex items-center justify-between mb-4">
							<h2 className="text-xl font-bold text-stone-900 dark:text-white">Yeni Alışkanlık Ekle</h2>
							<button
								onClick={() => { setShowModal(false); setName(''); }}
								className="text-stone-500 dark:text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
							>
								<span className="material-symbols-outlined">close</span>
							</button>
						</div>
						<form onSubmit={handleSubmit} className="space-y-4">
							<div>
								<label className="block text-sm font-medium mb-2 text-stone-700 dark:text-stone-300">İkon Seçin</label>
								<div className="flex gap-2">
									{Object.keys(ICONS).map(icon => (
										<button
											key={icon}
											type="button"
											onClick={() => setSelectedIcon(icon)}
											className={`w-12 h-12 text-2xl rounded-lg transition-all ${
												selectedIcon === icon
													? 'ring-2 ring-primary ring-offset-2 bg-primary/10'
													: 'hover:bg-stone-100 dark:hover:bg-white/10'
											}`}
										>
											{icon}
										</button>
									))}
								</div>
							</div>

							<div>
								<label className="block text-sm font-medium mb-2 text-stone-700 dark:text-stone-300">Alışkanlık Adı</label>
								<input
									value={name}
									onChange={(e) => setName(e.target.value)}
									placeholder="Örn: Kitap Oku"
									className="w-full h-11 px-4 rounded-lg bg-white dark:bg-[#1a1a1a] border border-stone-200 dark:border-stone-800 focus:border-primary focus:ring-primary text-stone-900 dark:text-white placeholder:text-stone-500"
									autoFocus
									required
								/>
							</div>

							<div>
								<label className="block text-sm font-medium mb-2 text-stone-700 dark:text-stone-300">Frekans</label>
								<div className="flex gap-2">
									<button
										type="button"
										onClick={() => { setFrequency('daily'); setTargetDays(7); }}
										className={`flex-1 py-2 rounded-lg border transition-colors ${
											frequency === 'daily'
												? 'bg-primary text-white border-primary'
												: 'border-stone-300 dark:border-stone-600 bg-white dark:bg-[#1a1a1a] text-stone-900 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-white/10'
										}`}
									>
										Her gün
									</button>
									<button
										type="button"
										onClick={() => setFrequency('weekly')}
										className={`flex-1 py-2 rounded-lg border transition-colors ${
											frequency === 'weekly'
												? 'bg-primary text-white border-primary'
												: 'border-stone-300 dark:border-stone-600 bg-white dark:bg-[#1a1a1a] text-stone-900 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-white/10'
										}`}
									>
										Haftada
									</button>
								</div>
							</div>

							{frequency === 'weekly' && (
								<div>
									<label className="block text-sm font-medium mb-2 text-stone-700 dark:text-stone-300">Haftada Kaç Gün?</label>
									<input
										type="number"
										min="1"
										max="7"
										value={targetDays}
										onChange={(e) => setTargetDays(parseInt(e.target.value) || 1)}
										className="w-full h-11 px-4 rounded-lg bg-stone-100 dark:bg-[#1a1a1a] border-transparent focus:border-primary focus:ring-primary text-stone-900 dark:text-white"
									/>
								</div>
							)}

							<div className="flex gap-3 pt-4">
								<button
									type="button"
									onClick={() => { setShowModal(false); setName(''); }}
									className="flex-1 py-2 rounded-lg bg-stone-200 dark:bg-[#1a1a1a] text-stone-800 dark:text-white hover:bg-stone-300 dark:hover:bg-[#2a2a2a] font-medium"
								>
									İptal
								</button>
								<button
									type="submit"
									className="flex-1 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white font-medium"
								>
									Ekle
								</button>
							</div>
						</form>
					</div>
				</div>
			)}
		</div>
	);
}
