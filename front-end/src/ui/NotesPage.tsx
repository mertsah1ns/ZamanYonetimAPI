import React from 'react';
import { useNotesStore } from '../zustand/notesStore';
import { useCategoriesStore } from '../zustand/categoriesStore';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import { Sidebar } from '../components/Sidebar';

export function NotesPage(): React.ReactElement {
	const { notes, loading, error, fetchNotes, addNote, removeNote } = useNotesStore();
	const { categories, fetchCategories } = useCategoriesStore();
	const [selectedNoteId, setSelectedNoteId] = React.useState<string | null>(null);
	const [title, setTitle] = React.useState('');
	const [content, setContent] = React.useState('');
	const [searchQuery, setSearchQuery] = React.useState('');
	const [selectedCategoryIds, setSelectedCategoryIds] = React.useState<Set<string>>(new Set());
	const [noteCategoryIds, setNoteCategoryIds] = React.useState<Set<string>>(new Set());

	React.useEffect(() => {
		fetchNotes();
		fetchCategories();
	}, [fetchNotes, fetchCategories]);

	React.useEffect(() => {
		if (selectedNoteId) {
			const note = notes.find(n => n.id === selectedNoteId);
			if (note) {
				const lines = note.text.split('\n');
				setTitle(lines[0] || '');
				setContent(lines.slice(1).join('\n') || lines[0] || '');
				setNoteCategoryIds(new Set(note.categoryIds || []));
			}
		} else {
			setTitle('');
			setContent('');
			setNoteCategoryIds(new Set());
		}
	}, [selectedNoteId, notes]);

	const handleNewNote = () => {
		setSelectedNoteId(null);
		setTitle('');
		setContent('');
		setNoteCategoryIds(new Set());
	};

	const handleSave = async () => {
		if (!title.trim() && !content.trim()) return;
		const text = title ? `${title}\n${content}` : content;
		const categoryIdsArray = Array.from(noteCategoryIds);
		
		if (selectedNoteId) {
		try {
				await addNote(text, categoryIdsArray.length > 0 ? categoryIdsArray : undefined);
				await removeNote(selectedNoteId);
				setSelectedNoteId(null);
			} catch (err) {
				console.error('Not güncellenirken hata:', err);
			}
		} else {
			try {
				await addNote(text, categoryIdsArray.length > 0 ? categoryIdsArray : undefined);
				setTitle('');
				setContent('');
				setNoteCategoryIds(new Set());
		} catch (err) {
			console.error('Not eklenirken hata:', err);
			}
		}
	};

	const handleDelete = async () => {
		if (!selectedNoteId) return;
		if (confirm('Bu notu silmek istediğinize emin misiniz?')) {
		try {
				await removeNote(selectedNoteId);
				setSelectedNoteId(null);
				setTitle('');
				setContent('');
		} catch (err) {
			console.error('Not silinirken hata:', err);
		}
		}
	};

	const filteredNotes = notes.filter(note => {
		if (searchQuery && !note.text.toLowerCase().includes(searchQuery.toLowerCase())) return false;
		if (selectedCategoryIds.size > 0) {
			const noteCategoryIds = note.categoryIds || [];
			const hasSelectedCategory = noteCategoryIds.some(id => selectedCategoryIds.has(id));
			if (!hasSelectedCategory) return false;
		}
		return true;
	});

	const toggleCategoryFilter = (categoryId: string) => {
		setSelectedCategoryIds(prev => {
			const next = new Set(prev);
			if (next.has(categoryId)) {
				next.delete(categoryId);
			} else {
				next.add(categoryId);
			}
			return next;
		});
	};

	const toggleNoteCategory = (categoryId: string) => {
		setNoteCategoryIds(prev => {
			const next = new Set(prev);
			if (next.has(categoryId)) {
				next.delete(categoryId);
			} else {
				next.add(categoryId);
			}
			return next;
		});
	};

	const selectedNote = selectedNoteId ? notes.find(n => n.id === selectedNoteId) : null;

	if (loading && notes.length === 0) {
		return <div className="text-center py-8">Yükleniyor...</div>;
	}

	return (
		<div className="flex h-screen w-full">
			<Sidebar className="hidden md:flex" />

			{/* Main Content */}
			<main className="flex-1 grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 h-screen overflow-hidden">
				{/* Left Column: Note List Panel */}
				<div className="lg:col-span-1 xl:col-span-1 glass-card border-r border-stone-800 flex flex-col h-full">
					<div className="p-4 border-b border-stone-800">
						<p className="text-white text-2xl font-bold leading-tight">Notlar</p>
					</div>

					<div className="p-4">
						<button 
							className="flex w-full min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-amber-500 text-white gap-2 text-base font-bold leading-normal tracking-[0.015em] hover:bg-amber-500/90"
							onClick={handleNewNote}
						>
							<span className="material-symbols-outlined">add_circle</span>
							<span className="truncate">Yeni Not</span>
						</button>

						<div className="mt-4">
							<label className="flex flex-col min-w-40 h-11 w-full">
								<div className="flex w-full flex-1 items-stretch rounded-lg h-full">
									<div className="text-amber-400 flex border border-stone-800 bg-[#1a1a1a] items-center justify-center pl-3 rounded-l-lg border-r-0">
										<span className="material-symbols-outlined">search</span>
									</div>
									<input 
										className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-lg text-white focus:outline-0 focus:ring-2 focus:ring-amber-500/50 border border-stone-800 bg-[#1a1a1a] h-full placeholder:text-stone-500 px-3 pl-2 text-sm font-normal leading-normal" 
										placeholder="Notlarda ara..." 
										value={searchQuery}
										onChange={(e) => setSearchQuery(e.target.value)}
									/>
								</div>
							</label>
						</div>

						<div className="mt-4">
							<label className="block text-xs font-medium text-stone-400 mb-2">Kategori Filtreleri</label>
							<div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto p-2 bg-[#1a1a1a] rounded-lg border border-stone-800">
								{categories.length === 0 ? (
									<p className="text-stone-500 text-xs w-full text-center py-2">Henüz kategori yok</p>
								) : (
									categories.map((cat) => {
										const isSelected = selectedCategoryIds.has(cat.id);
										return (
											<button
												key={cat.id}
												type="button"
												onClick={() => toggleCategoryFilter(cat.id)}
												className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
													isSelected
														? 'ring-2 ring-amber-500/50 shadow-lg'
														: 'hover:bg-white/5'
												}`}
												style={{
													backgroundColor: isSelected ? `${cat.color}30` : 'transparent',
													color: isSelected ? cat.color : 'rgba(255, 255, 255, 0.7)',
													border: `1px solid ${isSelected ? cat.color : 'rgba(255, 255, 255, 0.1)'}`,
												}}
											>
												{cat.icon && (
													<span className="material-symbols-outlined text-xs">{cat.icon}</span>
												)}
												<span>{cat.name}</span>
												{isSelected && (
													<span className="material-symbols-outlined text-xs">check</span>
												)}
											</button>
										);
									})
								)}
							</div>
							{selectedCategoryIds.size > 0 && (
								<button
									onClick={() => setSelectedCategoryIds(new Set())}
									className="mt-2 text-xs text-amber-400 hover:text-amber-300"
								>
									Filtreleri Temizle
								</button>
							)}
						</div>
					</div>

					{/* Note List */}
					<div className="flex-1 overflow-y-auto px-2 pb-4">
						<ul className="flex flex-col gap-2">
							{error && (
								<li className="p-3 text-red-400 text-sm">{error}</li>
							)}
							{filteredNotes.length === 0 && !loading && (
								<li className="p-3 text-stone-400 text-sm text-center">Not bulunamadı</li>
							)}
							{filteredNotes.map((note) => {
								const lines = note.text.split('\n');
								const noteTitle = lines[0] || 'Not';
								const noteContent = lines.slice(1).join('\n') || lines[0] || '';
								const isActive = selectedNoteId === note.id;
								
								const noteCategories = (note.categoryIds || []).map(id => categories.find(c => c.id === id)).filter(Boolean);
								return (
									<li key={note.id}>
										<button 
											type="button"
											className={`w-full text-left block p-4 rounded-xl transition-all duration-200 cursor-pointer relative ${
												isActive 
													? 'glass-card-hover border-2 border-amber-500/60 shadow-md' 
													: 'glass-card-sm border-2 border-transparent'
											} focus:outline-none focus:ring-0 active:scale-[0.98]`}
											onClick={() => {
												setSelectedNoteId(note.id);
											}}
										>
											<p className="text-white text-base font-semibold leading-normal truncate mb-2">{noteTitle}</p>
											{noteContent && (
												<p className="text-stone-300 text-sm font-normal leading-normal mb-2 line-clamp-2">{noteContent}</p>
											)}
											{noteCategories.length > 0 && (
												<div className="flex flex-wrap gap-1.5 mb-2">
													{noteCategories.map((cat) => (
														<div
															key={cat!.id}
															className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
															style={{
																backgroundColor: `${cat!.color}25`,
																color: cat!.color,
																border: `1px solid ${cat!.color}40`,
															}}
														>
															{cat!.icon && (
																<span className="material-symbols-outlined text-xs">{cat!.icon}</span>
															)}
															<span>{cat!.name}</span>
														</div>
													))}
												</div>
											)}
											<p className="text-stone-400 text-xs font-normal leading-normal">
												{format(new Date(note.createdAt), 'd MMMM yyyy', { locale: tr })}
											</p>
										</button>
									</li>
								);
							})}
			</ul>
					</div>
				</div>

				<div className="lg:col-span-2 xl:col-span-3 flex flex-col h-full overflow-y-auto">
					<div className="flex-grow p-6 md:p-8 lg:p-12">
						<div className="max-w-4xl mx-auto">
							<div className="flex justify-between items-center mb-6">
								<p className="text-stone-400 text-sm">
									{selectedNote ? `Son güncelleme: ${format(new Date(selectedNote.createdAt), 'd MMMM yyyy', { locale: tr })}` : 'Yeni not oluşturun'}
								</p>
								<div className="flex items-center gap-2">
									<button 
										className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-amber-500 text-white gap-2 text-sm font-semibold leading-normal hover:bg-amber-500/90"
										onClick={handleSave}
									>
										<span className="material-symbols-outlined text-base">save</span>
										<span>Kaydet</span>
									</button>
									{selectedNoteId && (
										<button 
											className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-transparent text-red-400 border border-red-400/50 hover:bg-red-400/10 gap-2 text-sm font-semibold leading-normal"
											onClick={handleDelete}
										>
											<span className="material-symbols-outlined text-base">delete</span>
											<span>Sil</span>
										</button>
									)}
								</div>
							</div>

							<div className="mb-6">
								<label className="block text-xs font-medium text-stone-400 mb-2">Kategoriler</label>
								<div className="flex flex-wrap gap-2">
									{categories.length === 0 ? (
										<p className="text-stone-500 text-sm">Henüz kategori yok. Kategoriler sayfasından ekleyebilirsiniz.</p>
									) : (
										categories.map((cat) => {
											const isSelected = noteCategoryIds.has(cat.id);
											return (
												<button
													key={cat.id}
													type="button"
													onClick={() => toggleNoteCategory(cat.id)}
													className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
														isSelected
															? 'ring-2 ring-amber-500/50 shadow-lg'
															: 'hover:bg-white/5'
													}`}
													style={{
														backgroundColor: isSelected ? `${cat.color}30` : 'rgba(31, 31, 31, 0.8)',
														color: isSelected ? cat.color : 'rgba(255, 255, 255, 0.7)',
														border: `1px solid ${isSelected ? cat.color : 'rgba(255, 255, 255, 0.1)'}`,
													}}
												>
													{cat.icon && (
														<span className="material-symbols-outlined text-base">{cat.icon}</span>
													)}
													<span>{cat.name}</span>
													{isSelected && (
														<span className="material-symbols-outlined text-sm">check</span>
													)}
												</button>
											);
										})
									)}
								</div>
							</div>

							<input 
								className="w-full bg-transparent text-white text-3xl md:text-4xl font-bold leading-tight tracking-tight border-none focus:outline-none focus:ring-0 p-0 mb-6 placeholder-stone-500" 
								placeholder="Not Başlığı" 
								type="text" 
								value={title}
								onChange={(e) => setTitle(e.target.value)}
							/>

							<div className="prose prose-lg max-w-none">
								<textarea 
									className="w-full bg-transparent border-none focus:outline-none focus:ring-0 p-0 text-stone-300 placeholder-stone-500 text-base leading-relaxed resize-none h-[calc(100vh-300px)]" 
									placeholder="Yazmaya başlayın..."
									value={content}
									onChange={(e) => setContent(e.target.value)}
								></textarea>
							</div>
						</div>
					</div>
				</div>
			</main>
		</div>
	);
}
