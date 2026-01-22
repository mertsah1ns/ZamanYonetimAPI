import React from 'react';
import { useMeetingsStore } from '../zustand/meetingsStore';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import { Sidebar } from '../components/Sidebar';

export function MeetingsPage(): React.ReactElement {
	const { meetings, loading, error, fetchMeetings, addMeeting, removeMeeting } = useMeetingsStore();
	const [title, setTitle] = React.useState('');
	const [datetime, setDatetime] = React.useState('');
	const [isSubmitting, setIsSubmitting] = React.useState(false);

	React.useEffect(() => {
		fetchMeetings();
	}, [fetchMeetings]);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!title.trim() || !datetime) return;
		setIsSubmitting(true);
		try {
			await addMeeting(title.trim(), datetime);
			setTitle('');
			setDatetime('');
		} catch (err) {
			console.error('Toplantı eklenirken hata:', err);
		} finally {
			setIsSubmitting(false);
		}
	};

	const handleDelete = async (id: string) => {
		if (confirm('Bu toplantıyı silmek istediğinize emin misiniz?')) {
			try {
				await removeMeeting(id);
			} catch (err) {
				console.error('Toplantı silinirken hata:', err);
			}
		}
	};

	const upcomingMeetings = React.useMemo(() => {
		return meetings
			.filter(m => new Date(m.datetime) >= new Date())
			.sort((a, b) => new Date(a.datetime).getTime() - new Date(b.datetime).getTime());
	}, [meetings]);

	const pastMeetings = React.useMemo(() => {
		return meetings
			.filter(m => new Date(m.datetime) < new Date())
			.sort((a, b) => new Date(b.datetime).getTime() - new Date(a.datetime).getTime());
	}, [meetings]);

	if (loading && meetings.length === 0) {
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
					<div className="flex flex-col gap-2">
						<h1 className="text-stone-900 dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">Toplantılarım</h1>
						<p className="text-stone-500 dark:text-stone-400 text-base font-normal leading-normal">Yaklaşan ve geçmiş toplantılarınızı görüntüleyin ve yönetin.</p>
					</div>

					{/* Add Meeting Form */}
					<div className="glass-card p-6 rounded-xl">
						<h2 className="text-lg font-bold text-stone-900 dark:text-white mb-4">Yeni Toplantı Ekle</h2>
						<form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-[1fr,220px,auto] gap-4">
							<input 
								value={title} 
								onChange={e=>setTitle(e.target.value)} 
								placeholder="Toplantı başlığı" 
								className="h-11 px-4 rounded-lg bg-white dark:bg-[#1a1a1a] border border-stone-200 dark:border-stone-800 focus:border-primary focus:ring-primary text-stone-900 dark:text-white placeholder:text-stone-500" 
								disabled={isSubmitting}
								required
							/>
							<input 
								type="datetime-local" 
								value={datetime} 
								onChange={e=>setDatetime(e.target.value)} 
								className="h-11 px-4 rounded-lg bg-stone-100 dark:bg-[#1a1a1a] border-transparent focus:border-primary focus:ring-primary text-stone-900 dark:text-white" 
								disabled={isSubmitting}
								required
							/>
							<button 
								type="submit"
								className="h-11 px-6 rounded-lg bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 disabled:opacity-50" 
								disabled={isSubmitting}
							>
								{isSubmitting ? 'Ekleniyor...' : 'Ekle'}
							</button>
						</form>
					</div>

					{/* Upcoming Meetings */}
					{upcomingMeetings.length > 0 && (
						<div className="space-y-4">
							<h2 className="text-xl font-bold text-stone-900 dark:text-white">Yaklaşan Toplantılar</h2>
							<div className="space-y-3">
								{upcomingMeetings.map(m => {
									const date = new Date(m.datetime);
									return (
										<div key={m.id} className="glass-card-sm p-4 rounded-xl flex items-center justify-between">
											<div className="flex items-center gap-4">
												<div className="flex flex-col items-center justify-center bg-primary/20 text-primary p-2 rounded-lg w-16 shrink-0">
													<span className="text-xs font-bold">{format(date, 'MMM', { locale: tr })}</span>
													<span className="text-2xl font-bold">{format(date, 'd')}</span>
												</div>
												<div>
													<p className="font-semibold text-stone-900 dark:text-white">{m.title}</p>
													<p className="text-sm text-stone-500 dark:text-stone-400">{format(date, 'EEEE, HH:mm', { locale: tr })}</p>
												</div>
											</div>
											<button 
												onClick={()=>handleDelete(m.id)} 
												className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
											>
												<span className="material-symbols-outlined">delete</span>
											</button>
										</div>
									);
								})}
							</div>
						</div>
					)}

					{/* Past Meetings */}
					{pastMeetings.length > 0 && (
						<div className="space-y-4">
							<h2 className="text-xl font-bold text-stone-900 dark:text-white">Geçmiş Toplantılar</h2>
							<div className="space-y-3">
								{pastMeetings.map(m => {
									const date = new Date(m.datetime);
									return (
										<div key={m.id} className="glass-card-sm p-4 rounded-xl flex items-center justify-between opacity-60">
											<div className="flex items-center gap-4">
												<div className="flex flex-col items-center justify-center bg-stone-200 dark:bg-white/10 text-stone-700 dark:text-white p-2 rounded-lg w-16 shrink-0">
													<span className="text-xs font-bold">{format(date, 'MMM', { locale: tr })}</span>
													<span className="text-2xl font-bold">{format(date, 'd')}</span>
												</div>
												<div>
													<p className="font-semibold text-stone-900 dark:text-white">{m.title}</p>
													<p className="text-sm text-stone-500 dark:text-stone-400">{format(date, 'EEEE, HH:mm', { locale: tr })}</p>
												</div>
											</div>
											<button 
												onClick={()=>handleDelete(m.id)} 
												className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
											>
												<span className="material-symbols-outlined">delete</span>
											</button>
										</div>
									);
								})}
							</div>
						</div>
					)}

					{/* Empty State */}
					{meetings.length === 0 && !loading && (
						<div className="text-center py-12 bg-stone-100 dark:bg-[#121212] rounded-xl">
							<span className="material-symbols-outlined text-6xl text-stone-400 dark:text-stone-600 mb-4 block">event_busy</span>
							<p className="text-stone-500 dark:text-stone-400">Henüz toplantı yok</p>
						</div>
					)}
				</div>
			</main>
		</div>
	);
}
