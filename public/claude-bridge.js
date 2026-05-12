// Bridges window.claude.complete (used by the React components) to the Express /api/complete endpoint.
window.claude = {
  complete: async function (prompt) {
    const resp = await fetch('/api/complete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt }),
    });
    if (!resp.ok) {
      const err = await resp.json().catch(() => ({ error: 'Network error' }));
      throw new Error(err.error || 'API error ' + resp.status);
    }
    const data = await resp.json();
    return data.text;
  },
};
