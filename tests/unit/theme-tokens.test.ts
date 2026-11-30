import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

function getGlobalsCss(): string {
  const cssPath = path.resolve(process.cwd(), 'app/globals.css');
  return fs.readFileSync(cssPath, 'utf-8');
}


test('globals.css defines shared design tokens in :root', () => {
  const css = getGlobalsCss();
  const rootBlockMatch = css.match(/:root\s*\{([^}]+)\}/);
  assert.ok(rootBlockMatch, ':root block should exist in globals.css');
  const rootBlock = rootBlockMatch[1];

  const expectedRootTokens: Record<string, string> = {
    '--background': '#f8fafc',
    '--foreground': '#0f172a',
    '--card': '#ffffff',
    '--card-foreground': '#0f172a',
    '--popover': '#ffffff',
    '--popover-foreground': '#0f172a',
    '--primary': '#2563eb',
    '--primary-foreground': '#ffffff',
    '--secondary': '#f1f5f9',
    '--secondary-foreground': '#1e293b',
    '--muted': '#f1f5f9',
    '--muted-foreground': '#64748b',
    '--accent': '#eff6ff',
    '--accent-foreground': '#1d4ed8',
    '--border': '#e2e8f0',
    '--input': '#cbd5e1',
    '--ring': '#2563eb',
    '--sidebar': '#ffffff',
    '--sidebar-foreground': '#334155',
    '--sidebar-primary': '#2563eb',
    '--sidebar-primary-foreground': '#ffffff',
    '--sidebar-accent': '#eff6ff',
    '--sidebar-accent-foreground': '#1d4ed8',
    '--sidebar-border': '#e2e8f0',
    '--sidebar-ring': '#93c5fd',
  };

  for (const [property, expectedValue] of Object.entries(expectedRootTokens)) {
    const regex = new RegExp(`${property}:\\s*${expectedValue}\\b`, 'i');
    assert.match(
      rootBlock,
      regex,
      `:root must define ${property}: ${expectedValue};`
    );
  }
});
