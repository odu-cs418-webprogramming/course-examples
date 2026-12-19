import React, { useEffect, useState, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { AuthPanel } from './AuthPanel.jsx';
import { VerificationPanel } from './VerificationPanel.jsx';
import { ErrorBoundary } from './ErrorBoundary.jsx';
import { api, initializeSession } from './api.js';
import './style.css';

const projectShape = p => typeof p?.id === 'string' && typeof p.name === 'string';
const taskShape = t => typeof t?.id === 'string' && typeof t.projectId === 'string' && typeof t.title === 'string' && typeof t.completed === 'boolean';
function checked(value, predicate) {
  if (!predicate(value)) throw new Error('Unexpected response. Check the API contract.');
  return value;
}

function ProjectsPanel({ onExpired }) {
  const [projects, setProjects] = useState([]);
  const [projectId, setProjectId] = useState('');
  const [tasks, setTasks] = useState([]);
  const [projectName, setProjectName] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [detail, setDetail] = useState(null);
  const [title, setTitle] = useState('');
  const [completed, setCompleted] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const lock = useRef(false);

  function handleError(error) {
    if (error.status === 401) { onExpired(); return; }
    setMessage(error.message);
  }
  async function run(action) {
    if (lock.current) return;
    lock.current = true; setBusy(true); setMessage('');
    try { await action(); }
    catch (error) { handleError(error); }
    finally { lock.current = false; setBusy(false); }
  }
  useEffect(() => {
    const controller = new AbortController();
    let ignore = false;
    setBusy(true);
    api('/projects', { signal: controller.signal }).then(data => {
      if (!ignore) setProjects(checked(data.projects, p => Array.isArray(p) && p.every(projectShape)));
    }).catch(error => { if (!ignore) handleError(error); }).finally(() => { if (!ignore) setBusy(false); });
    return () => { ignore = true; controller.abort(); };
  }, []);

  function clearDetail() { setDetail(null); setTitle(''); setCompleted(false); setConfirmingDelete(false); }
  async function loadTasks(id) {
    const data = await api(`/project-tasks?projectId=${encodeURIComponent(id)}`);
    setTasks(checked(data.tasks, t => Array.isArray(t) && t.every(taskShape)));
  }
  function selectProject(id) {
    run(async () => {
      setProjectId(id); setTasks([]); setNewTitle(''); clearDetail();
      if (id) await loadTasks(id);
    });
  }
  function addProject(event) {
    event.preventDefault();
    run(async () => {
      const { project } = await api('/projects', { method: 'POST', body: { name: projectName } });
      checked(project, projectShape);
      setProjects(items => [project, ...items]); setProjectName(''); setProjectId(project.id);
      setTasks([]); setNewTitle(''); clearDetail(); setMessage('Project created. Add a task to it.');
    });
  }
  function addTask(event) {
    event.preventDefault();
    run(async () => {
      const { task } = await api('/project-tasks', { method: 'POST', body: { projectId, title: newTitle } });
      checked(task, taskShape);
      setTasks(items => [task, ...items]); setNewTitle(''); setMessage('Task saved.');
    });
  }
  function openDetail(taskId) {
    run(async () => {
      clearDetail();
      // A real individual read, separate from the list response.
      const { task } = await api(`/project-tasks/${taskId}`);
      checked(task, taskShape);
      setDetail(task); setTitle(task.title); setCompleted(task.completed);
    });
  }
  function saveDetail(event) {
    event.preventDefault();
    run(async () => {
      const { task } = await api(`/project-tasks/${detail.id}`, { method: 'PATCH', body: { title, completed } });
      checked(task, taskShape);
      setDetail(task); setTitle(task.title); setCompleted(task.completed);
      setTasks(items => items.map(item => item.id === task.id ? task : item)); setMessage('Changes saved.');
    });
  }
  function deleteTask() {
    run(async () => {
      await api(`/project-tasks/${detail.id}`, { method: 'DELETE' });
      setTasks(items => items.filter(item => item.id !== detail.id)); clearDetail(); setMessage('Task deleted.');
    });
  }

  return <section aria-labelledby="projects-heading">
    <h2 id="projects-heading">Your projects</h2>
    <p role="status">{message || (busy ? 'Working…' : '')}</p>
    <form onSubmit={addProject}>
      <label htmlFor="project-name">New project name</label>
      <input id="project-name" value={projectName} onChange={e => setProjectName(e.target.value)} required maxLength={80} />
      <button disabled={busy}>Create project</button>
    </form>
    <label htmlFor="project-select">Select a project</label>
    <select id="project-select" value={projectId} disabled={busy} onChange={e => selectProject(e.target.value)}>
      <option value="">Choose a project</option>
      {projects.map(project => <option key={project.id} value={project.id}>{project.name}</option>)}
    </select>
    {!projectId ? <p>Select a project to see its tasks.</p> : <>
      <h2>Tasks in {projects.find(project => project.id === projectId)?.name}</h2>
      <button disabled={busy} onClick={() => selectProject(projectId)}>Refresh tasks</button>
      <form onSubmit={addTask}>
        <label htmlFor="task-title">New task title</label>
        <input id="task-title" value={newTitle} onChange={e => setNewTitle(e.target.value)} required maxLength={200} />
        <button disabled={busy}>Add task</button>
      </form>
      {tasks.length ? <ul>{tasks.map(task => <li key={task.id}>
        {task.title} ({task.completed ? 'complete' : 'open'}){' '}
        <button disabled={busy} onClick={() => openDetail(task.id)}>View details: {task.title}</button>
      </li>)}</ul> : <p>No tasks in this project yet.</p>}
    </>}
    {detail && <section aria-labelledby="detail-heading">
      <h2 id="detail-heading">Task details</h2>
      <p>Record ID: <code>{detail.id}</code></p>
      <form onSubmit={saveDetail}>
        <label htmlFor="edit-title">Edit task title</label>
        <input id="edit-title" value={title} onChange={e => setTitle(e.target.value)} maxLength={200} required />
        <label><input type="checkbox" style={{ width: 'auto' }} checked={completed} onChange={e => setCompleted(e.target.checked)} /> Completed</label>
        <button disabled={busy}>Save changes</button>
      </form>
      <button disabled={busy} onClick={() => setConfirmingDelete(true)}>Delete task</button>{' '}
      <button disabled={busy} onClick={clearDetail}>Close details</button>
      {confirmingDelete && <fieldset><legend>Delete this task?</legend>
        <p>This removes the saved task.</p>
        <button disabled={busy} onClick={deleteTask}>Confirm deletion</button>{' '}
        <button disabled={busy} onClick={() => setConfirmingDelete(false)}>Cancel</button>
      </fieldset>}
    </section>}
  </section>;
}

function App() {
  const [user, setUser] = useState(undefined);
  const [error, setError] = useState('');
  const [version, setVersion] = useState(0);
  function restart() { setUser(undefined); setVersion(v => v + 1); }
  useEffect(() => {
    let ignore = false;
    const controller = new AbortController();
    setError('');
    async function restore() {
      try {
        await initializeSession();
        const { user: account } = await api('/auth/me', { signal: controller.signal });
        if (!ignore) setUser(account);
      } catch (failure) {
        if (ignore) return;
        if (failure.status === 401) setUser(null);
        else setError(failure.message);
      }
    }
    restore();
    return () => { ignore = true; controller.abort(); };
  }, [version]);
  async function logout() {
    try { await api('/auth/logout', { method: 'POST' }); restart(); }
    catch (failure) { setError(failure.message); }
  }
  return <main><h1>Milestone 2 practice — Projects and Tasks</h1>
    <p>Use fictional data for this practice exercise.</p>
    {error && <p role="alert">{error} <button onClick={restart}>Retry</button></p>}
    {user === undefined ? <p role="status">Checking session…</p> : user === null
      ? <AuthPanel onSignedIn={account => setUser(account)} />
      : <><p>Signed in as {user.email}</p><button onClick={logout}>Sign out</button>
        <ProjectsPanel key={user.id} onExpired={restart} /></>}
  </main>;
}

const readLink = () => window.location.hash.match(/^#verify-email=(.*)$/)?.[1] ?? null;
function Walkthrough() {
  const [token, setToken] = useState(readLink);
  useEffect(() => {
    const changed = () => setToken(readLink());
    window.addEventListener('hashchange', changed);
    return () => window.removeEventListener('hashchange', changed);
  }, []);
  return token === null ? <App /> : <VerificationPanel key={token} token={token} onReturn={() => setToken(null)} />;
}
createRoot(document.getElementById('root')).render(<ErrorBoundary><Walkthrough /></ErrorBoundary>);
