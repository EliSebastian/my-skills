#!/usr/bin/env bash
set -eu
stamp="$(date +%Y%m%d-%H%M)"
pg_dump "$DATABASE_URL" | gzip > "/var/backups/mailer-$stamp.sql.gz"
find /var/backups -name 'mailer-*.sql.gz' -mtime +7 -delete
