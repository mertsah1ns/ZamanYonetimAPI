import React from 'react';

type LoadingScreenProps = {
	message?: string;
};

export function LoadingScreen({ message = 'Uygulama yükleniyor...' }: LoadingScreenProps): React.ReactElement {
	return (
		<div className="min-h-screen w-full flex flex-col items-center justify-center gap-4 bg-background dark:bg-dark-background text-text-primary dark:text-dark-text-primary">
			<span className="material-symbols-outlined animate-spin text-5xl text-primary dark:text-dark-primary">progress_activity</span>
			<div className="text-center space-y-2">
				<p className="text-xl font-semibold tracking-tight">{message}</p>
				<p className="text-sm text-text-secondary dark:text-dark-text-secondary">
					Lütfen bekleyin, verileriniz hazırlanıyor.
				</p>
			</div>
		</div>
	);
}


