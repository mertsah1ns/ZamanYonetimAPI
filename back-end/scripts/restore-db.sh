#!/bin/bash
# Database restore script for Docker

if [ -z "$1" ]; then
    echo "Kullanım: ./restore-db.sh <backup_file.sql>"
    exit 1
fi

BACKUP_FILE=$1

if [ ! -f "$BACKUP_FILE" ]; then
    echo "❌ Yedek dosyası bulunamadı: $BACKUP_FILE"
    exit 1
fi

echo "Veritabanı geri yükleniyor: $BACKUP_FILE"
echo "⚠️  DİKKAT: Mevcut veriler silinecek!"

read -p "Devam etmek istediğinize emin misiniz? (y/N): " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "İşlem iptal edildi."
    exit 1
fi

docker exec -i zamanyonetimi-postgres psql -U postgres -d ZamanYonetimiDb < $BACKUP_FILE

if [ $? -eq 0 ]; then
    echo "✅ Veritabanı başarıyla geri yüklendi!"
else
    echo "❌ Geri yükleme hatası!"
    exit 1
fi

