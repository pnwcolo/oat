#!/bin/bash

# Start Open Action Tracker in development mode

echo "🚀 Starting Open Action Tracker (Development Mode)"
echo ""

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker Desktop first."
    exit 1
fi

echo "✅ Docker is running"
echo ""

# Start infrastructure services
echo "📦 Starting infrastructure services (PostgreSQL, Redis, MinIO)..."
docker-compose -f docker-compose.dev.yml up -d

# Wait for services to be ready
echo "⏳ Waiting for services to be ready..."
sleep 5

# Check if PostgreSQL is ready
echo "🔍 Checking PostgreSQL..."
until docker exec oat-postgres-dev pg_isready -U oat_user -d oat_db > /dev/null 2>&1; do
    echo "   Waiting for PostgreSQL..."
    sleep 2
done
echo "✅ PostgreSQL is ready"

# Run migrations
echo "🔄 Running database migrations..."
cd backend && npm run migrate
cd ..

echo ""
echo "✅ Infrastructure is ready!"
echo ""
echo "📝 Next steps:"
echo "   1. Open a new terminal and run: cd backend && npm run dev"
echo "   2. Open another terminal and run: cd frontend && npm run dev"
echo "   3. Visit http://localhost:5173 in your browser"
echo "   4. Login with: admin@oat.local / admin123"
echo ""
