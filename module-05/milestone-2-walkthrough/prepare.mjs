import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const walkthrough = dirname(fileURLToPath(import.meta.url));
const repository = resolve(walkthrough, '../..');
const baseline = resolve(walkthrough, '../task-app');
const destination = resolve(process.argv[2] ?? join(repository, '../milestone2-practice'));
const relativeDestination = relative(repository, destination);
if (!relativeDestination || (!isAbsolute(relativeDestination) && relativeDestination !== '..' && !relativeDestination.startsWith(`..${sep}`))) {
  throw new Error('Choose a new practice folder outside the course-examples repository.');
}
if (existsSync(destination)) throw new Error(`The folder already exists: ${destination}. Choose a new folder.`);

// Copy only source and setup files. Always create a fresh practice copy.
const skip = new Set(['node_modules', 'dist', '.git', 'coverage', '.vite']);
const copySource = path => {
  const name = path.split(/[\\/]/).pop();
  return !skip.has(name) && (!name.startsWith('.env') || name === '.env.example') && !name.endsWith('.log');
};
mkdirSync(destination, { recursive: true });
for (const folder of ['client', 'server']) {
  cpSync(join(baseline, folder), join(destination, folder), { recursive: true, filter: copySource });
}
cpSync(join(repository, '.gitignore'), join(destination, '.gitignore'));
cpSync(join(walkthrough, 'files'), destination, { recursive: true });

// The added routes use the same authentication and request middleware as the base app.
function replaceOnce(file, before, after) {
  const path = join(destination, file);
  const code = readFileSync(path, 'utf8');
  if (code.split(before).length !== 2) throw new Error(`The Module 5 baseline changed: ${file}`);
  writeFileSync(path, code.replace(before, after));
}
replaceOnce('server/app.js', "import { installAuth } from './auth.js';", "import { installAuth } from './auth.js';\nimport { installProjectRoutes } from './milestone2-routes.js';");
replaceOnce('server/app.js', 'export function createApp({ User, Task, store,', 'export function createApp({ User, Task, Project, ProjectTask, store,');
replaceOnce('server/app.js', "  app.use('/api/tasks', requireUser);", "  if (Project && ProjectTask) installProjectRoutes(app, { Project, ProjectTask, requireUser });\n  app.use('/api/tasks', requireUser);");
replaceOnce('server/server.js', "import { User, Task } from './models.js';", "import { User, Task } from './models.js';\nimport { Project, ProjectTask } from './milestone2-models.js';");
replaceOnce('server/server.js', 'await User.init();', 'await User.init();\nawait Project.init();\nawait ProjectTask.init();');
replaceOnce('server/server.js', 'createApp({ User, Task, store,', 'createApp({ User, Task, Project, ProjectTask, store,');
replaceOnce('server/.env.example', 'cs418_module5', 'cs418_milestone2_practice');
replaceOnce('server/.env.example', '# Use your own sender account and its Google App Password; see ../AUTH_SETUP.md.', '# Use your Mailgun sandbox domain, sending key, and region.');
console.log(`Practice project created at ${destination}\nFollow the Milestone 2 walkthrough README to install packages and run it.`);
