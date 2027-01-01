// Copies version + revision from version.md into version.ts and package.json.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const md = fs.readFileSync(path.join(root, 'version.md'), 'utf8');
const version = md.match(/version:\s*(\S+)/)[1];
const revision = parseInt(md.match(/revision:\s*(\d+)/)[1], 10);

fs.writeFileSync(
  path.join(root, 'version.ts'),
  `// Generated from version.md by scripts/sync-version.js - do not edit.
export const VERSION = '${version}';
export const REVISION = ${revision};
export const VERSION_STRING = \`\${VERSION}.\${REVISION}\`;
`,
);

const pkgPath = path.join(root, 'package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
pkg.version = version;
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');

console.log(`version ${version}, revision ${revision}`);
