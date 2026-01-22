import React from 'react';
import { useTimeBlockingStore } from '../zustand/timeBlockingStore';
import { useTasksStore } from '../zustand/tasksStore';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import { Sidebar } from '../components/Sidebar';

const HOURS = Array.from({ length: 24 }, (_, i) => i);

export function TimeBlockingPage(): React.ReactElement {
	const { blocks, loading, error, fetchBlocks, addBlock, updateBlock, removeBlock, getBlocksByDate } = useTimeBlockingStore();
	const { tasks, fetchTasks } = useTasksStore();
	const [selectedDate, setSelectedDate] = React.useState(new Date().toISOString().split('T')[0]!);
	const [showModal, setShowModal] = React.useState(false);
	const [editingBlock, setEditingBlock] = React.useState<{ id: string; title: string; startTime: string; endTime: string; taskId?: string; description?: string } | null>(null);
	const [title, setTitle] = React.useState('');
	const [startTime, setStartTime] = React.useState('');
	const [endTime, setEndTime] = React.useState('');
	const [taskId, setTaskId] = React.useState('');
	const [description, setDescription] = React.useState('');

	React.useEffect(() => {
		fetchBlocks(selectedDate);
		fetchTasks();
	}, [selectedDate, fetchBlocks, fetchTasks]);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!title.trim() || !startTime || !endTime) return;
		if (startTime >= endTime) {
			alert('Bitiş saati başlangıç saatinden sonra olmalıdır');
			return;
		}

		try {
			if (editingBlock) {
				await updateBlock(editingBlock.id, {
					title: title.trim(),
					startTime,
					endTime,
					taskId: taskId || undefined,
					description: description.trim() || undefined,
				});
			} else {
				await addBlock({
					date: selectedDate,
					title: title.trim(),
					startTime,
					endTime,
					taskId: taskId || undefined,
					description: description.trim() || undefined,
				});
			}
			setShowModal(false);
			resetForm();
		} catch (err) {
			console.error('Zaman bloğu kaydedilirken hata:', err);
		}
	};

	const resetForm = () => {
		setEditingBlock(null);
		setTitle('');
		setStartTime('');
		setEndTime('');
		setTaskId('');
		setDescription('');
	};

	const handleEdit = (block: any) => {
		setEditingBlock(block);
		setTitle(block.title);
		setStartTime(block.startTime);
		setEndTime(block.endTime);
		setTaskId(block.taskId || '');
		setDescription(block.description || '');
		setShowModal(true);
	};

	const dateBlocks = getBlocksByDate(selectedDate);

	const getBlockPosition = (startTime: string) => {
		const [hours, minutes] = startTime.split(':').map(Number);
		return (hours * 60 + minutes) / 60; // saat cinsinden pozisyon
	};

	const getBlockHeight = (startTime: string, endTime: string) => {
		const [startH, startM] = startTime.split(':').map(Number);
		const [endH, endM] = endTime.split(':').map(Number);
		const startMinutes = startH * 60 + startM;
		const endMinutes = endH * 60 + endM;
		return (endMinutes - startMinutes) / 60; // saat cinsinden yükseklik
	};

	return (
		<div className="relative flex min-h-screen w-full">
			<Sidebar />
			<main className="flex-1 p-8 overflow-y-auto">
				<div className="max-w-7xl mx-auto space-y-6">
					<div className="flex flex-col gap-2">
						<h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">Zaman Blokları</h1>
						<p className="text-stone-400 text-base font-normal leading-normal">Gününüzü planlayın ve zamanınızı bloklara ayırın.</p>
					</div>

					<div className="flex items-center justify-between">
						<input
							type="date"
							value={selectedDate}
							onChange={(e) => setSelectedDate(e.target.value)}
							className="px-4 py-2 rounded-lg bg-[#1a1a1a] border border-stone-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
						/>
						<button
							onClick={() => {
								resetForm();
								setShowModal(true);
							}}
							className="flex items-center gap-2 px-6 py-2 bg-amber-500 text-white rounded-xl hover:bg-amber-500/90 font-semibold"
						>
							<span className="material-symbols-outlined">add</span>
							Yeni Zaman Bloğu
						</button>
					</div>

					<div className="glass-card rounded-xl p-6">
						<div className="flex items-center justify-between mb-4">
							<h2 className="text-white text-xl font-bold">
								{format(new Date(selectedDate), 'd MMMM yyyy EEEE', { locale: tr })}
							</h2>
							<p className="text-stone-400 text-sm">{dateBlocks.length} zaman bloğu</p>
						</div>

						<div className="relative">
							<div className="grid grid-cols-12 gap-2">
								<div className="col-span-1 space-y-1">
									{HOURS.map((hour) => (
										<div key={hour} className="h-16 flex items-start justify-end pr-2">
											<span className="text-stone-500 text-xs">{hour}:00</span>
										</div>
									))}
								</div>
								<div className="col-span-11 relative" style={{ minHeight: '384px' }}>
									{dateBlocks.map((block) => {
										const top = getBlockPosition(block.startTime) * 64; // 64px per hour
										const height = getBlockHeight(block.startTime, block.endTime) * 64;
										const task = block.taskId ? tasks.find(t => t.id === block.taskId) : null;
										return (
											<div
												key={block.id}
												className="absolute left-0 right-0 rounded-lg p-2 glass-card-hover border border-amber-500/30 hover:border-amber-500/50 transition-all group"
												style={{
													top: `${top}px`,
													height: `${height}px`,
													backgroundColor: task?.categoryId ? 'rgba(251, 191, 36, 0.1)' : 'rgba(31, 28, 20, 0.75)',
												}}
											>
												<div className="flex items-start justify-between h-full">
													<div className="flex-1 min-w-0 cursor-pointer" onClick={() => handleEdit(block)}>
														<p className="text-white text-sm font-semibold truncate">{block.title}</p>
														<p className="text-stone-400 text-xs">
															{block.startTime} - {block.endTime}
														</p>
														{task && (
															<p className="text-amber-400 text-xs mt-1 truncate">{task.title}</p>
														)}
													</div>
													<button
														onClick={(e) => {
															e.stopPropagation();
															if (confirm('Bu zaman bloğunu silmek istediğinize emin misiniz?')) {
																removeBlock(block.id);
															}
														}}
														className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-red-500/20 text-red-400 transition-opacity"
														title="Sil"
													>
														<span className="material-symbols-outlined text-sm">delete</span>
													</button>
												</div>
											</div>
										);
									})}
									{HOURS.map((hour) => (
										<div key={hour} className="h-16 border-b border-stone-800/50"></div>
									))}
								</div>
							</div>
						</div>
					</div>
				</div>
			</main>

			{showModal && (
				<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
					<div className="glass-card rounded-xl max-w-md w-full p-6">
						<div className="flex items-center justify-between mb-6">
							<h2 className="text-white text-2xl font-bold">
								{editingBlock ? 'Zaman Bloğunu Düzenle' : 'Yeni Zaman Bloğu'}
							</h2>
							<button
								onClick={() => {
									setShowModal(false);
									resetForm();
								}}
								className="p-2 rounded-lg hover:bg-white/10"
							>
								<span className="material-symbols-outlined text-amber-400">close</span>
							</button>
						</div>
						<form onSubmit={handleSubmit} className="space-y-4">
							<div>
								<label className="block text-sm font-medium text-stone-300 mb-1.5">Başlık *</label>
								<input
									type="text"
									value={title}
									onChange={(e) => setTitle(e.target.value)}
									placeholder="Zaman bloğu başlığı"
									className="w-full h-11 px-4 rounded-lg bg-[#1a1a1a] border border-stone-800 focus:border-amber-500 focus:ring-amber-500/20 text-white placeholder:text-stone-500"
									required
									autoFocus
								/>
							</div>
							<div className="grid grid-cols-2 gap-4">
								<div>
									<label className="block text-sm font-medium text-stone-300 mb-1.5">Başlangıç *</label>
									<input
										type="time"
										value={startTime}
										onChange={(e) => setStartTime(e.target.value)}
										className="w-full h-11 px-4 rounded-lg bg-[#1a1a1a] border border-stone-800 focus:border-amber-500 focus:ring-amber-500/20 text-white"
										required
									/>
								</div>
								<div>
									<label className="block text-sm font-medium text-stone-300 mb-1.5">Bitiş *</label>
									<input
										type="time"
										value={endTime}
										onChange={(e) => setEndTime(e.target.value)}
										className="w-full h-11 px-4 rounded-lg bg-[#1a1a1a] border border-stone-800 focus:border-amber-500 focus:ring-amber-500/20 text-white"
										required
									/>
								</div>
							</div>
							<div>
								<label className="block text-sm font-medium text-stone-300 mb-1.5">Görev (Opsiyonel)</label>
								<select
									value={taskId}
									onChange={(e) => setTaskId(e.target.value)}
									className="w-full h-11 px-4 rounded-lg bg-[#1a1a1a] border border-stone-800 focus:border-amber-500 focus:ring-amber-500/20 text-white"
								>
									<option value="">Görev Seçin</option>
									{tasks.filter(t => !t.completed).map((task) => (
										<option key={task.id} value={task.id}>{task.title}</option>
									))}
								</select>
							</div>
							<div>
								<label className="block text-sm font-medium text-stone-300 mb-1.5">Açıklama</label>
								<textarea
									value={description}
									onChange={(e) => setDescription(e.target.value)}
									placeholder="Açıklama..."
									rows={3}
									className="w-full px-4 py-2.5 rounded-lg bg-[#1a1a1a] border border-stone-800 focus:border-amber-500 focus:ring-amber-500/20 text-white placeholder:text-stone-500 resize-none"
								/>
							</div>
							<div className="flex gap-3 pt-4">
								<button
									type="button"
									onClick={() => {
										setShowModal(false);
										resetForm();
									}}
									className="flex-1 px-4 py-2 rounded-lg bg-[#1a1a1a] text-white font-semibold hover:bg-white/10"
								>
									İptal
								</button>
								<button
									type="submit"
									className="flex-1 px-4 py-2 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-500/90"
								>
									{editingBlock ? 'Güncelle' : 'Ekle'}
								</button>
							</div>
						</form>
					</div>
				</div>
			)}
		</div>
	);
}

