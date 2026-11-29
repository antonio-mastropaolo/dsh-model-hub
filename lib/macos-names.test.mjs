import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const plist = readFileSync(path.join(root, 'macos', 'Info.plist'), 'utf8');
const val = (key) => plist.match(new RegExp(`<key>${key}</key>\\s*<string>([^<]*)</string>`))?.[1];

test('macOS app name, executable and bundle id carry no version number', () => {
  for (const key of ['CFBundleName', 'CFBundleDisplayName', 'CFBundleExecutable']) {
    assert.ok(val(key), key);
    assert.doesNotMatch(val(key), /(^|[ ._-])[vV][0-9]+$/, key);
  }
  assert.doesNotMatch(val('CFBundleIdentifier'), /\.[vV][0-9]+$/);
});
