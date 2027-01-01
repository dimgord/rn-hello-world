// Adds version + build numbers from version.md on top of app.json.
const fs = require('fs');
const path = require('path');

const md = fs.readFileSync(path.join(__dirname, 'version.md'), 'utf8');
const version = md.match(/version:\s*(\S+)/)[1];
const revision = parseInt(md.match(/revision:\s*(\d+)/)[1], 10);

module.exports = ({ config }) => ({
  ...config,
  version,
  ios: { ...config.ios, buildNumber: String(revision) },
  android: { ...config.android, versionCode: revision },
});
