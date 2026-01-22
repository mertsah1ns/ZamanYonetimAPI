import React from 'react';
import { useCategoriesStore } from '../zustand/categoriesStore';
import { Sidebar } from '../components/Sidebar';

const COLOR_OPTIONS = [
	{ name: 'Koyu Gri', value: '#313133', class: 'bg-stone-700' },
	{ name: 'Yeşil', value: '#10b981', class: 'bg-green-500' },
	{ name: 'Kırmızı', value: '#ef4444', class: 'bg-red-500' },
	{ name: 'Mor', value: '#8b5cf6', class: 'bg-purple-500' },
	{ name: 'Turuncu', value: '#f59e0b', class: 'bg-orange-500' },
	{ name: 'Pembe', value: '#ec4899', class: 'bg-pink-500' },
	{ name: 'Açık Gri', value: '#9ca3af', class: 'bg-stone-400' },
	{ name: 'Sarı', value: '#eab308', class: 'bg-yellow-500' },
];

const ICON_OPTIONS = [
	'work', 'home', 'shopping_cart', 'fitness_center', 'school', 'restaurant',
	'local_hospital', 'flight', 'music_note', 'sports_soccer', 'movie', 'book',
	'computer', 'phone', 'mail', 'event', 'star', 'favorite'
];

export function CategoriesPage(): React.ReactElement {
	const { categories, loading, error, fetchCategories, addCategory, updateCategory, removeCategory } = useCategoriesStore();
	const [showModal, setShowModal] = React.useState(false);
	const [editingCategory, setEditingCategory] = React.useState<{ id: string; name: string; color: string; icon?: string; description?: string } | null>(null);
	const [name, setName] = React.useState('');
	const [selectedColor, setSelectedColor] = React.useState('#313133');
	const [selectedIcon, setSelectedIcon] = React.useState<string>('');
	const [description, setDescription] = React.useState('');

	React.useEffect(() => {
		fetchCategories();
	}, [fetchCategories]);

	const handleOpenModal = (category?: typeof categories[0]) => {
		if (category) {
			setEditingCategory(category);
			setName(category.name);
			setSelectedColor(category.color);
			setSelectedIcon(category.icon || '');
			setDescription(category.description || '');
		} else {
			setEditingCategory(null);
			setName('');
			setSelectedColor('#313133');
			setSelectedIcon('');
			setDescription('');
		}
		setShowModal(true);
	};

	const handleCloseModal = () => {
		setShowModal(false);
		setEditingCategory(null);
		setName('');
		setSelectedColor('#313133');
		setSelectedIcon('');
		setDescription('');
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!name.trim()) return;
		
		try {
			if (editingCategory) {
				await updateCategory(editingCategory.id, {
					name: name.trim(),
					color: selectedColor,
					icon: selectedIcon || undefined,
					description: description.trim() || undefined,
				});
			} else {
				await addCategory(name.trim(), selectedColor, selectedIcon || undefined, description.trim() || undefined);
			}
			handleCloseModal();
		} catch (err) {
			console.error('Kategori kaydedilirken hata:', err);
		}
	};

	const handleDelete = async (id: string) => {
		if (confirm('Bu kategoriyi silmek istediğinize emin misiniz?')) {
			try {
				await removeCategory(id);
			} catch (err) {
				console.error('Kategori silinirken hata:', err);
			}
		}
	};

	if (loading && categories.length === 0) {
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
					<div className="flex items-center justify-between">
						<div className="flex flex-col gap-2">
							<h1 className="text-stone-900 dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">Kategoriler</h1>
							<p className="text-stone-500 dark:text-stone-400 text-base font-normal leading-normal">Etkinliklerinizi ve notlarınızı kategorilere göre organize edin.</p>
						</div>
						<button
							onClick={() => handleOpenModal()}
							className="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-6 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90"
						>
							<span className="material-symbols-outlined text-base mr-2">add</span>
							Yeni Kategori Ekle
						</button>
					</div>

					{/* Categories Grid */}
					{categories.length > 0 ? (
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
							{categories.map((category) => (
								<div
									key={category.id}
									className="glass-card-hover rounded-xl p-6"
								>
									<div className="flex items-start justify-between mb-4">
										<div className="flex items-center gap-3">
											<div 
												className="w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl"
												style={{ backgroundColor: category.color }}
											>
												{category.icon ? (
													<span className="material-symbols-outlined">{category.icon}</span>
												) : (
													<span className="material-symbols-outlined">label</span>
												)}
											</div>
											<div>
												<h3 className="font-semibold text-stone-900 dark:text-white text-lg">{category.name}</h3>
												{category.description && (
													<p className="text-sm text-stone-500 dark:text-stone-400 mt-1">{category.description}</p>
												)}
											</div>
										</div>
										<div className="flex items-center gap-2">
											<button
												onClick={() => handleOpenModal(category)}
												className="p-2 hover:bg-stone-200 dark:hover:bg-white/10 rounded-lg transition-colors"
												title="Düzenle"
											>
												<span className="material-symbols-outlined text-stone-600 dark:text-stone-300 text-sm">edit</span>
											</button>
											<button
												onClick={() => handleDelete(category.id)}
												className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
												title="Sil"
											>
												<span className="material-symbols-outlined text-red-600 dark:text-red-400 text-sm">delete</span>
											</button>
										</div>
									</div>
									<div className="flex items-center gap-2">
										<div 
											className="w-4 h-4 rounded-full"
											style={{ backgroundColor: category.color }}
										></div>
										<span className="text-xs text-stone-500 dark:text-stone-400">Renk: {category.color}</span>
									</div>
								</div>
							))}
						</div>
					) : (
						<div className="glass-card border-2 border-dashed border-stone-300 dark:border-stone-700 rounded-xl p-12 text-center">
							<span className="material-symbols-outlined text-6xl text-stone-400 dark:text-stone-600 mb-4 block">category</span>
							<p className="text-stone-500 dark:text-stone-400 mb-4">
								Henüz kategori eklemediniz. Başlamak için{' '}
								<button
									onClick={() => handleOpenModal()}
									className="text-primary hover:underline font-semibold"
								>
									Yeni Kategori Ekle
								</button>
								{' '}butonuna tıklayın.
							</p>
						</div>
					)}
				</div>
			</main>

			{/* Add/Edit Category Modal */}
			{showModal && (
				<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
					<div className="glass-card rounded-xl p-6 max-w-md w-full">
						<div className="flex items-center justify-between mb-4">
							<h2 className="text-xl font-bold text-stone-900 dark:text-white">
								{editingCategory ? 'Kategori Düzenle' : 'Yeni Kategori Ekle'}
							</h2>
							<button
								onClick={handleCloseModal}
								className="text-stone-500 dark:text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
							>
								<span className="material-symbols-outlined">close</span>
							</button>
						</div>
						<form onSubmit={handleSubmit} className="space-y-4">
							<div>
								<label className="block text-sm font-medium mb-2 text-stone-700 dark:text-stone-300">Kategori Adı *</label>
								<input
									value={name}
									onChange={(e) => setName(e.target.value)}
									placeholder="Örn: İş, Kişisel, Sağlık"
									className="w-full h-11 px-4 rounded-lg bg-white dark:bg-[#1a1a1a] border border-stone-200 dark:border-stone-800 focus:border-primary focus:ring-primary text-stone-900 dark:text-white placeholder:text-stone-500"
									autoFocus
									required
								/>
							</div>

							<div>
								<label className="block text-sm font-medium mb-2 text-stone-700 dark:text-stone-300">Renk Seçin</label>
								<div className="grid grid-cols-4 gap-2">
									{COLOR_OPTIONS.map((color) => (
										<button
											key={color.value}
											type="button"
											onClick={() => setSelectedColor(color.value)}
											className={`w-full h-12 rounded-lg transition-all ${
												selectedColor === color.value
													? 'ring-2 ring-primary ring-offset-2 scale-105'
													: 'hover:scale-105'
											}`}
											style={{ backgroundColor: color.value }}
											title={color.name}
										/>
									))}
								</div>
								<input
									type="color"
									value={selectedColor}
									onChange={(e) => setSelectedColor(e.target.value)}
									className="w-full h-11 mt-2 rounded-lg cursor-pointer"
								/>
							</div>

							<div>
								<label className="block text-sm font-medium mb-2 text-stone-700 dark:text-stone-300">İkon Seçin (Opsiyonel)</label>
								<div className="grid grid-cols-6 gap-2 max-h-32 overflow-y-auto p-2 bg-white dark:bg-[#1a1a1a] border border-stone-200 dark:border-stone-800 rounded-lg">
									<button
										type="button"
										onClick={() => setSelectedIcon('')}
										className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
											selectedIcon === ''
												? 'bg-primary text-white'
												: 'bg-stone-200 dark:bg-white/10 text-stone-600 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-white/20'
										}`}
										title="İkon Yok"
									>
										<span className="material-symbols-outlined text-sm">close</span>
									</button>
									{ICON_OPTIONS.map((icon) => (
										<button
											key={icon}
											type="button"
											onClick={() => setSelectedIcon(icon)}
											className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
												selectedIcon === icon
													? 'bg-primary text-white'
													: 'bg-stone-200 dark:bg-white/10 text-stone-600 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-white/20'
											}`}
											title={icon}
										>
											<span className="material-symbols-outlined text-sm">{icon}</span>
										</button>
									))}
								</div>
							</div>

							<div>
								<label className="block text-sm font-medium mb-2 text-stone-700 dark:text-stone-300">Açıklama (Opsiyonel)</label>
								<textarea
									value={description}
									onChange={(e) => setDescription(e.target.value)}
									placeholder="Kategori hakkında kısa bir açıklama..."
									className="w-full px-4 py-2.5 rounded-lg bg-white dark:bg-[#1a1a1a] border border-stone-200 dark:border-stone-800 focus:border-primary focus:ring-primary text-stone-900 dark:text-white placeholder:text-stone-500"
									rows={3}
								></textarea>
							</div>

							<div className="flex gap-3 pt-4">
								<button
									type="button"
									onClick={handleCloseModal}
									className="flex-1 py-2 rounded-lg bg-stone-200 dark:bg-[#1a1a1a] text-stone-800 dark:text-white hover:bg-stone-300 dark:hover:bg-[#344a61] font-medium"
								>
									İptal
								</button>
								<button
									type="submit"
									className="flex-1 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white font-medium"
								>
									{editingCategory ? 'Güncelle' : 'Ekle'}
								</button>
							</div>
						</form>
					</div>
				</div>
			)}
		</div>
	);
}

