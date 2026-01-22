import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useCalendarStore } from '../zustand/calendarStore';
import { Sidebar } from '../components/Sidebar';

export function EventCreatePage(): React.ReactElement {
	const navigate = useNavigate();
	const [searchParams] = useSearchParams();
	const { addEvent } = useCalendarStore();
	const [title, setTitle] = React.useState('');
	const [date, setDate] = React.useState<string>('');
	const [time, setTime] = React.useState<string>('');
	const [location, setLocation] = React.useState('');
	const [description, setDescription] = React.useState('');

	React.useEffect(() => {
		const dateParam = searchParams.get('date');
		const d = dateParam ? new Date(dateParam) : new Date();
		const dateStr = d.toISOString().split('T')[0];
		const timeStr = d.toTimeString().slice(0, 5);
		setDate(dateStr);
		setTime(timeStr);
	}, [searchParams]);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!title.trim() || !date || !time) return;
		const datetime = new Date(`${date}T${time}`);
		try {
			await addEvent(datetime.toISOString(), title.trim());
			navigate('/');
		} catch (err) {
			console.error('Etkinlik eklenirken hata:', err);
		}
	};

	return (
		<div className="relative flex min-h-screen w-full">
			<Sidebar />

			<main className="flex-1 p-4 md:p-8 overflow-y-auto">
				<div className="max-w-5xl mx-auto flex flex-col gap-8">
					{/* Header Section */}
					<div className="flex flex-wrap items-center justify-between gap-4">
						<div className="flex flex-col gap-2">
							<div className="flex items-center gap-3">
								<div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg">
									<span className="material-symbols-outlined text-white text-2xl">event</span>
								</div>
								<h1 className="text-stone-900 dark:text-white text-4xl font-black tracking-[-0.033em]">
									Yeni Etkinlik Oluştur
								</h1>
							</div>
							<p className="text-stone-500 dark:text-stone-400 text-base font-normal leading-normal ml-16">
								Takviminize yeni bir etkinlik eklemek için aşağıdaki formu doldurun.
							</p>
						</div>
						<button
							onClick={() => navigate('/')}
							className="flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-stone-100 dark:hover:bg-white/10 text-stone-700 dark:text-stone-300 transition-colors border border-stone-200 dark:border-stone-800"
						>
							<span className="material-symbols-outlined text-sm">close</span>
							İptal
						</button>
					</div>

					{/* Form Card */}
					<div className="glass-card p-8 rounded-2xl">
						<form className="space-y-6" onSubmit={handleSubmit}>
							{/* Title */}
							<div className="space-y-2">
								<label className="flex items-center gap-2 text-sm font-semibold text-stone-700 dark:text-stone-300" htmlFor="event-title">
									<span className="material-symbols-outlined text-primary text-lg">title</span>
									Etkinlik Başlığı <span className="text-red-500">*</span>
								</label>
								<input 
									className="w-full h-12 px-4 rounded-xl bg-white dark:bg-[#1f1f1f] border-2 border-stone-200 dark:border-stone-800 focus:border-primary focus:ring-2 focus:ring-primary/20 text-stone-900 dark:text-white placeholder:text-stone-400 dark:placeholder:text-stone-600 transition-all" 
									id="event-title" 
									placeholder="Örn: Proje Toplantısı, Doğum Günü Partisi..." 
									type="text"
									value={title}
									onChange={(e) => setTitle(e.target.value)}
									required
									autoFocus
								/>
							</div>

							{/* Date and Time */}
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<div className="space-y-2">
									<label className="flex items-center gap-2 text-sm font-semibold text-stone-700 dark:text-stone-300" htmlFor="event-date">
										<span className="material-symbols-outlined text-primary text-lg">calendar_today</span>
										Tarih <span className="text-red-500">*</span>
									</label>
									<div className="relative">
										<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-stone-500 dark:text-stone-400 pointer-events-none">event</span>
										<input 
											className="w-full h-12 pl-12 pr-4 rounded-xl bg-stone-50 dark:bg-[#1f1f1f] border-2 border-stone-200 dark:border-stone-800 focus:border-primary focus:ring-2 focus:ring-primary/20 text-stone-900 dark:text-white transition-all" 
											id="event-date" 
											type="date"
											value={date}
											onChange={(e) => setDate(e.target.value)}
											required
										/>
									</div>
								</div>

								<div className="space-y-2">
									<label className="flex items-center gap-2 text-sm font-semibold text-stone-700 dark:text-stone-300" htmlFor="event-time">
										<span className="material-symbols-outlined text-primary text-lg">schedule</span>
										Saat <span className="text-red-500">*</span>
									</label>
									<div className="relative">
										<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-stone-500 dark:text-stone-400 pointer-events-none">access_time</span>
										<input 
											className="w-full h-12 pl-12 pr-4 rounded-xl bg-stone-50 dark:bg-[#1f1f1f] border-2 border-stone-200 dark:border-stone-800 focus:border-primary focus:ring-2 focus:ring-primary/20 text-stone-900 dark:text-white transition-all" 
											id="event-time" 
											type="time"
											value={time}
											onChange={(e) => setTime(e.target.value)}
											required
										/>
									</div>
								</div>
							</div>

							{/* Location */}
							<div className="space-y-2">
								<label className="flex items-center gap-2 text-sm font-semibold text-stone-700 dark:text-stone-300" htmlFor="event-location">
									<span className="material-symbols-outlined text-primary text-lg">location_on</span>
									Konum
								</label>
								<div className="relative">
									<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-stone-500 dark:text-stone-400 pointer-events-none">place</span>
									<input 
										className="w-full h-12 pl-12 pr-4 rounded-xl bg-stone-50 dark:bg-[#1f1f1f] border-2 border-stone-200 dark:border-stone-800 focus:border-primary focus:ring-2 focus:ring-primary/20 text-stone-900 dark:text-white placeholder:text-stone-400 dark:placeholder:text-stone-600 transition-all" 
										id="event-location" 
										placeholder="Örn: Ofis, Toplantı Odası 3, Online..." 
										type="text"
										value={location}
										onChange={(e) => setLocation(e.target.value)}
									/>
								</div>
							</div>

							{/* Description */}
							<div className="space-y-2">
								<label className="flex items-center gap-2 text-sm font-semibold text-stone-700 dark:text-stone-300" htmlFor="event-description">
									<span className="material-symbols-outlined text-primary text-lg">description</span>
									Açıklama
								</label>
								<textarea 
									className="w-full px-4 py-3 rounded-xl bg-stone-50 dark:bg-[#1f1f1f] border-2 border-stone-200 dark:border-stone-800 focus:border-primary focus:ring-2 focus:ring-primary/20 text-stone-900 dark:text-white placeholder:text-stone-400 dark:placeholder:text-stone-600 transition-all resize-none" 
									id="event-description" 
									placeholder="Etkinlik hakkında detayları, notlar veya önemli bilgileri buraya yazın..." 
									rows={5}
									value={description}
									onChange={(e) => setDescription(e.target.value)}
								></textarea>
								<p className="text-xs text-stone-400 dark:text-stone-600">
									Etkinlik detaylarını, katılımcıları veya özel notları buraya ekleyebilirsiniz.
								</p>
							</div>

							{/* Action Buttons */}
							<div className="flex flex-col sm:flex-row justify-end gap-3 pt-6 border-t border-stone-200 dark:border-stone-800">
								<button 
									className="flex items-center justify-center gap-2 rounded-xl h-12 px-8 bg-white dark:bg-[#1a1a1a] text-stone-900 dark:text-stone-300 font-semibold hover:bg-stone-50 dark:hover:bg-[#344a61] transition-all border border-stone-200 dark:border-stone-800" 
									type="button"
									onClick={() => navigate('/')}
								>
									<span className="material-symbols-outlined text-sm">close</span>
									İptal
								</button>
								<button 
									className="flex items-center justify-center gap-2 rounded-xl h-12 px-8 bg-gradient-to-r from-primary to-primary/90 text-white font-semibold hover:from-primary/90 hover:to-primary/80 shadow-lg hover:shadow-xl transition-all" 
									type="submit"
								>
									<span className="material-symbols-outlined text-sm">check</span>
									Etkinliği Kaydet
								</button>
							</div>
						</form>
					</div>

					{/* Quick Tips */}
					<div className="bg-gradient-to-r from-primary/10 to-primary/5 dark:from-primary/20 dark:to-primary/10 rounded-2xl p-6 border border-primary/20">
						<div className="flex items-start gap-4">
							<span className="material-symbols-outlined text-primary text-2xl">lightbulb</span>
							<div className="flex-1">
								<h3 className="text-stone-900 dark:text-white font-bold mb-2">İpuçları</h3>
								<ul className="space-y-1 text-sm text-stone-600 dark:text-stone-400">
									<li className="flex items-center gap-2">
										<span className="material-symbols-outlined text-xs">check_circle</span>
										Etkinlik başlığını açık ve anlaşılır tutun
									</li>
									<li className="flex items-center gap-2">
										<span className="material-symbols-outlined text-xs">check_circle</span>
										Tarih ve saat bilgilerini doğru girdiğinizden emin olun
									</li>
									<li className="flex items-center gap-2">
										<span className="material-symbols-outlined text-xs">check_circle</span>
										Konum bilgisi ekleyerek katılımcıların bulmasını kolaylaştırın
									</li>
								</ul>
							</div>
						</div>
					</div>
				</div>
			</main>
		</div>
	);
}

