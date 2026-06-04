#!/bin/sh

echo "Waiting for database..."

# Wait using timeout + MySQL ping (no extra packages needed)
until timeout 1s bash -c "cat < /dev/null > /dev/tcp/db/3306" 2>/dev/null; do
  echo "Waiting for database to be ready..."
  sleep 2
done

echo "Database is ready!"

npx prisma migrate deploy
npx prisma generate

echo "Starting application..."
exec node index.js