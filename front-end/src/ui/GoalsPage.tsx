import React from 'react';
import { useGoalsStore } from '../zustand/goalsStore';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import { Sidebar } from '../components/Sidebar';

export function GoalsPage(): React.ReactElement {
	const { goals, loading, error, fetchGoals, addGoal, updateGoal, removeGoal } = useGoalsStore();
	const [showModal, setShowModal] = React.useState(false);
	const [title, setTitle] = React.useState('');
	const [description, setDescription] = React.useState('');
	const [targetDate, setTargetDate] = React.useState('');
	const [type, setType] = React.useState<'short' | 'long'>('short');

	React.useEffect(() => {
		fetchGoals();
	}, [fetchGoals]);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!title.trim()) return;
		try {
			await addGoal(title.trim(), description.trim() || undefined, targetDate || undefined, type);
			setTitle('');
			setDescription('');
			setTargetDate('');
			setType('short');
			setShowModal(false);
		} catch (err) {
			console.error('Hedef eklenirken hata:', err);
		}
	};

	const shortTermGoals = goals.filter(g => g.type === 'short');
	const longTermGoals = goals.filter(g => g.type === 'long');

	return (
		<div className="relative flex min-h-screen w-full">
			<Sidebar />
			<main className="flex-1 p-8 overflow-y-auto">
				<div className="max-w-6xl mx-auto space-y-6">
					<div className="flex items-center justify-between">
						<div className="flex flex-col gap-2">
							<h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">Hedefler</h1>
							<p className="text-stone-400 text-base font-normal leading-normal">Kısa ve uzun vadeli hedeflerinizi takip edin.</p>
						</div>
						<button
							onClick={() => setShowModal(true)}
							className="flex items-center gap-2 px-6 py-2 bg-amber-500 text-white rounded-xl hover:bg-amber-500/90 font-semibold"
						>
							<span className="material-symbols-outlined">add</span>
							Yeni Hedef
						</button>
					</div>

					<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
						<div className="glass-card rounded-xl p-6">
							<h2 className="text-white text-2xl font-bold mb-4">Kısa Vadeli Hedefler</h2>
							<div className="space-y-4">
								{shortTermGoals.map((goal) => (
									<div key={goal.id} className="glass-card-sm p-4 rounded-lg">
										<div className="flex items-start justify-between mb-2">
											<div className="flex-1">
												<h3 className="text-white font-semibold">{goal.title}</h3>
												{goal.description && (
													<p className="text-stone-400 text-sm mt-1">{goal.description}</p>
												)}
											</div>
											<button
												onClick={() => removeGoal(goal.id)}
												className="p-2 rounded-lg hover:bg-red-500/20 text-red-400"
											>
												<span className="material-symbols-outlined text-sm">delete</span>
											</button>
										</div>
										<div className="space-y-2">
											<div className="flex items-center justify-between text-sm">
												<span className="text-stone-400">İlerleme</span>
												<span className="text-white font-semibold">{goal.progress}%</span>
											</div>
											<div className="w-full h-2 bg-stone-800 rounded-full overflow-hidden">
												<div
													className="h-full rounded-full transition-all bg-amber-500"
													style={{ width: `${goal.progress}%` }}
												/>
											</div>
											{goal.targetDate && (
												<p className="text-stone-400 text-xs">
													Hedef: {format(new Date(goal.targetDate), 'd MMMM yyyy', { locale: tr })}
												</p>
											)}
										</div>
									</div>
								))}
								{shortTermGoals.length === 0 && (
									<div className="text-center py-8 text-stone-500 text-sm">
										Kısa vadeli hedef yok
									</div>
								)}
							</div>
						</div>

						<div className="glass-card rounded-xl p-6">
							<h2 className="text-white text-2xl font-bold mb-4">Uzun Vadeli Hedefler</h2>
							<div className="space-y-4">
								{longTermGoals.map((goal) => (
									<div key={goal.id} className="glass-card-sm p-4 rounded-lg">
										<div className="flex items-start justify-between mb-2">
											<div className="flex-1">
												<h3 className="text-white font-semibold">{goal.title}</h3>
												{goal.description && (
													<p className="text-stone-400 text-sm mt-1">{goal.description}</p>
												)}
											</div>
											<button
												onClick={() => removeGoal(goal.id)}
												className="p-2 rounded-lg hover:bg-red-500/20 text-red-400"
											>
												<span className="material-symbols-outlined text-sm">delete</span>
											</button>
										</div>
										<div className="space-y-2">
											<div className="flex items-center justify-between text-sm">
												<span className="text-stone-400">İlerleme</span>
												<span className="text-white font-semibold">{goal.progress}%</span>
											</div>
											<div className="w-full h-2 bg-stone-800 rounded-full overflow-hidden">
												<div
													className="h-full rounded-full transition-all bg-blue-500"
													style={{ width: `${goal.progress}%` }}
												/>
											</div>
											{goal.targetDate && (
												<p className="text-stone-400 text-xs">
													Hedef: {format(new Date(goal.targetDate), 'd MMMM yyyy', { locale: tr })}
												</p>
											)}
										</div>
									</div>
								))}
								{longTermGoals.length === 0 && (
									<div className="text-center py-8 text-stone-500 text-sm">
										Uzun vadeli hedef yok
									</div>
								)}
							</div>
						</div>
					</div>
				</div>
			</main>

			{showModal && (
				<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
					<div className="glass-card rounded-xl max-w-md w-full p-6">
						<div className="flex items-center justify-between mb-6">
							<h2 className="text-white text-2xl font-bold">Yeni Hedef</h2>
							<button onClick={() => setShowModal(false)} className="p-2 rounded-lg hover:bg-white/10">
								<span className="material-symbols-outlined text-amber-400">close</span>
							</button>
						</div>
						<form onSubmit={handleSubmit} className="space-y-4">
							<div>
								<label className="block text-sm font-medium text-stone-300 mb-1.5">Hedef Başlığı *</label>
								<input
									type="text"
									value={title}
									onChange={(e) => setTitle(e.target.value)}
									placeholder="Hedef başlığını girin"
									className="w-full h-11 px-4 rounded-lg bg-[#1a1a1a] border border-stone-800 focus:border-amber-500 focus:ring-amber-500/20 text-white placeholder:text-stone-500"
									required
									autoFocus
								/>
							</div>
							<div>
								<label className="block text-sm font-medium text-stone-300 mb-1.5">Açıklama</label>
								<textarea
									value={description}
									onChange={(e) => setDescription(e.target.value)}
									placeholder="Hedef açıklaması..."
									rows={3}
									className="w-full px-4 py-2.5 rounded-lg bg-[#1a1a1a] border border-stone-800 focus:border-amber-500 focus:ring-amber-500/20 text-white placeholder:text-stone-500 resize-none"
								/>
							</div>
							<div className="grid grid-cols-2 gap-4">
								<div>
									<label className="block text-sm font-medium text-stone-300 mb-1.5">Hedef Tarihi</label>
									<input
										type="date"
										value={targetDate}
										onChange={(e) => setTargetDate(e.target.value)}
										className="w-full h-11 px-4 rounded-lg bg-[#1a1a1a] border border-stone-800 focus:border-amber-500 focus:ring-amber-500/20 text-white"
									/>
								</div>
								<div>
									<label className="block text-sm font-medium text-stone-300 mb-1.5">Tip</label>
									<select
										value={type}
										onChange={(e) => setType(e.target.value as 'short' | 'long')}
										className="w-full h-11 px-4 rounded-lg bg-[#1a1a1a] border border-stone-800 focus:border-amber-500 focus:ring-amber-500/20 text-white"
									>
										<option value="short">Kısa Vadeli</option>
										<option value="long">Uzun Vadeli</option>
									</select>
								</div>
							</div>
							<div className="flex gap-3 pt-4">
								<button
									type="button"
									onClick={() => setShowModal(false)}
									className="flex-1 px-4 py-2 rounded-lg bg-[#1a1a1a] text-white font-semibold hover:bg-white/10"
								>
									İptal
								</button>
								<button
									type="submit"
									className="flex-1 px-4 py-2 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-500/90"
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

