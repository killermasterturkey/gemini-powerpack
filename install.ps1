# Gemini Powerpack - Frictionless Installer for Windows

Write-Host "🚀 Welcome to Gemini Powerpack: Omni-Workstation!" -ForegroundColor Cyan
Write-Host "Initializing Gemini Package Manager (GPM)..." -ForegroundColor Cyan

$BIN_DIR = "$((Get-Location).Path)\bin"

# Install root dependencies
Write-Host "📦 Installing core system components..." -ForegroundColor Green
npm install --silent

# Deploy MCPs via GPM
Write-Host "⚡ Deploying MCPs via GPM..." -ForegroundColor Green
& "$BIN_DIR\gpm.cmd" install file-transfer
& "$BIN_DIR\gpm.cmd" install doc-reader
& "$BIN_DIR\gpm.cmd" install omni-bridge
& "$BIN_DIR\gpm.cmd" install token-master

Write-Host "✅ Installation Complete!" -ForegroundColor Cyan
Write-Host ""
Write-Host "🔥 You can now use the Gemini Package Manager directly."
Write-Host "To use 'gpm' anywhere, please add the following path to your System Environment Variables:"
Write-Host "$BIN_DIR"
Write-Host ""
Write-Host "Run 'gpm discover' anytime to find new MCPs."
