#!/bin/bash

# BOZQ Barbershop - Frontend Export Script
echo "🚀 Exporting Frontend for Vercel/GitHub..."

# Build production
echo "📦 Building production assets..."
npm run build

# Create export directory
EXPORT_DIR="bozq-frontend-export"
rm -rf $EXPORT_DIR
mkdir -p $EXPORT_DIR

# Copy necessary files
echo "📁 Copying files..."
cp -r dist $EXPORT_DIR/
cp -r public $EXPORT_DIR/
cp -r src $EXPORT_DIR/
cp package.json $EXPORT_DIR/
cp package-lock.json $EXPORT_DIR/
cp index.html $EXPORT_DIR/
cp vite.config.ts $EXPORT_DIR/
cp tsconfig.json $EXPORT_DIR/
cp tsconfig.app.json $EXPORT_DIR/
cp tsconfig.node.json $EXPORT_DIR/
cp tailwind.config.js $EXPORT_DIR/
cp postcss.config.js $EXPORT_DIR/
cp vercel.json $EXPORT_DIR/
cp README.md $EXPORT_DIR/
cp DEPLOYMENT.md $EXPORT_DIR/
cp .gitignore $EXPORT_DIR/

# Create tar.gz
echo "🗜️  Creating archive..."
tar -czf bozq-frontend-export.tar.gz $EXPORT_DIR

echo "✅ Export complete!"
echo "📦 File: bozq-frontend-export.tar.gz"
echo ""
echo "📤 To deploy:"
echo "  1. Extract: tar -xzf bozq-frontend-export.tar.gz"
echo "  2. cd bozq-frontend-export"
echo "  3. npm install"
echo "  4. Push to GitHub or deploy to Vercel"
