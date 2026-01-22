import React from 'react';

type AppErrorBoundaryProps = {
	children: React.ReactNode;
};

type AppErrorBoundaryState = {
	hasError: boolean;
};

export class AppErrorBoundary extends React.Component<AppErrorBoundaryProps, AppErrorBoundaryState> {
	public state: AppErrorBoundaryState = {
		hasError: false,
	};

	static getDerivedStateFromError(): AppErrorBoundaryState {
		return { hasError: true };
	}

	componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
		// eslint-disable-next-line no-console
		console.error('Uygulama hatası yakalandı:', error, errorInfo);
	}

	private handleReload = () => {
		this.setState({ hasError: false });
		window.location.reload();
	};

	override render(): React.ReactNode {
		if (this.state.hasError) {
			return (
				<div className="min-h-screen w-full flex flex-col items-center justify-center gap-6 bg-background dark:bg-dark-background text-center px-6">
					<div className="space-y-3 max-w-md">
						<span className="material-symbols-outlined text-5xl text-error">error</span>
						<h1 className="text-3xl font-bold text-text-primary dark:text-dark-text-primary">Bir şeyler ters gitti</h1>
						<p className="text-text-secondary dark:text-dark-text-secondary">
							Beklenmeyen bir hata meydana geldi. Sayfayı yenilemek genellikle sorunu çözer.
						</p>
					</div>
					<button
						type="button"
						onClick={this.handleReload}
						className="px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-hover transition-colors shadow-lg"
					>
						Sayfayı Yenile
					</button>
				</div>
			);
		}

		return this.props.children;
	}
}


