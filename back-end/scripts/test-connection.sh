#!/bin/bash
# Connection test script

echo "🔌 Bağlantı test ediliyor..."

# Connection string
CONNECTION_STRING="Host=postgres;Port=5432;Database=ZamanYonetimiDb;Username=postgres;Password=postgres123"

# API container'ından PostgreSQL'e bağlanmayı dene
echo "1️⃣  API container'ından PostgreSQL'e bağlantı testi..."
docker exec zamanyonetimi-api dotnet ef dbcontext info --connection "$CONNECTION_STRING" 2>&1 | head -5

if [ $? -eq 0 ]; then
    echo "✅ API container'dan PostgreSQL'e bağlantı başarılı!"
else
    echo "❌ API container'dan PostgreSQL'e bağlantı başarısız!"
    echo ""
    echo "Kontrol edin:"
    echo "  - PostgreSQL container çalışıyor mu? (docker-compose ps)"
    echo "  - Network bağlantısı var mı? (docker exec zamanyonetimi-api ping postgres)"
    echo "  - Connection string doğru mu?"
    exit 1
fi

echo ""
echo "2️⃣  PostgreSQL container'ından bağlantı testi..."
docker exec zamanyonetimi-postgres psql -U postgres -d ZamanYonetimiDb -c "SELECT version();" > /dev/null 2>&1

if [ $? -eq 0 ]; then
    echo "✅ PostgreSQL container içinden bağlantı başarılı!"
else
    echo "❌ PostgreSQL container içinden bağlantı başarısız!"
    exit 1
fi

echo ""
echo "✅ Tüm bağlantı testleri başarılı!"

