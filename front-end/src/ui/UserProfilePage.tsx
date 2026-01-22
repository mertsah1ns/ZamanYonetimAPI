import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { useAuthStore } from '../zustand/authStore';
import { useTasksStore } from '../zustand/tasksStore';
import { useCalendarStore } from '../zustand/calendarStore';
import { useNotesStore } from '../zustand/notesStore';
import { useMeetingsStore } from '../zustand/meetingsStore';
import { useHabitsStore } from '../zustand/habitsStore';

export function UserProfilePage(): React.ReactElement {
	const navigate = useNavigate();
	const { user, updateProfile, logout } = useAuthStore();
	const { tasks, fetchTasks } = useTasksStore();
	const { events, fetchEvents } = useCalendarStore();
	const { notes, fetchNotes } = useNotesStore();
	const { meetings, fetchMeetings } = useMeetingsStore();
	const { habits, fetchHabits } = useHabitsStore();
	
	const [name, setName] = React.useState('');
	const [email, setEmail] = React.useState('');
	const [avatar, setAvatar] = React.useState('');
	const [isEditing, setIsEditing] = React.useState(false);
	const [isSubmitting, setIsSubmitting] = React.useState(false);

	React.useEffect(() => {
		if (user) {
			setName(user.name);
			setEmail(user.email);
			setAvatar(user.avatar || '');
		}
	}, [user]);

	React.useEffect(() => {
		fetchTasks();
		fetchEvents();
		fetchNotes();
		fetchMeetings();
		fetchHabits();
	}, [fetchTasks, fetchEvents, fetchNotes, fetchMeetings, fetchHabits]);

	const handleSave = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!name.trim() || !email.trim()) return;
		
		setIsSubmitting(true);
		try {
			await updateProfile({
				name: name.trim(),
				email: email.trim(),
				avatar: avatar.trim() || undefined,
			});
			setIsEditing(false);
		} catch (err) {
			console.error('Profil güncellenirken hata:', err);
		} finally {
			setIsSubmitting(false);
		}
	};

	const handleLogout = async () => {
		if (confirm('Çıkış yapmak istediğinize emin misiniz?')) {
			try {
				await logout();
				navigate('/login');
			} catch (err) {
				console.error('Çıkış yapılırken hata:', err);
			}
		}
	};

	const completedTasks = tasks.filter(t => t.completed).length;
	const totalTasks = tasks.length;
	const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

	const stats = [
		{ icon: 'event', label: 'Toplam Etkinlik', value: events.length, color: 'text-amber-400' },
		{ icon: 'task', label: 'Görevler', value: `${completedTasks}/${totalTasks}`, color: 'text-green-400' },
		{ icon: 'note', label: 'Notlar', value: notes.length, color: 'text-blue-400' },
		{ icon: 'groups', label: 'Toplantılar', value: meetings.length, color: 'text-purple-400' },
		{ icon: 'check_circle', label: 'Alışkanlıklar', value: habits.length, color: 'text-pink-400' },
		{ icon: 'trending_up', label: 'Tamamlanma Oranı', value: `${completionRate}%`, color: 'text-cyan-400' },
	];

	if (!user) {
		return <div className="text-center py-8 text-white">Yükleniyor...</div>;
	}

	return (
		<div className="relative flex min-h-screen w-full">
			<Sidebar />

			{/* Main Content */}
			<main className="flex-1 p-8 overflow-y-auto">
				<div className="max-w-6xl mx-auto space-y-6">
					{/* Header */}
					<div className="flex flex-col gap-2">
						<h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">Profil Ayarları</h1>
						<p className="text-stone-400 text-base font-normal leading-normal">Hesap bilgilerinizi görüntüleyin ve düzenleyin.</p>
					</div>

					{/* Stats Grid */}
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
						{stats.map((stat) => (
							<div key={stat.label} className="glass-card-hover p-6 rounded-xl">
								<div className="flex items-center justify-between mb-2">
									<div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
										<span className={`material-symbols-outlined text-2xl ${stat.color}`}>{stat.icon}</span>
									</div>
									<span className="text-2xl font-black text-white">{stat.value}</span>
								</div>
								<p className="text-sm font-medium text-stone-400">{stat.label}</p>
							</div>
						))}
					</div>

					{/* Profile Card */}
					<div className="glass-card p-8 rounded-xl">
						{!isEditing ? (
							<div className="space-y-6">
								{/* Avatar Section */}
								<div className="flex items-center gap-6 pb-6 border-b border-stone-200/10 dark:border-stone-800/50">
									<div>
										<div 
											className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-28 ring-4 ring-primary/20" 
											data-alt="User avatar"
											style={{ backgroundImage: user.avatar ? `url("${user.avatar}")` : 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAJ-QlMOT_zLk9WX4QD7p0xWknnW_VOBYqfNVltcoHUMnfPUG-6llQPDkdknZ7UIH8LFJ-jknMF0acBfcRx-VC2xCeSm40oFJeHm61EPVnYLcNy0MQo1KZW2_kWxh1CCIpx1qHttbC-YQJsV3rUv9DxwkTvM0qYRHc1AIwbngO_om4burGVdr9iXCtDkxKLhE1NTC2zKYP0NFJDE6osFyC6ahj5FKx2P5rWgwqAVecLruED08QVbO1Ntc1Vg8FSVQAxHnyITj6q_c0")' }}
										></div>
									</div>
									<div className="flex-1">
										<h2 className="text-white text-2xl font-bold mb-1">{user.name}</h2>
										<p className="text-stone-400 text-base">{user.email}</p>
									</div>
								</div>

								{/* Info Grid */}
								<div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
									<div className="space-y-1">
										<label className="block text-sm font-medium text-stone-400 mb-1">Ad Soyad</label>
										<p className="text-white text-base font-medium">{user.name}</p>
									</div>
									<div className="space-y-1">
										<label className="block text-sm font-medium text-stone-400 mb-1">E-posta</label>
										<p className="text-white text-base font-medium">{user.email}</p>
									</div>
									<div className="space-y-1">
										<label className="block text-sm font-medium text-stone-400 mb-1">Kullanıcı ID</label>
										<p className="text-white text-base font-mono text-sm">{user.id}</p>
									</div>
									<div className="space-y-1">
										<label className="block text-sm font-medium text-stone-400 mb-1">Hesap Durumu</label>
										<div className="flex items-center gap-2">
											<span className="w-2 h-2 bg-green-400 rounded-full"></span>
											<p className="text-white text-base font-medium">Aktif</p>
										</div>
									</div>
								</div>

								{/* Actions */}
								<div className="flex flex-wrap gap-4 pt-6 border-t border-stone-200/10 dark:border-stone-800/50">
									<button
										onClick={() => setIsEditing(true)}
										className="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-6 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-all shadow-sm hover:shadow-md"
									>
										<span className="material-symbols-outlined text-base mr-2">edit</span>
										Profil Düzenle
									</button>
									<button
										onClick={handleLogout}
										className="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-6 bg-red-600/10 text-red-400 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-red-600/20 transition-all border border-red-600/20 hover:border-red-600/40"
									>
										<span className="material-symbols-outlined text-base mr-2">logout</span>
										Çıkış Yap
									</button>
								</div>
							</div>
						) : (
							<form onSubmit={handleSave} className="space-y-6">
								{/* Avatar Section */}
								<div className="pb-6 border-b border-stone-200/10 dark:border-stone-800/50">
									<label className="block text-sm font-medium text-stone-300 mb-3">Profil Resmi</label>
									<div className="flex items-start gap-6">
										<div className="relative">
											<div 
												className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-28 ring-4 ring-primary/20" 
												style={{ backgroundImage: avatar ? `url("${avatar}")` : (user.avatar ? `url("${user.avatar}")` : 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAJ-QlMOT_zLk9WX4QD7p0xWknnW_VOBYqfNVltcoHUMnfPUG-6llQPDkdknZ7UIH8LFJ-jknMF0acBfcRx-VC2xCeSm40oFJeHm61EPVnYLcNy0MQo1KZW2_kWxh1CCIpx1qHttbC-YQJsV3rUv9DxwkTvM0qYRHc1AIwbngO_om4burGVdr9iXCtDkxKLhE1NTC2zKYP0NFJDE6osFyC6ahj5FKx2P5rWgwqAVecLruED08QVbO1Ntc1Vg8FSVQAxHnyITj6q_c0")') }}
											></div>
										</div>
										<div className="flex-1">
											<input
												type="url"
												value={avatar}
												onChange={(e) => setAvatar(e.target.value)}
												placeholder="https://example.com/avatar.jpg"
												className="w-full h-11 px-4 rounded-lg bg-white/5 dark:bg-[#1a1a1a] border border-stone-200/20 dark:border-stone-800/50 focus:border-primary focus:ring-2 focus:ring-primary/20 text-white placeholder:text-stone-500 transition-all"
											/>
											<p className="text-stone-500 text-xs mt-2">Profil resminiz için bir URL girin</p>
										</div>
									</div>
								</div>

								{/* Form Fields */}
								<div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
									<div className="space-y-2">
										<label className="block text-sm font-medium text-stone-300" htmlFor="profile-name">
											Ad Soyad <span className="text-red-400">*</span>
										</label>
										<input
											id="profile-name"
											type="text"
											value={name}
											onChange={(e) => setName(e.target.value)}
											className="w-full h-11 px-4 rounded-lg bg-white/5 dark:bg-[#1a1a1a] border border-stone-200/20 dark:border-stone-800/50 focus:border-primary focus:ring-2 focus:ring-primary/20 text-white placeholder:text-stone-500 transition-all"
											required
										/>
									</div>
									<div className="space-y-2">
										<label className="block text-sm font-medium text-stone-300" htmlFor="profile-email">
											E-posta <span className="text-red-400">*</span>
										</label>
										<input
											id="profile-email"
											type="email"
											value={email}
											onChange={(e) => setEmail(e.target.value)}
											className="w-full h-11 px-4 rounded-lg bg-white/5 dark:bg-[#1a1a1a] border border-stone-200/20 dark:border-stone-800/50 focus:border-primary focus:ring-2 focus:ring-primary/20 text-white placeholder:text-stone-500 transition-all"
											required
										/>
									</div>
								</div>

								{/* Actions */}
								<div className="flex flex-wrap gap-4 pt-6 border-t border-stone-200/10 dark:border-stone-800/50">
									<button
										type="button"
										onClick={() => {
											setIsEditing(false);
											setName(user.name);
											setEmail(user.email);
											setAvatar(user.avatar || '');
										}}
										className="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-6 bg-white/5 dark:bg-[#1a1a1a] text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-white/10 dark:hover:bg-[#2a2a2a] transition-all border border-stone-200/20 dark:border-stone-800/50"
									>
										İptal
									</button>
									<button
										type="submit"
										disabled={isSubmitting}
										className="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-6 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md"
									>
										{isSubmitting ? (
											<>
												<span className="material-symbols-outlined text-base mr-2 animate-spin">sync</span>
												Kaydediliyor...
											</>
										) : (
											<>
												<span className="material-symbols-outlined text-base mr-2">save</span>
												Kaydet
											</>
										)}
									</button>
								</div>
							</form>
						)}
					</div>
				</div>
			</main>
		</div>
	);
}

