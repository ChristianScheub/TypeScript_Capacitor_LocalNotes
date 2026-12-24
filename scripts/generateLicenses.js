#!/usr/bin/env node
/**
 * Writes the list of used open source libraries shown in the settings screen.
 * license-checker adds absolute paths of the build machine (path, licenseFile,
 * noticeFile); they are removed so that no local paths end up in the app.
 */
const fs = require('fs');
const path = require('path');
const checker = require('license-checker');

const root = path.resolve(__dirname, '..');
const target = path.join(root, 'src/modules/legal/usedLibs/licenses.json');

checker.init({ start: root, production: true }, (error, packages) => {
  if (error) {
    throw error;
  }
  for (const info of Object.values(packages)) {
    delete info.path;
    delete info.licenseFile;
    delete info.noticeFile;
  }
  fs.writeFileSync(target, `${JSON.stringify(packages, null, 2)}\n`);
});
