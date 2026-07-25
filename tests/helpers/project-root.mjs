import { join, resolve } from 'node:path';

export const root = new URL('../..', import.meta.url).pathname;
export const project = process.env.DASHDROP_PROJECT_DIR
  ? resolve(process.env.DASHDROP_PROJECT_DIR)
  : join(root, 'project');
