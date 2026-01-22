#!/bin/bash
# Database connection check script

echo "🔍 Veritabanı durumu kontrol ediliyor..."

# PostgreSQL container'ının çalışıp çalışmadığını kontrol et
if ! docker ps | grep -q zamanyonetimi-postgres; then
    echo "❌ PostgreSQL container çalışmıyor!"
    echo "Container'ı başlatmak için: docker-compose up -d postgres"
    exit 1
fi

echo "✅ PostgreSQL container çalışıyor"

# PostgreSQL'e bağlanmayı dene
echo "🔌 PostgreSQL bağlantısı test ediliyor..."
docker exec zamanyonetimi-postgres pg_isready -U postgres

if [ $? -eq 0 ]; then
    echo "✅ PostgreSQL erişilebilir"
else
    echo "❌ PostgreSQL'e bağlanılamıyor!"
    exit 1
fi

# Veritabanlarını listele
echo ""
echo "📊 Mevcut veritabanları:"
docker exec zamanyonetimi-postgres psql -U postgres -c "\l" | grep -E "Name|ZamanYonetimiDb"

# ZamanYonetimiDb veritabanının varlığını kontrol et
if docker exec zamanyonetimi-postgres psql -U postgres -lqt | cut -d \| -f 1 | grep -qw ZamanYonetimiDb; then
    echo "✅ ZamanYonetimiDb veritabanı mevcut"
else
    echo "❌ ZamanYonetimiDb veritabanı bulunamadı!"
    echo "Veritabanını oluşturmak için: ./scripts/create-db.sh"
    exit 1
fi

echo ""
echo "✅ Tüm kontroller başarılı!"

