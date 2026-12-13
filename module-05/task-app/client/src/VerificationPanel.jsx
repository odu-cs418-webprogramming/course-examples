import React, { useState } from 'react';
import { api, initializeSession } from './api.js';

const invalidLink = 'This verification link is invalid, expired, or already used. Try signing in or request a new link.';

function removeVerificationLink() {
  if (window.location.hash.startsWith('#verify-email=')) {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
}

export function VerificationPanel({ token, onReturn }) {
  const [result, setResult] = useState(/^[a-f0-9]{64}$/.test(token) ? 'ready' : 'invalid');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function verify(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await initializeSession();
      await api('/auth/verify-email', { method: 'POST', body: { token } });
      removeVerificationLink();
      setResult('success');
    } catch (failure) {
      if (failure.code === 'VERIFICATION_LINK_INVALID') {
        removeVerificationLink();
        setResult('invalid');
      } else {
        setError('Verification could not finish. Wait a moment, then try again.');
      }
    } finally {
      setBusy(false);
    }
  }

  function returnToApp() {
    removeVerificationLink();
    onReturn();
  }

  return <main>
    <h1>Verify your email</h1>
    {result === 'ready' && <form onSubmit={verify}>
      <p>Confirm your email address for your CS418 practice account.</p>
      <button disabled={busy}>{busy ? 'Verifying…' : 'Verify email'}</button>
    </form>}
    {result === 'success' && <p role="status">Email verified. Return to the Task App to sign in.</p>}
    {result === 'invalid' && <p role="status">{invalidLink}</p>}
    {error && <p role="alert">{error}</p>}
    <button type="button" disabled={busy} onClick={returnToApp}>Return to Task App</button>
  </main>;
}
