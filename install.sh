#!/bin/bash

# Gemini Powerpack - Frictionless Installer
# Targets: Linux (Fedora/Ubuntu) and macOS

echo "🚀 Welcome to Gemini Powerpack: Omni-Workstation!"
echo "Initializing Gemini Package Manager (GPM)..."

BIN_DIR="$(pwd)/bin"

# 1. Make sure GPM is executable
chmod +x "$BIN_DIR/gpm" "$BIN_DIR/gpm.js"

# 2. Add bin to PATH temporarily for installation
export PATH="$BIN_DIR:$PATH"

# 3. Discover and install core MCPs
echo "📦 Installing core system components..."
npm install --silent

echo "⚡ Deploying MCPs via GPM..."
gpm install file-transfer
gpm install doc-reader
gpm install omni-bridge
gpm install token-master

echo "✅ Installation Complete!"
echo ""
echo "🔥 You can now use the Gemini Package Manager directly."
echo "To use 'gpm' anywhere, add this to your ~/.bashrc or ~/.zshrc:"
echo "export PATH=\"$BIN_DIR:\$PATH\""
echo ""
echo "Run 'gpm discover' anytime to find new MCPs."
