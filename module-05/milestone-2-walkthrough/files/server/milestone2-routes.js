import { AppError } from './errors.js';

const publicProject = project => ({ id: String(project._id), name: project.name });
const publicTask = task => ({ id: String(task._id), projectId: String(task.project), title: task.title, completed: task.completed });

function validId(value) {
  if (typeof value !== 'string' || !/^[a-f0-9]{24}$/i.test(value)) throw new AppError(400, 'Invalid record ID.');
  return value;
}

function textField(value, maximum, label) {
  if (typeof value !== 'string' || !value.trim() || value.trim().length > maximum) {
    throw new AppError(400, `${label} must contain 1–${maximum} characters.`);
  }
  return value.trim();
}

function allowFields(body, allowed) {
  if (!body || typeof body !== 'object' || Array.isArray(body) || Object.keys(body).some(key => !allowed.includes(key))) {
    throw new AppError(400, 'Send only the permitted fields.');
  }
}

export function installProjectRoutes(app, { Project, ProjectTask, requireUser }) {
  app.use('/api/projects', requireUser);
  app.use('/api/project-tasks', requireUser);

  async function ownedProject(id, owner) {
    const project = await Project.findOne({ _id: validId(id), owner });
    if (!project) throw new AppError(404, 'Project not found.');
    return project;
  }

  // Feature 1: create and select a private project.
  app.get('/api/projects', async (req, res) => {
    const projects = await Project.find({ owner: req.user._id }).sort({ createdAt: -1 }).limit(100);
    res.json({ projects: projects.map(publicProject) });
  });
  app.post('/api/projects', async (req, res) => {
    allowFields(req.body, ['name']);
    const name = textField(req.body.name, 80, 'Project name');
    try {
      const project = await Project.create({ name, owner: req.user._id });
      res.status(201).json({ project: publicProject(project) });
    } catch (error) {
      if (error.code === 11000) throw new AppError(409, 'You already have a project with that name.');
      throw error;
    }
  });

  // Feature 2: create, read, update and delete tasks in an owned project.
  app.get('/api/project-tasks', async (req, res) => {
    if (Object.keys(req.query).some(key => key !== 'projectId')) throw new AppError(400, 'Send only projectId.');
    const project = await ownedProject(req.query.projectId, req.user._id);
    const tasks = await ProjectTask.find({ project: project._id, owner: req.user._id }).sort({ createdAt: -1 }).limit(100);
    res.json({ tasks: tasks.map(publicTask) });
  });
  app.post('/api/project-tasks', async (req, res) => {
    allowFields(req.body, ['projectId', 'title']);
    const title = textField(req.body.title, 200, 'Task title');
    // A valid ObjectId is not enough: the parent project must belong to this user.
    const project = await ownedProject(req.body.projectId, req.user._id);
    const task = await ProjectTask.create({ title, project: project._id, owner: req.user._id });
    res.status(201).json({ task: publicTask(task) });
  });
  app.get('/api/project-tasks/:taskId', async (req, res) => {
    const task = await ProjectTask.findOne({ _id: validId(req.params.taskId), owner: req.user._id });
    if (!task) throw new AppError(404, 'Task not found.');
    res.json({ task: publicTask(task) });
  });
  app.patch('/api/project-tasks/:taskId', async (req, res) => {
    const id = validId(req.params.taskId);
    allowFields(req.body, ['title', 'completed']);
    const update = {};
    if (Object.hasOwn(req.body, 'title')) update.title = textField(req.body.title, 200, 'Task title');
    if (Object.hasOwn(req.body, 'completed')) {
      if (typeof req.body.completed !== 'boolean') throw new AppError(400, 'Completed must be true or false.');
      update.completed = req.body.completed;
    }
    if (!Object.keys(update).length) throw new AppError(400, 'Supply a task change.');
    const task = await ProjectTask.findOneAndUpdate({ _id: id, owner: req.user._id }, { $set: update }, { returnDocument: 'after', runValidators: true });
    if (!task) throw new AppError(404, 'Task not found.');
    res.json({ task: publicTask(task) });
  });
  app.delete('/api/project-tasks/:taskId', async (req, res) => {
    const task = await ProjectTask.findOneAndDelete({ _id: validId(req.params.taskId), owner: req.user._id });
    if (!task) throw new AppError(404, 'Task not found.');
    res.status(204).end();
  });
}
