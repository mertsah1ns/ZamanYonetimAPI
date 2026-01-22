# ⏰ Zaman Yönetimi Uygulaması

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7.1-646CFF?logo=vite)
![License](https://img.shields.io/badge/license-Private-red.svg)

Modern ve kullanıcı dostu bir zaman yönetimi uygulaması. Görevler, notlar, zaman takibi, Pomodoro tekniği ve daha fazlasını içeren kapsamlı bir üretkenlik çözümü.

[Özellikler](#-özellikler) • [Kurulum](#-kurulum) • [Kullanım](#-kullanım) • [Teknolojiler](#-teknolojiler)

</div>

---

## 📋 İçindekiler

- [Özellikler](#-özellikler)
- [Teknolojiler](#-teknolojiler)
- [Kurulum](#-kurulum)
- [Kullanım](#-kullanım)
- [Proje Yapısı](#-proje-yapısı)
- [Yapılandırma](#-yapılandırma)
- [Build ve Deployment](#-build-ve-deployment)
- [Katkıda Bulunma](#-katkıda-bulunma)
- [Lisans](#-lisans)

## ✨ Özellikler

### 📅 Takvim ve Etkinlik Yönetimi
- **Takvim Görünümü**: Aylık, haftalık ve günlük takvim görünümleri
- **Etkinlik Oluşturma**: Kolay etkinlik ekleme ve düzenleme
- **Toplantı Yönetimi**: Toplantıları organize etme ve takip etme
- **Etkinlik Detayları**: Detaylı etkinlik bilgileri ve düzenleme

### ✅ Görev Yönetimi
- **Görev Oluşturma**: Başlık, açıklama, öncelik ve kategori ile görev ekleme
- **Öncelik Seviyeleri**: Düşük, orta ve yüksek öncelik seviyeleri
- **Tekrarlayan Görevler**: Günlük, haftalık, aylık ve yıllık tekrarlama
- **Zaman Tahmini**: Görevler için tahmini süre belirleme
- **Zaman Takibi**: Görevlere harcanan zamanı gerçek zamanlı takip
- **Tamamlama Durumu**: Görev tamamlama ve filtreleme

### 📝 Notlar
- **Not Oluşturma**: Hızlı not alma ve düzenleme
- **Kategori Filtreleme**: Çoklu kategori seçimi ve filtreleme
- **Renkli Kategoriler**: Görsel kategori gösterimi
- **Arama**: Notlarda arama yapma

### ⏱️ Zaman Yönetimi
- **Zaman Takibi**: Görevlere harcanan zamanı saniye bazında takip
- **Zaman Blokları**: Günlük zaman planlaması ve bloklama
- **Zaman Çizelgesi**: Haftalık zaman çizelgesi görünümü (Gantt chart benzeri)
- **Günlük Planlama**: Günlük görev ve zaman bloğu planlaması
- **İstatistikler**: Detaylı zaman analizi ve raporlar

### 🍅 Pomodoro Tekniği
- **Pomodoro Timer**: 25 dakikalık çalışma seansları
- **Kısa Mola**: 5 dakikalık kısa molalar
- **Uzun Mola**: 15 dakikalık uzun molalar
- **Ses Bildirimleri**: Seans bitiş bildirimleri

### 🎯 Hedefler ve Planlama
- **Hedef Belirleme**: Kısa ve uzun vadeli hedefler
- **İlerleme Takibi**: Hedef ilerleme yüzdesi
- **Hedef Tarihi**: Hedef tamamlama tarihi belirleme
- **Eisenhower Matrisi**: Görevleri önem/acil matrisine göre kategorize etme

### 🎨 Kullanıcı Arayüzü
- **Modern Tasarım**: Koyu tema ve sarı/amber renk paleti
- **Responsive**: Mobil ve masaüstü uyumlu
- **Glassmorphism**: Modern cam efekti tasarım
- **Smooth Animations**: Akıcı geçişler ve animasyonlar

### 🔒 Güvenlik
- **Kimlik Doğrulama**: Güvenli giriş ve kayıt sistemi
- **Token Yönetimi**: JWT token tabanlı kimlik doğrulama
- **Korumalı Rotalar**: Yetkilendirme kontrolü

### 📊 İstatistikler ve Analiz
- **Görev İstatistikleri**: Tamamlama oranları ve trendler
- **Zaman Analizi**: Günlük, haftalık ve aylık zaman analizi
- **Kategori Dağılımı**: Kategori bazında zaman dağılımı
- **Aktivite Grafikleri**: Görsel istatistik grafikleri

### 🎯 Focus Mode
- **Odaklanma Modu**: Dikkat dağıtıcıları engelleme
- **Tam Ekran Modu**: Tam ekran odaklanma deneyimi
- **Gerçek Zamanlı Takip**: Aktif görev için gerçek zamanlı zaman takibi

## 🛠️ Teknolojiler

### Frontend Framework
- **React 19.2.0** - Modern UI framework
- **TypeScript 5.9** - Type-safe JavaScript
- **Vite 7.1** - Hızlı build tool ve dev server

### State Management
- **Zustand 5.0** - Hafif ve modern state management

### Routing
- **React Router DOM 7.9** - Client-side routing

### Styling
- **Tailwind CSS 4.1** - Utility-first CSS framework
- **Custom CSS Variables** - Tema yönetimi

### Utilities
- **date-fns 4.1** - Modern date manipulation library

### Build Tools
- **Terser** - JavaScript minification
- **TypeScript Compiler** - Type checking ve compilation

## 📦 Kurulum

### Gereksinimler

- **Node.js** 18.0.0 veya üzeri
- **npm** 9.0.0 veya üzeri (veya **yarn** / **pnpm**)

### Adımlar

1. **Projeyi klonlayın**
```bash
git clone https://github.com/kullaniciadi/zaman-yonetimi.git
cd zaman-yonetimi/front-end
```

2. **Bağımlılıkları yükleyin**
```bash
npm install
```

3. **Environment değişkenlerini ayarlayın**
```bash
cp .env.example .env
```

`.env` dosyasını düzenleyin:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

4. **Development server'ı başlatın**
```bash
npm run dev
```

Uygulama `http://localhost:5173` adresinde çalışacaktır.

## 🚀 Kullanım

### Development

```bash
# Development server başlat
npm run dev

# TypeScript type kontrolü
npm run type-check

# Lint kontrolü
npm run lint
```

### Production Build

```bash
# Production build oluştur
npm run build

# Build'i önizle
npm run preview
```

### Temizleme

```bash
# Build klasörünü temizle
npm run clean
```

## 📁 Proje Yapısı

```
front-end/
├── public/                 # Statik dosyalar
├── src/
│   ├── api/               # API client fonksiyonları
│   │   ├── authApi.ts
│   │   ├── calendarApi.ts
│   │   ├── tasksApi.ts
│   │   └── ...
│   ├── components/        # Reusable React bileşenleri
│   │   └── Sidebar.tsx
│   ├── hooks/             # Custom React hooks
│   │   └── useAuthBootstrap.ts
│   ├── types/             # TypeScript type tanımları
│   │   └── domain.ts
│   ├── ui/                # Sayfa bileşenleri
│   │   ├── CalendarDashboardPage.tsx
│   │   ├── TasksPage.tsx
│   │   ├── NotesPage.tsx
│   │   ├── PomodoroPage.tsx
│   │   ├── TimeTrackingPage.tsx
│   │   └── ...
│   ├── utils/             # Utility fonksiyonları
│   │   ├── helpers.ts
│   │   └── logger.ts
│   ├── zustand/           # Zustand store'ları
│   │   ├── authStore.ts
│   │   ├── tasksStore.ts
│   │   ├── timeTrackingStore.ts
│   │   └── ...
│   ├── index.css          # Global stiller
│   └── main.tsx           # Uygulama giriş noktası
├── .env.example           # Environment değişken örneği
├── .gitignore             # Git ignore kuralları
├── index.html             # HTML template
├── package.json           # Proje bağımlılıkları
├── README.md              # Bu dosya
├── tsconfig.json          # TypeScript yapılandırması
└── vite.config.ts         # Vite yapılandırması
```

## ⚙️ Yapılandırma

### Environment Variables

| Değişken | Açıklama | Varsayılan |
|----------|----------|------------|
| `VITE_API_BASE_URL` | Backend API base URL | `http://localhost:5000/api` |

### Vite Config Optimizasyonları

- ✅ **Console.log Removal**: Production build'de console.log'lar otomatik kaldırılır
- ✅ **Code Splitting**: Vendor, zustand ve date-fns için ayrı chunk'lar
- ✅ **Minification**: Terser ile JavaScript minification
- ✅ **Asset Optimization**: Optimize edilmiş asset dosya isimlendirme

## 🚢 Build ve Deployment

### Static Hosting

1. **Production build oluşturun**
```bash
npm run build
```

2. **Build dosyalarını deploy edin**
   - `dist/` klasörünü statik hosting servisinize yükleyin
   - Önerilen servisler: Vercel, Netlify, GitHub Pages, Cloudflare Pages

### Environment Variables (Production)

Production ortamında environment değişkenlerini ayarlayın:

```env
VITE_API_BASE_URL=https://api.example.com/api
```

### Deployment Örnekleri

#### Vercel
```bash
npm install -g vercel
vercel
```

#### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

#### GitHub Pages
```bash
npm run build
# dist/ klasörünü gh-pages branch'ine push edin
```

## 🧪 Test

```bash
# TypeScript type kontrolü
npm run type-check

# Lint kontrolü
npm run lint
```

## 🐛 Sorun Giderme

### Build Hataları

TypeScript hatalarını kontrol edin:
```bash
npm run type-check
```

### API Bağlantı Sorunları

1. Backend'in çalıştığından emin olun
2. `.env` dosyasındaki `VITE_API_BASE_URL` değerini kontrol edin
3. CORS ayarlarını kontrol edin
4. Browser console'da hata mesajlarını kontrol edin

### Port Çakışması

Eğer port 5173 kullanılıyorsa, `vite.config.ts` dosyasında port numarasını değiştirebilirsiniz.

## 🤝 Katkıda Bulunma

Katkılarınızı bekliyoruz! Lütfen şu adımları izleyin:

1. **Fork** yapın
2. **Feature branch** oluşturun (`git checkout -b feature/amazing-feature`)
3. **Commit** yapın (`git commit -m 'Add some amazing feature'`)
4. **Push** yapın (`git push origin feature/amazing-feature`)
5. **Pull Request** açın

### Kod Standartları

- TypeScript strict mode kullanın
- ESLint kurallarına uyun
- Component'ler için PascalCase kullanın
- Fonksiyonlar için camelCase kullanın
- Anlamlı commit mesajları yazın

## 📄 Lisans

Bu proje özel bir projedir ve lisanslanmamıştır. Tüm hakları saklıdır.

## 👤 Yazar

- **Proje Sahibi** - [GitHub Profili](https://github.com/kullaniciadi)

## 🙏 Teşekkürler

- [React](https://react.dev/) ekibine
- [Vite](https://vitejs.dev/) ekibine
- [Zustand](https://zustand-demo.pmnd.rs/) ekibine
- [Tailwind CSS](https://tailwindcss.com/) ekibine
- Tüm açık kaynak topluluğuna

---

<div align="center">

**⭐ Bu projeyi beğendiyseniz yıldız vermeyi unutmayın! ⭐**

Made with ❤️ using React and TypeScript

</div>
