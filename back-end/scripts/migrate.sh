#!/bin/bash
# Migration script for Docker

echo "Migration'lar uygulanıyor..."

# Connection string'i environment variable'dan al veya default kullan
CONNECTION_STRING="${CONNECTION_STRING:-Host=postgres;Port=5432;Database=ZamanYonetimiDb;Username=postgres;Password=postgres123}"

docker exec zamanyonetimi-api dotnet ef database update --connection "$CONNECTION_STRING"

if [ $? -eq 0 ]; then
    echo "✅ Migration'lar başarıyla uygulandı!"
else
    echo "❌ Migration hatası!"
    exit 1
fi

