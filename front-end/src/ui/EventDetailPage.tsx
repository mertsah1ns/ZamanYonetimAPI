import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import { useCalendarStore } from '../zustand/calendarStore';
import { Sidebar } from '../components/Sidebar';
import type { CalendarEvent } from '../types/domain';

export function EventDetailPage(): React.ReactElement {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();
	const { events, fetchEvents, removeEvent } = useCalendarStore();
	const [event, setEvent] = React.useState<CalendarEvent | null>(null);
	const [loading, setLoading] = React.useState(true);
	const initializedRef = React.useRef(false);

	React.useEffect(() => {
		if (!initializedRef.current && events.length === 0) {
			initializedRef.current = true;
			fetchEvents().catch(() => {
				setLoading(false);
			});
		} else {
			setLoading(false);
		}
	}, [events.length, fetchEvents]);

	React.useEffect(() => {
		if (!id) {
			navigate('/');
			return;
		}
		const found = events.find((item) => item.id === id) ?? null;
		setEvent(found);
	}, [id, events, navigate]);

	if (loading) {
		return (
			<div className="relative flex min-h-screen w-full">
				<Sidebar />
				<main className="flex-1 p-8 flex items-center justify-center">
					<div className="text-center text-stone-400">Yükleniyor...</div>
				</main>
			</div>
		);
	}

	if (!event) {
		return (
			<div className="relative flex min-h-screen w-full">
				<Sidebar />
				<main className="flex-1 p-8 flex items-center justify-center">
					<div className="text-center">
						<p className="text-stone-400 mb-4">Etkinlik bulunamadı</p>
						<button
							onClick={() => navigate('/')}
							className="px-6 py-3 bg-amber-500 text-white rounded-xl hover:bg-amber-500/90 font-semibold"
						>
							Ana Sayfaya Dön
						</button>
					</div>
				</main>
			</div>
		);
	}

	const eventDate = new Date(event.date);
	const formattedDate = format(eventDate, 'd MMMM yyyy, EEEE', { locale: tr });
	const formattedTime = `${format(eventDate, 'HH:mm')} - ${format(new Date(eventDate.getTime() + 90 * 60000), 'HH:mm')}`;

	const handleDelete = async () => {
		if (confirm('Bu etkinliği silmek istediğinize emin misiniz?')) {
			try {
				await removeEvent(event.id);
				navigate('/');
			} catch (err) {
				console.error('Etkinlik silinirken hata:', err);
			}
		}
	};

	return (
		<div className="relative flex min-h-screen w-full">
			<Sidebar />
			<main className="flex-1 p-8 overflow-y-auto">
				<div className="max-w-4xl mx-auto space-y-6">
					<div className="flex items-center justify-between">
						<div className="flex flex-col gap-2">
							<h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">{event.title}</h1>
							<p className="text-stone-400 text-base font-normal leading-normal">Etkinlik Detayları</p>
						</div>
						<button
							onClick={() => navigate('/')}
							className="p-2 rounded-xl hover:bg-amber-500/10 transition-colors"
						>
							<span className="material-symbols-outlined text-amber-400">close</span>
						</button>
					</div>

					<div className="glass-card rounded-2xl p-6 space-y-4">
						<div className="flex items-center gap-4">
							<div className="w-12 h-12 rounded-lg bg-amber-500/20 flex items-center justify-center shrink-0">
								<span className="material-symbols-outlined text-amber-400">calendar_month</span>
							</div>
							<div className="flex flex-col">
								<p className="text-white text-base font-medium">{formattedDate}</p>
								<p className="text-stone-400 text-sm">{formattedTime}</p>
							</div>
						</div>

						<div className="flex items-center gap-4">
							<div className="w-12 h-12 rounded-lg bg-amber-500/20 flex items-center justify-center shrink-0">
								<span className="material-symbols-outlined text-amber-400">location_on</span>
							</div>
							<div className="flex flex-col">
								<p className="text-white text-base font-medium">Konum Belirtilmemiş</p>
								<p className="text-stone-400 text-sm">Etkinlik konumu</p>
							</div>
						</div>
					</div>

					<div className="glass-card rounded-2xl p-6">
						<h3 className="text-white text-lg font-bold mb-4">Açıklama</h3>
						<p className="text-stone-300 text-base leading-relaxed">
							Etkinlik hakkında detaylı bilgi bulunmamaktadır.
						</p>
					</div>

					<div className="flex flex-col sm:flex-row items-center gap-4 pt-6">
						<button
							className="flex items-center justify-center px-6 h-12 bg-amber-500 text-white rounded-xl hover:bg-amber-500/90 font-semibold transition-colors"
							onClick={() => navigate(`/etkinlik/${id}/duzenle`)}
						>
							<span className="material-symbols-outlined mr-2">edit</span>
							Düzenle
						</button>
						<button
							className="flex items-center justify-center px-6 h-12 bg-red-500/10 text-red-400 rounded-xl hover:bg-red-500/20 font-semibold transition-colors"
							onClick={handleDelete}
						>
							<span className="material-symbols-outlined mr-2">delete</span>
							Sil
						</button>
					</div>
				</div>
			</main>
		</div>
	);
}

