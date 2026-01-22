import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../zustand/authStore';

interface SidebarProps {
	className?: string;
}

export function Sidebar({ className = '' }: SidebarProps): React.ReactElement {
	const navigate = useNavigate();
	const location = useLocation();
	const { user } = useAuthStore();

	const navItems = [
		{ path: '/', icon: 'dashboard', label: 'Gösterge Paneli' },
		{ path: '/notlar', icon: 'note_stack', label: 'Notlar' },
		{ path: '/gorevler', icon: 'checklist', label: 'Görevler' },
		{ path: '/gunluk-planlama', icon: 'today', label: 'Günlük Planlama' },
		{ path: '/zaman-takibi', icon: 'schedule', label: 'Zaman Takibi' },
		{ path: '/zaman-bloklari', icon: 'calendar_view_day', label: 'Zaman Blokları' },
		{ path: '/zaman-cizelgesi', icon: 'timeline', label: 'Zaman Çizelgesi' },
		{ path: '/eisenhower', icon: 'grid_view', label: 'Eisenhower Matrisi' },
		{ path: '/hedefler', icon: 'flag', label: 'Hedefler' },
		{ path: '/focus-mode', icon: 'center_focus_strong', label: 'Focus Mode' },
		{ path: '/pomodoro', icon: 'timer', label: 'Pomodoro' },
		{ path: '/kategoriler', icon: 'category', label: 'Kategoriler' },
		{ path: '/istatistikler', icon: 'analytics', label: 'İstatistikler' },
	];

	return (
		<aside className={`flex flex-col w-64 glass-card border-r border-stone-800/50 p-6 shrink-0 ${className}`}>
			<div className="flex flex-col gap-6 flex-grow">
				{/* Logo */}
				<div className="flex items-center gap-3">
					<div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
						<span className="material-symbols-outlined text-stone-300 text-2xl">task_alt</span>
					</div>
					<h2 className="text-white text-xl font-bold">ZamanYönetimi</h2>
				</div>
				
				{/* Navigation */}
				<nav className="flex flex-col gap-1">
					{navItems.map((item) => {
						const isActive = location.pathname === item.path;
						return (
							<a
								key={item.path}
								className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-all ${
									isActive
										? 'bg-primary/20 text-stone-300'
										: 'hover:bg-white/5 text-stone-300'
								}`}
								href="#"
								onClick={(e) => {
									e.preventDefault();
									navigate(item.path);
								}}
							>
								<span 
									className="material-symbols-outlined text-lg" 
									style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
								>
									{item.icon}
								</span>
								<span className="text-sm">{item.label}</span>
							</a>
						);
					})}
				</nav>
			</div>
			
			{/* Bottom Section */}
			<div className="flex flex-col gap-4">
				<button 
					className="flex w-full items-center justify-center gap-2 rounded-xl h-11 px-4 bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-all shadow-sm"
					onClick={() => navigate('/etkinlik/yeni')}
				>
					<span className="material-symbols-outlined text-lg">add</span>
					<span>Yeni Etkinlik</span>
				</button>
				
				{/* User Profile */}
				<div className="border-t border-stone-800 pt-4">
					<div className="flex items-center gap-3">
						<div 
							className="w-10 h-10 rounded-full bg-cover bg-center shrink-0 ring-2 ring-stone-800" 
							style={{ backgroundImage: user?.avatar ? `url("${user.avatar}")` : 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAJ-QlMOT_zLk9WX4QD7p0xWknnW_VOBYqfNVltcoHUMnfPUG-6llQPDkdknZ7UIH8LFJ-jknMF0acBfcRx-VC2xCeSm40oFJeHm61EPVnYLcNy0MQo1KZW2_kWxh1CCIpx1qHttbC-YQJsV3rUv9DxwkTvM0qYRHc1AIwbngO_om4burGVdr9iXCtDkxKLhE1NTC2zKYP0NFJDE6osFyC6ahj5FKx2P5rWgwqAVecLruED08QVbO1Ntc1Vg8FSVQAxHnyITj6q_c0")' }}
						></div>
						<div className="flex-1 min-w-0">
							<h3 className="text-white text-sm font-semibold truncate">{user?.name || 'Kullanıcı'}</h3>
							<p className="text-stone-400 text-xs truncate">{user?.email || 'email@example.com'}</p>
						</div>
						<a 
							className="p-2 rounded-lg hover:bg-white/5 transition-colors shrink-0" 
							href="#" 
							onClick={(e) => {
								e.preventDefault();
								navigate('/profil');
							}}
						>
							<span className="material-symbols-outlined text-stone-400 text-lg">settings</span>
						</a>
					</div>
				</div>
			</div>
		</aside>
	);
}

