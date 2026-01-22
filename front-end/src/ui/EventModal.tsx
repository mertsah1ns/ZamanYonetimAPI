import React from 'react';

type Props = {
	open: boolean;
	defaultDate?: Date;
	onClose: () => void;
	onSubmit: (title: string, datetimeISO: string) => void;
};

export function EventModal({ open, defaultDate, onClose, onSubmit }: Props): React.ReactElement | null {
	const [title, setTitle] = React.useState('');
	const [datetime, setDatetime] = React.useState<string>('');

	React.useEffect(() => {
		if (!open) return;
		setTitle('');
		const d = defaultDate ?? new Date();
		const isoLocal = new Date(d.getTime() - d.getTimezoneOffset() * 60000)
			.toISOString()
			.slice(0, 16);
		setDatetime(isoLocal);
	}, [open, defaultDate]);

	if (!open) return null;

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center">
			<div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
			<div className="relative w-full max-w-md bg-white dark:bg-[#121212] p-6 rounded-xl shadow-lg mx-4">
				<div className="flex items-center justify-between mb-4">
					<h3 className="text-xl font-bold text-gray-900 dark:text-white">
						Yeni Etkinlik
					</h3>
					<button 
						onClick={onClose}
						className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
					>
						<span className="material-symbols-outlined">close</span>
					</button>
				</div>

				<form
					onSubmit={(e) => {
						e.preventDefault();
						if (!title.trim() || !datetime) return;
						onSubmit(title.trim(), new Date(datetime).toISOString());
					}}
					className="space-y-4"
				>
					<div>
						<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
							Etkinlik Başlığı *
						</label>
						<input 
							value={title} 
							onChange={(e)=>setTitle(e.target.value)} 
							className="w-full h-11 px-4 rounded-lg bg-gray-100 dark:bg-[#1a1a1a] border-transparent focus:border-primary focus:ring-primary text-gray-900 dark:text-white placeholder:text-gray-500" 
							placeholder="Örn: Proje Toplantısı" 
							required
						/>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
							Tarih ve Saat *
						</label>
						<input 
							type="datetime-local" 
							value={datetime} 
							onChange={(e)=>setDatetime(e.target.value)} 
							className="w-full h-11 px-4 rounded-lg bg-gray-100 dark:bg-[#1a1a1a] border-transparent focus:border-primary focus:ring-primary text-gray-900 dark:text-white" 
							required
						/>
					</div>

					<div className="flex justify-end gap-3 pt-4">
						<button 
							type="button" 
							onClick={onClose} 
							className="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-6 bg-gray-200 dark:bg-[#1a1a1a] text-gray-800 dark:text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-gray-300 dark:hover:bg-[#2a2a2a]"
						>
							İptal
						</button>
						<button 
							type="submit" 
							className="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-6 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90"
						>
							Etkinlik Oluştur
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}
