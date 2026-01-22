import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../zustand/authStore';

export function LoginPage(): React.ReactElement {
	const navigate = useNavigate();
	const { login, register, loading, error } = useAuthStore();
	const [isLogin, setIsLogin] = React.useState(true);
	const [email, setEmail] = React.useState('');
	const [password, setPassword] = React.useState('');
	const [name, setName] = React.useState('');
	const [formError, setFormError] = React.useState('');

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setFormError('');

		if (isLogin) {
			if (!email.trim() || !password.trim()) {
				setFormError('Lütfen tüm alanları doldurun');
				return;
			}
			try {
				await login({ email: email.trim(), password });
				navigate('/');
			} catch (err) {
				// Error is handled by store
			}
		} else {
			if (!name.trim() || !email.trim() || !password.trim()) {
				setFormError('Lütfen tüm alanları doldurun');
				return;
			}
			if (password.length < 6) {
				setFormError('Şifre en az 6 karakter olmalıdır');
				return;
			}
			try {
				await register({ name: name.trim(), email: email.trim(), password });
				navigate('/');
			} catch (err) {
				// Error is handled by store
			}
		}
	};

	return (
		<div className="relative flex min-h-screen w-full items-center justify-center bg-background-light dark:bg-background-dark overflow-hidden">
			{/* Background Decorative Elements */}
			<div className="absolute inset-0 overflow-hidden pointer-events-none">
				<div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
				<div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
				<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
			</div>

			<div className="relative w-full max-w-md mx-auto p-6 md:p-8 z-10">
				{/* Logo/Header */}
				<div className="text-center mb-10">
					<div className="flex items-center justify-center gap-3 mb-4">
						<div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center shadow-lg">
							<span className="material-symbols-outlined text-white text-4xl">task_alt</span>
						</div>
					</div>
					<h1 className="text-stone-900 dark:text-white text-4xl md:text-5xl font-black tracking-[-0.033em] mb-2">
						ZamanYönetimi
					</h1>
					<p className="text-stone-500 dark:text-stone-400 text-base">
						{isLogin ? 'Hesabınıza giriş yapın' : 'Yeni hesap oluşturun'}
					</p>
				</div>

				{/* Form Card */}
				<div className="bg-white dark:bg-[#121212] p-8 rounded-2xl shadow-2xl border border-stone-200/50 dark:border-stone-800/50">
					{/* Tab Switcher */}
					<div className="flex items-center justify-center gap-2 mb-8 p-1 bg-white dark:bg-[#1a1a1a] border border-stone-200 dark:border-stone-800 rounded-xl">
						<button
							type="button"
							onClick={() => {
								setIsLogin(true);
								setFormError('');
								setEmail('');
								setPassword('');
								setName('');
							}}
							className={`flex-1 py-3 rounded-lg font-semibold text-sm transition-all duration-200 ${
								isLogin
									? 'bg-primary text-white shadow-lg'
									: 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
							}`}
						>
							Giriş Yap
						</button>
						<button
							type="button"
							onClick={() => {
								setIsLogin(false);
								setFormError('');
								setEmail('');
								setPassword('');
								setName('');
							}}
							className={`flex-1 py-3 rounded-lg font-semibold text-sm transition-all duration-200 ${
								!isLogin
									? 'bg-primary text-white shadow-lg'
									: 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
							}`}
						>
							Kayıt Ol
						</button>
					</div>

					{(error || formError) && (
						<div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50 flex items-start gap-3">
							<span className="material-symbols-outlined text-red-600 dark:text-red-400 text-xl">error</span>
							<p className="text-red-600 dark:text-red-400 text-sm flex-1">{formError || error}</p>
						</div>
					)}

					<form onSubmit={handleSubmit} className="space-y-5">
						{!isLogin && (
							<div className="space-y-2">
								<label className="block text-sm font-semibold text-stone-700 dark:text-stone-300" htmlFor="name">
									Ad Soyad
								</label>
								<div className="relative">
									<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 dark:text-stone-500 pointer-events-none">person</span>
									<input
										id="name"
										type="text"
										value={name}
										onChange={(e) => setName(e.target.value)}
										placeholder="Adınız ve soyadınız"
										className="w-full h-12 pl-12 pr-4 rounded-xl bg-white dark:bg-[#1a1a1a] border-2 border-stone-200 dark:border-stone-800 focus:border-primary focus:ring-2 focus:ring-primary/20 text-stone-900 dark:text-white placeholder:text-stone-500 transition-all"
										required={!isLogin}
									/>
								</div>
							</div>
						)}

						<div className="space-y-2">
							<label className="block text-sm font-semibold text-stone-700 dark:text-stone-300" htmlFor="email">
								E-posta
							</label>
							<div className="relative">
								<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 dark:text-stone-500 pointer-events-none">mail</span>
								<input
									id="email"
									type="email"
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									placeholder="ornek@email.com"
									className="w-full h-12 pl-12 pr-4 rounded-xl bg-stone-100 dark:bg-[#1a1a1a] border-2 border-transparent focus:border-primary focus:ring-2 focus:ring-primary/20 text-stone-900 dark:text-white placeholder:text-stone-500 transition-all"
									required
								/>
							</div>
						</div>

						<div className="space-y-2">
							<label className="block text-sm font-semibold text-stone-700 dark:text-stone-300" htmlFor="password">
								Şifre
							</label>
							<div className="relative">
								<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 dark:text-stone-500 pointer-events-none">lock</span>
								<input
									id="password"
									type="password"
									value={password}
									onChange={(e) => setPassword(e.target.value)}
									placeholder="••••••••"
									className="w-full h-12 pl-12 pr-4 rounded-xl bg-stone-100 dark:bg-[#1a1a1a] border-2 border-transparent focus:border-primary focus:ring-2 focus:ring-primary/20 text-stone-900 dark:text-white placeholder:text-stone-500 transition-all"
									required
									minLength={isLogin ? undefined : 6}
								/>
							</div>
							{!isLogin && (
								<p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
									Şifre en az 6 karakter olmalıdır
								</p>
							)}
						</div>

						<button
							type="submit"
							disabled={loading}
							className="w-full flex cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-6 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transition-all duration-200 mt-6"
						>
							{loading ? (
								<>
									<span className="material-symbols-outlined animate-spin mr-2">refresh</span>
									Yükleniyor...
								</>
							) : (
								<>
									<span className="material-symbols-outlined mr-2">{isLogin ? 'login' : 'person_add'}</span>
									{isLogin ? 'Giriş Yap' : 'Kayıt Ol'}
								</>
							)}
						</button>
					</form>

				</div>

				{/* Footer */}
				<div className="text-center mt-8">
					<p className="text-stone-500 dark:text-stone-400 text-sm">
						ZamanYönetimi ile zamanınızı daha verimli yönetin
					</p>
					<div className="flex items-center justify-center gap-6 mt-4">
						<div className="flex items-center gap-2 text-stone-400 dark:text-stone-600 text-xs">
							<span className="material-symbols-outlined text-sm">security</span>
							<span>Güvenli</span>
						</div>
						<div className="flex items-center gap-2 text-stone-400 dark:text-stone-600 text-xs">
							<span className="material-symbols-outlined text-sm">speed</span>
							<span>Hızlı</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
