# Zaman Yönetimi Uygulaması

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![.NET](https://img.shields.io/badge/.NET-9.0-512BD4?logo=dotnet)
![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?logo=postgresql)
![License](https://img.shields.io/badge/license-Private-red.svg)

Modern ve kapsamlı bir zaman yönetimi uygulaması. Görevler, takvim, zaman takibi, Pomodoro tekniği ve daha fazlasını içeren tam özellikli bir üretkenlik çözümü.

[Özellikler](#-özellikler) • [Kurulum](#-kurulum) • [Kullanım](#-kullanım) • [Teknolojiler](#-teknolojiler)

</div>

## İçindekiler

- [Özellikler](#-özellikler)
- [Teknolojiler](#-teknolojiler)
- [Proje Yapısı](#-proje-yapısı)
- [Kurulum](#-kurulum)
- [Kullanım](#-kullanım)
- [API Dokümantasyonu](#-api-dokümantasyonu)
- [Veritabanı](#-veritabanı)
- [Deployment](#-deployment)
- [Katkıda Bulunma](#-katkıda-bulunma)
- [Lisans](#-lisans)

## Özellikler

### Takvim ve Etkinlik Yönetimi
- **Takvim Görünümü**: Aylık, haftalık ve günlük takvim görünümleri
- **Etkinlik Oluşturma**: Kolay etkinlik ekleme ve düzenleme
- **Toplantı Yönetimi**: Toplantıları organize etme ve takip etme
- **Etkinlik Detayları**: Detaylı etkinlik bilgileri ve düzenleme

### Görev Yönetimi
- **Görev Oluşturma**: Başlık, açıklama, öncelik ve kategori ile görev ekleme
- **Öncelik Seviyeleri**: Düşük, orta ve yüksek öncelik seviyeleri
- **Tekrarlayan Görevler**: Günlük, haftalık, aylık ve yıllık tekrarlama
- **Zaman Tahmini**: Görevler için tahmini süre belirleme
- **Zaman Takibi**: Görevlere harcanan zamanı gerçek zamanlı takip
- **Tamamlama Durumu**: Görev tamamlama ve filtreleme

### Notlar
- **Not Oluşturma**: Hızlı not alma ve düzenleme
- **Kategori Filtreleme**: Çoklu kategori seçimi ve filtreleme
- **Renkli Kategoriler**: Görsel kategori gösterimi
- **Arama**: Notlarda arama yapma

### Zaman Yönetimi
- **Zaman Takibi**: Görevlere harcanan zamanı saniye bazında takip
- **Zaman Blokları**: Günlük zaman planlaması ve bloklama
- **Zaman Çizelgesi**: Haftalık zaman çizelgesi görünümü (Gantt chart benzeri)
- **Günlük Planlama**: Günlük görev ve zaman bloğu planlaması
- **İstatistikler**: Detaylı zaman analizi ve raporlar

### Pomodoro Tekniği
- **Pomodoro Timer**: 25 dakikalık çalışma seansları
- **Kısa Mola**: 5 dakikalık kısa molalar
- **Uzun Mola**: 15 dakikalık uzun molalar
- **Ses Bildirimleri**: Seans bitiş bildirimleri

### Hedefler ve Planlama
- **Hedef Belirleme**: Kısa ve uzun vadeli hedefler
- **İlerleme Takibi**: Hedef ilerleme yüzdesi
- **Hedef Tarihi**: Hedef tamamlama tarihi belirleme
- **Eisenhower Matrisi**: Görevleri önem/acil matrisine göre kategorize etme

### Kullanıcı Arayüzü
- **Modern Tasarım**: Koyu tema ve sarı/amber renk paleti
- **Responsive**: Mobil ve masaüstü uyumlu
- **Glassmorphism**: Modern cam efekti tasarım
- **Smooth Animations**: Akıcı geçişler ve animasyonlar

### Güvenlik
- **Kimlik Doğrulama**: Güvenli giriş ve kayıt sistemi
- **Token Yönetimi**: JWT token tabanlı kimlik doğrulama
- **Korumalı Rotalar**: Yetkilendirme kontrolü
- **Şifre Hashleme**: BCrypt ile güvenli şifre saklama

### İstatistikler ve Analiz
- **Görev İstatistikleri**: Tamamlama oranları ve trendler
- **Zaman Analizi**: Günlük, haftalık ve aylık zaman analizi
- **Kategori Dağılımı**: Kategori bazında zaman dağılımı
- **Aktivite Grafikleri**: Görsel istatistik grafikleri

### Focus Mode
- **Odaklanma Modu**: Dikkat dağıtıcıları engelleme
- **Tam Ekran Modu**: Tam ekran odaklanma deneyimi
- **Gerçek Zamanlı Takip**: Aktif görev için gerçek zamanlı zaman takibi

## Teknolojiler

### Backend
- **.NET 9.0**: Modern C# framework
- **ASP.NET Core Web API**: RESTful API geliştirme
- **Entity Framework Core**: ORM ve veritabanı yönetimi
- **PostgreSQL**: İlişkisel veritabanı
- **JWT Authentication**: Token tabanlı kimlik doğrulama
- **BCrypt.Net**: Şifre hashleme
- **Swagger/OpenAPI**: API dokümantasyonu
- **Docker**: Containerization desteği

### Frontend
- **React 19.2**: Modern UI framework
- **TypeScript 5.9**: Tip güvenliği
- **Vite 7.1**: Hızlı build tool
- **Tailwind CSS 4.1**: Utility-first CSS framework
- **Zustand 5.0**: State management
- **React Router 7.9**: Client-side routing
- **date-fns 4.1**: Tarih işlemleri

### Veritabanı
- **PostgreSQL 16**: Ana veritabanı
- **Entity Framework Migrations**: Veritabanı versiyonlama

### DevOps
- **Docker**: Containerization
- **Docker Compose**: Multi-container orchestration

## Proje Yapısı

```
ZamanYonetimi/
├── back-end/
│   ├── ZamanYonetimi.API/          # Ana API projesi
│   │   ├── Controllers/             # API endpoint'leri
│   │   ├── Models/                  # Veri modelleri ve DTO'lar
│   │   ├── Data/                     # DbContext ve veritabanı yapılandırması
│   │   ├── Services/                # İş mantığı servisleri
│   │   ├── Helpers/                 # Yardımcı sınıflar
│   │   ├── Middleware/              # Custom middleware'ler
│   │   ├── Migrations/              # EF Core migrations
│   │   └── Program.cs               # Uygulama giriş noktası
│   ├── scripts/                     # Veritabanı scriptleri
│   └── init-scripts/                # Veritabanı başlatma scriptleri
│
└── front-end/
    ├── src/
    │   ├── api/                     # API client fonksiyonları
    │   ├── components/              # Yeniden kullanılabilir bileşenler
    │   ├── ui/                       # Sayfa bileşenleri
    │   ├── zustand/                 # State management store'ları
    │   ├── hooks/                   # Custom React hook'ları
    │   ├── types/                    # TypeScript tip tanımları
    │   └── utils/                   # Yardımcı fonksiyonlar
    ├── public/                      # Statik dosyalar
    └── package.json                 # NPM bağımlılıkları
```

## Kurulum

### Gereksinimler

- **.NET 9.0 SDK** veya üzeri
- **Node.js 18+** ve **npm**
- **PostgreSQL 16+**
- **Docker** (opsiyonel, containerized deployment için)

### Backend Kurulumu

1. **Repository'yi klonlama:**
```bash
git clone https://github.com/mertsah1ns/ZamanYonetimAPI.git
cd ZamanYonetimi
```

2. **Backend dizinine gidin:**
```bash
cd back-end/ZamanYonetimi.API
```

3. **appsettings.json dosyasını yapılandırın:**
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Port=5432;Database=ZamanYonetimi;Username=postgres;Password=your_password"
  },
  "JwtSettings": {
    "SecretKey": "your-secret-key-here",
    "Issuer": "ZamanYonetimiAPI",
    "Audience": "ZamanYonetimiUsers",
    "ExpirationMinutes": 60
  }
}
```

4. **Veritabanı migration'larını çalıştırın:**
```bash
dotnet ef database update
```

5. **Uygulamayı çalıştırın:**
```bash
dotnet run
```

API `https://localhost:5001` adresinde çalışacaktır.

### Frontend Kurulumu

1. **Frontend dizinine gidin:**
```bash
cd front-end
```

2. **Bağımlılıkları yükleyin:**
```bash
npm install
```

3. **API endpoint'ini yapılandırın:**
`src/api/config.ts` dosyasında API URL'ini güncelleyin:
```typescript
export const API_BASE_URL = 'https://localhost:5001/api';
```

4. **Development server'ı başlatın:**
```bash
npm run dev
```

Uygulama `http://localhost:5173` adresinde çalışacaktır.

### Docker ile Kurulum

1. **Docker Compose ile tüm servisleri başlatın:**
```bash
docker-compose up -d
```

Bu komut PostgreSQL veritabanını ve API'yi container'lar içinde başlatacaktır.

## Kullanım

### İlk Kullanım

1. Uygulamayı açın ve kayıt olun
2. İlk girişinizde bir kullanıcı profili oluşturun
3. Kategoriler oluşturarak başlayın
4. İlk görevinizi ekleyin ve zaman takibine başlayın

### Temel İşlemler

- **Görev Ekleme**: Görevler sayfasından yeni görev ekleyebilirsiniz
- **Zaman Takibi**: Görevler sayfasında zaman takibini başlatabilirsiniz
- **Takvim Görünümü**: Takvim sayfasından etkinliklerinizi görüntüleyebilirsiniz
- **Pomodoro**: Pomodoro sayfasından çalışma seansları başlatabilirsiniz

## API Dokümantasyonu

API dokümantasyonu Swagger UI üzerinden erişilebilir:
- Development: `https://localhost:5001/swagger`
- Production: `https://your-api-domain.com/swagger`

### Ana Endpoint'ler

- **Auth**: `/api/auth/login`, `/api/auth/register`
- **Tasks**: `/api/tasks`
- **Calendar**: `/api/calendar`
- **Time Tracking**: `/api/timeentries`
- **Goals**: `/api/goals`
- **Habits**: `/api/habits`
- **Notes**: `/api/notes`
- **Projects**: `/api/projects`
- **Categories**: `/api/categories`

## Veritabanı

### Ana Tablolar

- **Users**: Kullanıcı bilgileri
- **Tasks**: Görevler
- **TimeEntries**: Zaman girişleri
- **TimeBlocks**: Zaman blokları
- **CalendarEvents**: Takvim etkinlikleri
- **Goals**: Hedefler
- **Habits**: Alışkanlıklar
- **Notes**: Notlar
- **Projects**: Projeler
- **Categories**: Kategoriler
- **Meetings**: Toplantılar

### Migration İşlemleri

Yeni migration oluşturma:
```bash
dotnet ef migrations add MigrationName
```

Migration'ları uygulama:
```bash
dotnet ef database update
```

## Deployment

### Production Build

**Backend:**
```bash
dotnet publish -c Release -o ./publish
```

**Frontend:**
```bash
npm run build:prod
```

### Docker Deployment

```bash
docker-compose -f docker-compose.prod.yml up -d
```
