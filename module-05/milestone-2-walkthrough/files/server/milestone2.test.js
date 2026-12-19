import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp, finishLogin } from './auth-fixtures.js';
import { milestone2Fixtures } from './milestone2-fixtures.js';
import { hashPassword } from './passwords.js';
import mongoose from 'mongoose';
import { Project, ProjectTask } from './milestone2-models.js';

const password = 'A fictional practice passphrase 42!';
const passwordHash = await hashPassword(password);

test('MongoDB schemas require the relationship and define owner-scoped indexes', async () => {
  const owner = new mongoose.Types.ObjectId();
  const project = new Project({ owner, name: ' Study planner ' });
  await project.validate();
  assert.equal(project.name, 'Study planner');
  await assert.rejects(new Project({ name: 'Missing owner' }).validate());
  await new ProjectTask({ owner, project: project._id, title: 'Read slides' }).validate();
  await assert.rejects(new ProjectTask({ owner, title: 'Missing parent' }).validate());
  assert.ok(Project.schema.indexes().some(([keys, options]) => keys.owner === 1 && keys.name === 1 && options.unique));
  assert.ok(ProjectTask.schema.indexes().some(([keys]) => keys.owner === 1 && keys.project === 1));
});

async function signIn(app, email) {
  const agent = request.agent(app);
  const { csrfToken } = (await agent.get('/api/auth/csrf').expect(200)).body;
  const pending = await agent.post('/api/auth/login').set('X-CSRF-Token', csrfToken).send({ email, password }).expect(202);
  const result = await finishLogin(app, agent, pending, email);
  return { agent, csrf: result.body.csrfToken };
}

test('two accounts, two collections, and owner-scoped task CRUD', async () => {
  const data = milestone2Fixtures();
  for (const email of ['a@example.test', 'b@example.test']) await data.User.create({ email, passwordHash, emailVerifiedAt: new Date() });
  const app = createApp({ ...data, secret: 'practice-only-session-secret-for-tests', dummyHash: passwordHash, limiter: false });
  const a = await signIn(app, 'a@example.test');
  const b = await signIn(app, 'b@example.test');
  const write = (account, method, path, body = {}) => account.agent[method](path).set('X-CSRF-Token', account.csrf).send(body);

  await request(app).get('/api/projects').expect(401);
  await a.agent.post('/api/projects').send({ name: 'No token' }).expect(403);
  await write(a, 'post', '/api/projects', { name: '   ' }).expect(400);
  const { project } = (await write(a, 'post', '/api/projects', { name: '  Study planner ' }).expect(201)).body;
  assert.equal(project.name, 'Study planner');
  await write(a, 'post', '/api/projects', { name: 'Study planner' }).expect(409);
  const second = (await write(a, 'post', '/api/projects', { name: 'Other project' }).expect(201)).body.project;
  assert.equal((await a.agent.get('/api/projects').expect(200)).body.projects.length, 2);
  assert.deepEqual((await b.agent.get('/api/projects').expect(200)).body.projects, []);
  await write(b, 'post', '/api/project-tasks', { projectId: project.id, title: 'Other account' }).expect(404);
  await b.agent.get(`/api/project-tasks?projectId=${project.id}`).expect(404);
  await write(a, 'post', '/api/project-tasks', { projectId: project.id, title: ' ', owner: 'forged' }).expect(400);
  await write(a, 'post', '/api/project-tasks', { projectId: 'invalid', title: 'Wrong ID' }).expect(400);

  const { task } = (await write(a, 'post', '/api/project-tasks', { projectId: project.id, title: 'Read slides' }).expect(201)).body;
  assert.equal(task.projectId, project.id);
  const path = `/api/project-tasks/${task.id}`;
  assert.deepEqual((await a.agent.get(`/api/project-tasks?projectId=${project.id}`).expect(200)).body.tasks, [task]);
  assert.deepEqual((await a.agent.get(`/api/project-tasks?projectId=${second.id}`).expect(200)).body.tasks, []);
  assert.deepEqual((await a.agent.get(path).expect(200)).body.task, task);
  await b.agent.get(path).expect(404);
  await write(b, 'patch', path, { title: 'Changed by B' }).expect(404);
  await write(b, 'delete', path).expect(404);
  assert.deepEqual((await a.agent.get(path).expect(200)).body.task, task);
  await write(a, 'patch', path, { projectId: second.id }).expect(400);
  await write(a, 'patch', path, { completed: 'false' }).expect(400);
  const updated = (await write(a, 'patch', path, { title: 'Review slides', completed: true }).expect(200)).body.task;
  assert.equal(updated.title, 'Review slides');
  assert.equal(updated.completed, true);
  assert.deepEqual((await a.agent.get(path).expect(200)).body.task, updated);
  await write(a, 'delete', path).expect(204);
  await a.agent.get(path).expect(404);
  assert.deepEqual((await a.agent.get(`/api/project-tasks?projectId=${project.id}`).expect(200)).body.tasks, []);
});
