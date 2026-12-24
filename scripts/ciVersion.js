#!/usr/bin/env node
/**
 * CI Version Helper
 *
 * Single source of truth for release versions in the GitHub Actions workflows.
 *
 * - On a tag build (refs/tags/vX.Y.Z) the tag must match the "version" field in
 *   package.json, otherwise the workflow fails early (prevents mismatched store
 *   uploads).
 * - On a manual run (workflow_dispatch) or a release on merge the package.json
 *   version is used.
 *
 * Exports to $GITHUB_ENV (or prints, when run locally):
 *   VERSION_NAME      e.g. 1.6.0           -> Android versionName, iOS MARKETING_VERSION
 *   VERSION_CODE      e.g. 10600           -> Android versionCode (MAJOR*10000 + MINOR*100 + PATCH)
 *   IOS_BUILD_NUMBER  e.g. 10600.42        -> iOS CURRENT_PROJECT_VERSION (versionCode + run number,
 *                                             so re-runs of the same version can still be uploaded)
 */
const fs = require('fs');
const path = require('path');

// Highest versionCode that was assigned by hand before this script existed.
// Google Play rejects every upload that is not greater than what it has seen.
const LAST_MANUAL_VERSION_CODE = 19;

function fail(message) {
  console.error(`::error::${message}`);
  process.exit(1);
}

const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf8'));
const pkgVersion = pkg.version;

const ref = process.env.GITHUB_REF ?? '';
const tagPrefix = 'refs/tags/v';
const tagVersion = ref.startsWith(tagPrefix) ? ref.slice(tagPrefix.length) : null;

if (tagVersion !== null && tagVersion !== pkgVersion) {
  fail(`Tag v${tagVersion} does not match package.json version ${pkgVersion}. ` +
    `Run "npm version ${tagVersion} --no-git-tag-version", commit, and tag again.`);
}

const versionName = tagVersion ?? pkgVersion;
const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(versionName);
if (!match) {
  fail(`Version "${versionName}" is not in MAJOR.MINOR.PATCH format.`);
}

const [major, minor, patch] = match.slice(1).map(Number);
const maxPart = 99;
if (minor > maxPart || patch > maxPart) {
  fail(`MINOR and PATCH must be <= ${maxPart} for the versionCode scheme (got ${versionName}).`);
}

const versionCode = major * 10000 + minor * 100 + patch;
if (versionCode <= LAST_MANUAL_VERSION_CODE) {
  fail(`versionCode ${versionCode} must be greater than ${LAST_MANUAL_VERSION_CODE}.`);
}
const runNumber = process.env.GITHUB_RUN_NUMBER ?? '0';
const iosBuildNumber = `${versionCode}.${runNumber}`;

const output = [
  `VERSION_NAME=${versionName}`,
  `VERSION_CODE=${versionCode}`,
  `IOS_BUILD_NUMBER=${iosBuildNumber}`,
].join('\n');

if (process.env.GITHUB_ENV) {
  fs.appendFileSync(process.env.GITHUB_ENV, `${output}\n`);
}
console.log(output);
