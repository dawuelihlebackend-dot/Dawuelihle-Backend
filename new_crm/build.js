import fs from 'fs';
import path from 'path';

const files = [
  'js/config.js',
  'js/utils.js',
  'js/api.js',
  'js/views/preview.js',
  'js/views/dashboard.js',
  'js/views/clients.js',
  'js/views/workflow.js',
  'js/views/payslips.js',
  'js/views/team.js',
  'js/views/settings.js',
  'js/views/expenses.js',
  'js/views/inventory.js',
  'js/views/field_reports.js',
  'js/auth.js',
  'live_app.js'
];

let content = '';
for (const f of files) {
  const fullPath = path.resolve(f);
  if (!fs.existsSync(fullPath)) { console.warn(`⚠ Skipping missing file: ${f}`); continue; }
  content += `/* ── ${f} ── */\n` + fs.readFileSync(fullPath, 'utf8') + '\n\n';
}
fs.writeFileSync('deploy/app.js', content, 'utf8');
console.log('✓ Built deploy/app.js (' + files.length + ' files bundled)');
