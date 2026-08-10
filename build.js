import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));

let requiredNode = 'Not Specified';
try {
    const pkg = JSON.parse(readFileSync(join(__dirname, 'package.json'), 'utf8'));
    requiredNode = pkg.engines?.node || 'Not Specified';
} catch (e) {
    console.error('Could not read package.json');
}

const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Node 24 Deployment Test (Static Build)</title>
    <style>
        :root {
            --bg: #0f172a;
            --card-bg: #1e293b;
            --accent: #38bdf8;
            --text-main: #f8fafc;
            --text-dim: #94a3b8;
            --success: #22c55e;
        }
        body {
            margin: 0;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: var(--bg);
            color: var(--text-main);
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        .card {
            background: var(--card-bg);
            padding: 2.5rem 3rem;
            border-radius: 12px;
            text-align: center;
            box-shadow: 0 10px 40px rgba(0,0,0,0.4);
        }
        h1 { color: var(--accent); margin-bottom: 0.5rem; }
        .badge {
            display: inline-block;
            margin-top: 1rem;
            padding: 0.4rem 0.9rem;
            border-radius: 999px;
            background: rgba(34,197,94,0.15);
            color: var(--success);
            font-size: 0.85rem;
        }
        .dim { color: var(--text-dim); font-size: 0.85rem; margin-top: 1.5rem; }
    </style>
</head>
<body>
    <div class="card">
        <h1>Static Build Test</h1>
        <p>Required Node version: <strong>${requiredNode}</strong></p>
        <span class="badge">Built via npm run build</span>
        <p class="dim">Generated at build time into dist/index.html</p>
    </div>
</body>
</html>
`;

mkdirSync(join(__dirname, 'dist'), { recursive: true });
writeFileSync(join(__dirname, 'dist', 'index.html'), html);
console.log('Built dist/index.html');
