#!/bin/bash

# Setup script for development

echo "🚀 Setting up Task Management API development environment..."

# Check if .env exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file from template..."
    cp .env.example .env
    echo "✅ .env file created. Please update it with your database credentials."
else
    echo "✅ .env file already exists."
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Generate Prisma client
echo "🔧 Generating Prisma client..."
npm run db:generate

echo ""
echo "🎉 Setup complete! Next steps:"
echo ""
echo "1. Update your .env file with correct database URL"
echo "2. Run migrations: npm run db:migrate"  
echo "3. Start development server: npm run dev"
echo ""
echo "📚 API Documentation will be available at: http://localhost:3000/api-docs"
echo "🔧 Database GUI (if using Docker): http://localhost:8080"
echo ""