#!/bin/bash
# Database backup script for Docker

BACKUP_DIR="./backups"
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="$BACKUP_DIR/backup_$DATE.sql"

mkdir -p $BACKUP_DIR

echo "Veritabanı yedeği alınıyor: $BACKUP_FILE"

docker exec zamanyonetimi-postgres pg_dump -U postgres ZamanYonetimiDb > $BACKUP_FILE

if [ $? -eq 0 ]; then
    echo "✅ Yedek başarıyla alındı: $BACKUP_FILE"
    # Son 7 günden eski yedekleri sil
    find $BACKUP_DIR -name "backup_*.sql" -mtime +7 -delete
else
    echo "❌ Yedek alma hatası!"
    exit 1
fi

