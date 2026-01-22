# Word'e Aktarım Rehberi

Bu dosya, öğretmenine Word dokümanı teslim ederken hangi kod parçasının hangi sayfaya ait olduğunu hızlıca bulabilmen için hazırlandı. Aşağıdaki adımları izle:

1. **İlgili dosyayı aç** (VSCode/Cursor'da veya başka editörde).
2. **Tüm içeriği seçip kopyala**.
3. Word içinde yeni bir sayfa açıp aşağıdaki bölüm başlığını ve açıklamayı yapıştır.
4. Ardından kopyaladığın kodu aynı sayfaya ekle.
5. Belgede her sayfa için aynı formatı kullan (örn. Başlık + kısa açıklama + kod).

> İpucu: Word’te “Başlık 1” stilini sayfa başlığına, “Başlık 2” stilini alt başlıklara uygularsan öğretmenin belgeyi daha rahat inceleyebilir.

---

## 1. Kimlik Doğrulama ve Giriş

### LoginPage
- **Yol:** `front-end/src/ui/LoginPage.tsx`
- **Route:** `/login`
- **Amaç:** Giriş/Kayıt formu, hata mesajları ve yükseltilmiş kart tasarımı.
- **Word Notu:** Form sekmeleri (Giriş/Kayıt) ve ikonlu input alanlarıyla ilgili kısa açıklama ekle.

### useAuthStore (Referans)
- **Yol:** `front-end/src/zustand/authStore.ts`
- **Amaç:** Mock kullanıcı oturumu, profil güncelleme ve token yönetimi.
- **Word Notu:** API bağlantısı olmadığını, tasarım modu için sabit kullanıcı döndürdüğünü belirt.

---

## 2. Ana Yerleşim ve Rotalar

### AppLayout
- **Yol:** `front-end/src/ui/AppLayout.tsx`
- **Route:** Tüm korunan sayfaların kabuğu.
- **Amaç:** Üst navbar, mini takvimli sol panel, görev listeli sağ panel ve `Outlet`.
- **Word Notu:** “Hızlı etkinlik ekle” ve “Görevler” bölümlerine dair kısa açıklama ekle.

### ProtectedRoute / PublicRoute
- **Yol:** `front-end/src/ui/routes/*.tsx`
- **Amaç:** Tasarım modunda doğrudan `children` döndürüyor.
- **Word Notu:** Öğretmene auth’un devre dışı olduğunu hatırlat.

---

## 3. Dashboard ve Ana Modüller

### CalendarDashboardPage
- **Yol:** `front-end/src/ui/CalendarDashboardPage.tsx`
- **Route:** `/`
- **Amaç:** İstatistik kartları, hızlı filtreler, çoklu takvim görünümü, sağ panelde arama/quick notes vb.
- **Word Notu:** Aylık/Haftalık/Günlük bloklarını ayrı başlıklar halinde açıklayıp ilgili kodu takip eden sayfalara dağıt.

### CalendarPage (Klasik görüş)
- **Yol:** `front-end/src/ui/CalendarPage.tsx`
- **Route:** `/takvim`
- **Amaç:** Eğer öğretmen geleneksel takvim kodunu görmek isterse bu dosyayı da ekle.

### EventDetailPage & EventCreatePage
- **Yol:** `front-end/src/ui/EventDetailPage.tsx`, `EventCreatePage.tsx`
- **Route:** `/etkinlik/:id`, `/etkinlik/yeni`
- **Amaç:** Etkinlik görüntüleme, silme, hızlı oluşturma formu.
- **Word Notu:** Modal veya yönlendirme varsa açıklamada belirt.

### TasksPage
- **Yol:** `front-end/src/ui/TasksPage.tsx`
- **Route:** `/gorevler`
- **Amaç:** Görev istatistik kartları, filtreler, modal ile CRUD.
- **Word Notu:** Filtre düğmeleri ve modal kodunu ayrı paragraflarda tanımla.

### NotesPage
- **Yol:** `front-end/src/ui/NotesPage.tsx`
- **Route:** `/notlar`
- **Amaç:** Üç sütunlu düzen (liste/editor), arama, kaydet/sil aksiyonları.
- **Word Notu:** Sol panel (liste), orta panel (editör) ve boş state anlat.

### HabitsPage
- **Yol:** `front-end/src/ui/HabitsPage.tsx`
- **Route:** `/alisqanliklar`
- **Amaç:** Haftalık işaretleme ızgarası, istatistik kartları, alışkanlık ekleme modalı.
- **Word Notu:** Haftalık buton dizilimini ve progress hesaplamasını özetle.

### CategoriesPage
- **Yol:** `front-end/src/ui/CategoriesPage.tsx`
- **Route:** `/kategoriler`
- **Amaç:** Renk/ikon seçimi olan kategori kartları ve modalı.
- **Word Notu:** Renk paleti (`COLOR_OPTIONS`) ve ikon seçimini tablo halinde aktarabilirsin.

### MeetingsPage
- **Yol:** `front-end/src/ui/MeetingsPage.tsx`
- **Route:** `/toplantilar`
- **Amaç:** `Sidebar` kullanan layout, yeni toplantı formu, yaklaşan/geçmiş listeler.
- **Word Notu:** Liste kartlarında tarih formatlamayı (date-fns) açıklayan bir satır ekle.

### AnalyticsPage
- **Yol:** `front-end/src/ui/AnalyticsPage.tsx`
- **Route:** `/istatistikler`
- **Amaç:** Haftalık aktivite grafiği, aylık dağılım, alışkanlık tamamlanma kartları.
- **Word Notu:** `weeklyData`, `monthlyData`, `habitStats` hesaplarını Word’de kısa paragrafla özetle.

### UserProfilePage
- **Yol:** `front-end/src/ui/UserProfilePage.tsx`
- **Route:** `/profil`
- **Amaç:** Tema kartı + profil gösterimi/ düzenleme formu.
- **Word Notu:** Tema kartını ve edit form akışını ayrı maddeler halinde yaz.

---

## 4. Ortak Bileşenler

### Sidebar
- **Yol:** `front-end/src/components/Sidebar.tsx`
- **Kullanıldığı yerler:** Dashboard, Tasks, Notes, Habits, Meetings, Analytics, Profile vb.
- **Word Notu:** Navigasyon linkleri, profil kartı ve “Yeni Etkinlik” butonunu maddelerle açıkla.

### ThemeToggle
- **Yol:** `front-end/src/ui/ThemeToggle.tsx`
- **Amaç:** Koyu/Açık switch, `localStorage` ve media query takibi.
- **Word Notu:** Prefers-color-scheme dinleme mantığını kısaca yaz.

### EventModal
- **Yol:** `front-end/src/ui/EventModal.tsx`
- **Amaç:** Dashboard’daki hızlı etkinlik ekleme penceresi.

### AppErrorBoundary & LoadingScreen
- **Yol:** `front-end/src/ui/AppErrorBoundary.tsx`, `LoadingScreen.tsx`
- **Amaç:** Hata ve yüklenme durumlarını Word’e ekleyerek uygulamanın dayanıklılığını göster.

---

## 5. Word’de Bölümleri Nasıl Gruplamalı?

- **Bölüm Başlığı:** `## Sayfa Adı (Route)` şeklinde yaz.
- **Kısa Açıklama:** Yukarıdaki “Amaç” maddesini kopyala.
- **Kod Bloğu:** Aynı başlığın altında ilgili `.tsx` dosyasının bütününü yapıştır.
- **Notlar:** Eğer dosya başka store veya bileşen kullanıyorsa “Bağımlılıklar” diye alt madde ekle (örn. `useTasksStore`).
- **Ek Görseller:** Tasarımın ekran görüntüsünü eklemen istenirse Word’de her sayfanın altına screenshot ekleyebilirsin.

---

## 6. Ek Dosyalar (İsteğe Bağlı)

- `front-end/src/zustand/*.ts`: Stores’u tek başlıkta özetleyip alt alta ekleyebilirsin (Calendar, Tasks, Notes vb.).
- `front-end/src/types/domain.ts`: Tip tanımlarını Word’ün sonuna “Ek-A” olarak koy.
- `front-end/src/index.css`: Tema/gradyan tanımlarını “Stil Dosyası” başlığı altında ver.

Bu rehberi takip ederek Word dokümanında “Sayfa Adı -> Açıklama -> Kod” yapısını korursan, öğretmenin her parçanın nereden geldiğini kolayca görecektir. Başarılar! 📝



