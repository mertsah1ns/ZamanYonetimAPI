#!/bin/bash
# Database creation script

echo "🗄️  Veritabanı oluşturuluyor..."

# PostgreSQL container'ının çalışıp çalışmadığını kontrol et
if ! docker ps | grep -q zamanyonetimi-postgres; then
    echo "❌ PostgreSQL container çalışmıyor!"
    echo "Container'ı başlatmak için: docker-compose up -d postgres"
    exit 1
fi

# Veritabanının zaten var olup olmadığını kontrol et
if docker exec zamanyonetimi-postgres psql -U postgres -lqt | cut -d \| -f 1 | grep -qw ZamanYonetimiDb; then
    echo "⚠️  ZamanYonetimiDb veritabanı zaten mevcut!"
    read -p "Silmek ve yeniden oluşturmak istiyor musunuz? (y/N): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        echo "🗑️  Mevcut veritabanı siliniyor..."
        docker exec zamanyonetimi-postgres psql -U postgres -c "DROP DATABASE IF EXISTS \"ZamanYonetimiDb\";"
    else
        echo "İşlem iptal edildi."
        exit 0
    fi
fi

# Veritabanını oluştur
echo "📦 ZamanYonetimiDb veritabanı oluşturuluyor..."
docker exec zamanyonetimi-postgres psql -U postgres -c "CREATE DATABASE \"ZamanYonetimiDb\";"

if [ $? -eq 0 ]; then
    echo "✅ Veritabanı başarıyla oluşturuldu!"
    
    # İzinleri ayarla
    echo "🔐 İzinler ayarlanıyor..."
    docker exec zamanyonetimi-postgres psql -U postgres -c "GRANT ALL PRIVILEGES ON DATABASE \"ZamanYonetimiDb\" TO postgres;"
    
    echo ""
    echo "✅ Veritabanı hazır! Migration'ları uygulamak için:"
    echo "   ./scripts/migrate.sh"
else
    echo "❌ Veritabanı oluşturma hatası!"
    exit 1
fi

