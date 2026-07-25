import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const projectIndex = process.argv.indexOf('--project');
const project = projectIndex === -1 ? 'project' : process.argv[projectIndex + 1];
const env = { ...process.env, DASHDROP_PROJECT_DIR: join(root, project) };

const files = readdirSync(join(root, 'tests'))
  .filter((file) => file.endsWith('.test.mjs'))
  .sort();

for (const file of files) {
  const result = spawnSync(process.execPath, [join(root, 'tests', file)], {
    cwd: root,
    env,
    stdio: 'inherit'
  });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}
