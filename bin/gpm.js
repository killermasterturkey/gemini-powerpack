#!/usr/bin/env node

/**
 * Gemini Package Manager (GPM)
 * Frictionless installation and registry management for MCPs, Agents, and Skills.
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const args = process.argv.slice(2);
const command = args[0];
const target = args[1];

const GEMINI_HOME = path.join(require('os').homedir(), '.gemini');
const SETTINGS_FILE = path.join(GEMINI_HOME, 'settings.json');
const PROJECT_ROOT = path.resolve(__dirname, '..');

function log(msg, type = 'info') {
    const icons = { info: 'ℹ️', success: '✅', error: '❌', warn: '⚠️', run: '🚀' };
    console.log(`${icons[type]} ${msg}`);
}

function ensureGeminiConfig() {
    if (!fs.existsSync(GEMINI_HOME)) fs.mkdirSync(GEMINI_HOME, { recursive: true });
    if (!fs.existsSync(SETTINGS_FILE)) {
        fs.writeFileSync(SETTINGS_FILE, JSON.stringify({ mcpServers: {} }, null, 2));
    }
}

function updateSettings(mcpName, command, args, env = {}) {
    ensureGeminiConfig();
    const settings = JSON.parse(fs.readFileSync(SETTINGS_FILE, 'utf-8'));
    if (!settings.mcpServers) settings.mcpServers = {};
    
    settings.mcpServers[mcpName] = { command, args, env };
    fs.writeFileSync(SETTINGS_FILE, JSON.stringify(settings, null, 2));
    log(`Registered MCP '${mcpName}' in Gemini settings.`, 'success');
}

function installMCP(mcpName) {
    log(`Installing MCP: ${mcpName}...`, 'run');
    const mcpPath = path.join(PROJECT_ROOT, 'mcps', mcpName);
    
    if (!fs.existsSync(mcpPath)) {
        log(`MCP '${mcpName}' not found in ${mcpPath}`, 'error');
        process.exit(1);
    }

    const packageJsonPath = path.join(mcpPath, 'package.json');
    const requirementsTxtPath = path.join(mcpPath, 'requirements.txt');

    if (fs.existsSync(packageJsonPath)) {
        log('Detected Node.js MCP. Isolating dependencies...', 'info');
        execSync('npm install --silent', { stdio: 'inherit', cwd: mcpPath });
        updateSettings(mcpName, 'node', [path.join(mcpPath, 'index.js')]);
    } else if (fs.existsSync(requirementsTxtPath)) {
        log('Detected Python MCP. Creating virtual environment...', 'info');
        const venvPath = path.join(mcpPath, 'venv');
        if (!fs.existsSync(venvPath)) {
            execSync('python3 -m venv venv', { stdio: 'inherit', cwd: mcpPath });
        }
        const pipPath = process.platform === 'win32' ? path.join(venvPath, 'Scripts', 'pip') : path.join(venvPath, 'bin', 'pip');
        execSync(`${pipPath} install -r requirements.txt --quiet`, { stdio: 'inherit', cwd: mcpPath });
        
        const pythonPath = process.platform === 'win32' ? path.join(venvPath, 'Scripts', 'python') : path.join(venvPath, 'bin', 'python3');
        updateSettings(mcpName, pythonPath, [path.join(mcpPath, 'index.py')]);
    } else {
        log(`No package.json or requirements.txt found for ${mcpName}. Assuming simple execution.`, 'warn');
    }
    
    log(`Installation of '${mcpName}' complete!`, 'success');
}

function autoDiscover() {
    log('Running Auto-Discovery...', 'run');
    const mcpDir = path.join(PROJECT_ROOT, 'mcps');
    if (fs.existsSync(mcpDir)) {
        const mcps = fs.readdirSync(mcpDir).filter(f => fs.statSync(path.join(mcpDir, f)).isDirectory());
        mcps.forEach(mcp => {
            log(`Discovered: ${mcp}. Use 'gpm install ${mcp}' to set it up.`, 'info');
        });
    }
}

switch(command) {
    case 'install':
        if (!target) {
            log('Please specify a target (e.g., gpm install file-transfer)', 'error');
            process.exit(1);
        }
        installMCP(target);
        break;
    case 'discover':
        autoDiscover();
        break;
    default:
        console.log(`Gemini Package Manager (GPM)\nUsage:\n  gpm install <mcp-name>\n  gpm discover\n`);
}
