// Calls Google Gemini directly from the browser — no server required.
//
// API key priority:
//   1. window.API_KEY  — injected automatically by Google AI Studio
//   2. localStorage    — saved after the user enters it once
//   3. prompt()        — asks the user on first visit
//
// To restrict your key to your domain only, go to:
//   console.cloud.google.com → APIs & Services → Credentials → Edit key → Website restrictions

(function () {
  const GEMINI_URL =
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

  function getKey() {
    if (window.API_KEY) return window.API_KEY;
    const stored = localStorage.getItem('gemini_api_key');
    if (stored) return stored;
    const entered = window.prompt(
      'Enter your Gemini API key to use this app.\n\nGet a free key at: aistudio.google.com/apikey'
    );
    if (entered && entered.trim()) {
      localStorage.setItem('gemini_api_key', entered.trim());
      return entered.trim();
    }
    return null;
  }

  window.claude = {
    complete: async function (prompt) {
      const key = getKey();
      if (!key) throw new Error('No Gemini API key provided.');

      const resp = await fetch(`${GEMINI_URL}?key=${key}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { maxOutputTokens: 1024 },
        }),
      });

      if (!resp.ok) {
        const err = await resp.json().catch(() => ({}));
        throw new Error(err.error?.message || 'Gemini API error ' + resp.status);
      }

      const data = await resp.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    },
  };
})();
