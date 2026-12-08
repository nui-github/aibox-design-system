// Fails if override CSS references a token that does not exist, or hard-codes colors.
import { readFile } from 'node:fs/promises';

const tokens = await readFile('dist/tokens.css', 'utf8');
const override = await readFile('dist/ng-zorro-override.css', 'utf8');
const defined = new Set([...tokens.matchAll(/(--aibox-[\w-]+)\s*:/g)].map(m => m[1]));
const used = new Set([...override.matchAll(/var\((--aibox-[\w-]+)/g)].map(m => m[1]));
// set by the app at runtime, not design tokens
const runtimeVars = new Set(['--aibox-time-field-width', '--aibox-select-max-h', '--aibox-select-max-h-list', '--aibox-dialog-max-height']);
const errors = [];
for (const v of used) if (!defined.has(v) && !runtimeVars.has(v)) errors.push(`undefined token: ${v}`);
const stripped = override.replace(/\/\*[\s\S]*?\*\//g, '');
if (/#[0-9a-fA-F]{3,8}\b/.test(stripped)) errors.push('hard-coded color in ng-zorro-override.css');
// a block left open by a copy-paste error makes the browser drop every rule after it (v0.57.1 nearly shipped one)
{
  const noStr = stripped.replace(/"[^"\n]*"|'[^'\n]*'/g, '');
  const open = (noStr.match(/{/g) || []).length, close = (noStr.match(/}/g) || []).length;
  if (open !== close) errors.push(`ng-zorro-override.css: ${open} "{" but ${close} "}" (a rule is not closed)`);
}

// Docs site stays in step with the override: every component section ("Source: Figma" header) must be
// registered in site/scripts/gen-data.mjs and have a page + route + menu entry.
const sectionCount = (await readFile('src/ng-zorro-override.css', 'utf8')).match(/Source: Figma/g)?.length ?? 0;
const gen = await readFile('site/scripts/gen-data.mjs', 'utf8');
const ids = [...gen.matchAll(/^\s*\['([a-z-]+)', \//gm)].map(m => m[1]);
if (ids.length !== sectionCount) errors.push(`site: override has ${sectionCount} "Source: Figma" sections but site/scripts/gen-data.mjs registers ${ids.length}; add the new section to the site (see CLAUDE.md)`);
// a section may live on another section's page (the Chip rules are shown on the Tag page)
const hostedBy = { 'chip-filter': 'tag' };
const routes = await readFile('site/src/app/app.routes.ts', 'utf8');
const nav = await readFile('site/src/app/nav.ts', 'utf8');
for (const id of ids) {
  const host = hostedBy[id] ?? id;
  const page = await readFile(`site/src/app/pages/${host}.ts`, 'utf8').catch(() => null);
  if (page === null) errors.push(`site: missing page site/src/app/pages/${host}.ts`);
  else if (!page.includes(`<app-css-panel id="${id}"`)) errors.push(`site: page ${host}.ts must render <app-css-panel id="${id}" />`);
  if (!routes.includes(`path: '${host}'`)) errors.push(`site: no route for "${host}" in site/src/app/app.routes.ts`);
  if (!nav.includes(`path: '${host}'`)) errors.push(`site: no menu entry for "${host}" in site/src/app/nav.ts`);
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`ok: ${defined.size} tokens, ${used.size} used by override`);
