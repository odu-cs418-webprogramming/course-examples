import React, { useRef, useState } from 'react';
import { TaskForm } from './TaskForm.jsx';
import { AIPlanner } from './AIPlanner.jsx';

// This component belongs to one authenticated account. Unmounting it discards
// unsaved suggestions on logout, session expiry, or a list refresh.
export function TaskComposer({ onCreate, disabled, mode, onSessionFailure }) {
  const [suggestion, setSuggestion] = useState(null);
  const draftNumber = useRef(0);

  async function save(title) {
    await onCreate(title);
    setSuggestion(null);
  }

  return <>
    <TaskForm onCreate={save} disabled={disabled} draft={suggestion} />
    <AIPlanner disabled={disabled} mode={mode} onSessionFailure={onSessionFailure}
      onDraft={title => setSuggestion({ title, number: ++draftNumber.current })} />
  </>;
}
