import React from 'react';
import { useTasksStore } from '../zustand/tasksStore';
import { Sidebar } from '../components/Sidebar';

type Quadrant = 'urgent-important' | 'not-urgent-important' | 'urgent-not-important' | 'not-urgent-not-important';

export function EisenhowerMatrixPage(): React.ReactElement {
	const { tasks, fetchTasks } = useTasksStore();

	React.useEffect(() => {
		fetchTasks();
	}, [fetchTasks]);

	const getQuadrant = (task: any): Quadrant => {
		const isUrgent = task.dueDate && new Date(task.dueDate) <= new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);
		const isImportant = task.priority === 'high' || task.priority === 'medium';
		
		if (isUrgent && isImportant) return 'urgent-important';
		if (!isUrgent && isImportant) return 'not-urgent-important';
		if (isUrgent && !isImportant) return 'urgent-not-important';
		return 'not-urgent-not-important';
	};

	const quadrants = {
		'urgent-important': { title: 'Acil ve Önemli', colorClass: 'text-red-400', tasks: tasks.filter(t => !t.completed && getQuadrant(t) === 'urgent-important') },
		'not-urgent-important': { title: 'Önemli ama Acil Değil', colorClass: 'text-amber-400', tasks: tasks.filter(t => !t.completed && getQuadrant(t) === 'not-urgent-important') },
		'urgent-not-important': { title: 'Acil ama Önemli Değil', colorClass: 'text-yellow-400', tasks: tasks.filter(t => !t.completed && getQuadrant(t) === 'urgent-not-important') },
		'not-urgent-not-important': { title: 'Ne Acil Ne Önemli', colorClass: 'text-blue-400', tasks: tasks.filter(t => !t.completed && getQuadrant(t) === 'not-urgent-not-important') },
	};

	return (
		<div className="relative flex min-h-screen w-full">
			<Sidebar />
			<main className="flex-1 p-8 overflow-y-auto">
				<div className="max-w-7xl mx-auto space-y-6">
					<div className="flex flex-col gap-2">
						<h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">Eisenhower Matrisi</h1>
						<p className="text-stone-400 text-base font-normal leading-normal">Görevlerinizi önem ve aciliyet durumuna göre organize edin.</p>
					</div>

					<div className="grid grid-cols-2 gap-4">
						{Object.entries(quadrants).map(([key, quadrant]) => (
							<div key={key} className="glass-card rounded-xl p-6">
								<h2 className={`${quadrant.colorClass} text-xl font-bold mb-4`}>{quadrant.title}</h2>
								<div className="space-y-2 min-h-[300px]">
									{quadrant.tasks.map((task) => (
										<div
											key={task.id}
											className="glass-card-sm p-3 rounded-lg hover:bg-white/5"
										>
											<p className="text-white font-medium">{task.title}</p>
											{task.dueDate && (
												<p className="text-stone-400 text-xs mt-1">
													{new Date(task.dueDate).toLocaleDateString('tr-TR')}
												</p>
											)}
										</div>
									))}
									{quadrant.tasks.length === 0 && (
										<div className="text-center py-8 text-stone-500 text-sm">
											Bu bölümde görev yok
										</div>
									)}
								</div>
							</div>
						))}
					</div>
				</div>
			</main>
		</div>
	);
}

