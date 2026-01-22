import React from 'react';
import { useNavigate } from 'react-router-dom';

export function NotFoundPage(): React.ReactElement {
	const navigate = useNavigate();

	return (
		<div className="min-h-screen w-full bg-background dark:bg-dark-background flex flex-col items-center justify-center px-6 text-center">
			<div className="space-y-3">
				<span className="material-symbols-outlined text-7xl text-primary dark:text-dark-primary">travel_explore</span>
				<p className="text-sm font-semibold tracking-widest text-primary/70">HATA 404</p>
				<h1 className="text-4xl font-black text-text-primary dark:text-dark-text-primary">Sayfa Bulunamadı</h1>
				<p className="text-text-secondary dark:text-dark-text-secondary max-w-lg">
					Aradığınız sayfa taşınmış veya hiç var olmamış olabilir. Aşağıdaki seçeneklerle yolculuğunuza devam edebilirsiniz.
				</p>
			</div>

			<div className="flex flex-wrap items-center justify-center gap-4 mt-10">
				<button
					type="button"
					onClick={() => navigate(-1)}
					className="px-6 py-3 rounded-xl font-semibold text-text-primary dark:text-dark-text-primary border border-border dark:border-dark-border hover:bg-border/30 dark:hover:bg-dark-border/30 transition-colors"
				>
					Önceki Sayfa
				</button>
				<button
					type="button"
					onClick={() => navigate('/')}
					className="px-6 py-3 rounded-xl font-semibold bg-primary text-white shadow-lg hover:bg-primary-hover transition-colors"
				>
					Ana Sayfaya Dön
				</button>
			</div>
		</div>
	);
}


