// workflow-app.jsx — Live interactive workflow app.
// Single React component tree. State-driven screen routing:
//   home → loading → outputs → compose → preview
// Uses window.claude.complete to generate the four outputs. PDF export
// goes through window.print() against the @media print rules in app-styles.css.

const { useState, useEffect, useRef, useMemo } = React;

const LENSES = [
  { key: 'general', label: 'General', icon: <I.layers /> },
  { key: 'verse', label: 'Verse by Verse', icon: <I.book /> },
  { key: 'thematic', label: 'Thematic', icon: <I.spark /> },
  { key: 'historical', label: 'Historical', icon: <I.clock /> },
];

const TEMPLATES = [
  { key: 'long', name: 'Long Article', meta: '1200–1800 w' },
  { key: 'short', name: 'Short Article', meta: '300–500 w' },
  { key: 'devotional', name: 'Devotional', meta: '200–350 w' },
  { key: 'guide', name: 'Study Guide', meta: '4–6 prompts' },
  { key: 'outline', name: 'Outline', meta: 'headings only' },
];

const SAMPLE_PROMPTS = [
  { label: 'Historical Context', text: 'What is the historical context of 1 Peter chapter 3?', icon: <I.scroll /> },
  { label: 'Theological Evolution', text: 'How does suffering shape the believer\u2019s witness in 1 Peter?', icon: <I.spark /> },
  { label: 'Design & Symbolism', text: 'Outline an article on baptism as the antitype of Noah\u2019s flood.', icon: <I.pen /> },
];

// ——— prompt builders ———
// IMPORTANT: window.claude.complete is capped at 1024 output tokens. We split
// the four outputs into four separate parallel calls so each comfortably fits.
const LENS_DESC = {
  general: 'a balanced scholarly-pastoral lens',
  verse: 'a verse-by-verse exposition lens',
  thematic: 'a thematic / theological lens',
  historical: 'a historical-cultural background lens',
};

function _preamble(topic, lens) {
  return [
    'You are the AI engine of My Bible Life, a biblical study workflow. Tone: scholarly, warm, no emoji.',
    `LENS: ${LENS_DESC[lens] || lens}`,
    `TOPIC: ${topic}`,
    '',
    'Respond with a SINGLE valid JSON object — no markdown fences, no commentary.',
  ].join('\n');
}

function buildTitlePrompt(topic, lens) {
  return _preamble(topic, lens) + '\n\nSchema: { "title": "<serif-friendly working title, max 7 words>", "subtitle": "<one short italic line, e.g. A study of 1 Peter 3:13–22>" }';
}
function buildOutlinePrompt(topic, lens) {
  return _preamble(topic, lens) + '\n\nReturn an article outline with 4–5 sections, 2–3 sub-points each.\nSchema: { "outline": [ { "heading": "<roman section title>", "points": ["<sub-point>", "..."] } ] }';
}
function buildDraftPrompt(topic, lens) {
  return _preamble(topic, lens) + '\n\nReturn a draft essay of 3 polished paragraphs (~220–280 words total). Use \\n\\n between paragraphs. No headings.\nSchema: { "draft": "<paragraphs separated by \\n\\n>" }';
}
function buildRefsPrompt(topic, lens) {
  return _preamble(topic, lens) + '\n\nReturn 5 cross-references — Book Ch:Verses, plus one short note.\nSchema: { "crossReferences": [ { "ref": "<Book Ch:Vv>", "note": "<short phrase>" } ] }';
}
function buildFollowupPrompt(topic, lens) {
  return _preamble(topic, lens) + '\n\nReturn 5 probing follow-up study questions.\nSchema: { "followUp": ["<question>", "..."] }';
}

function buildComposePrompt(outputs, template, topic) {
  // Word counts kept under ~600 so the response fits the 1024-token cap.
  const spec = {
    long: 'a long-form study article of ~550–650 words, with 3 H2 section headings',
    short: 'a short article of ~280–360 words, single thesis, no section headings',
    devotional: 'a daily devotional of ~220–300 words: a short reflection (2 paragraphs) and a closing prayer of 2–3 sentences',
    guide: 'a study guide: a 2-sentence intro, then 5 discussion questions, each followed by a one-sentence facilitator note',
    outline: 'a clean topic outline only — 4 H2 headings, each with 2–3 sub-bullets. No prose.',
  }[template];

  return [
    `You are composing ${spec} for the My Bible Life publishing workflow.`,
    `TOPIC: ${topic}`,
    '',
    'Use the following materials freely. You may quote, paraphrase, expand, or omit anything as the form requires.',
    '',
    'OUTLINE:',
    JSON.stringify(outputs.outline, null, 2),
    '',
    'DRAFT MATERIAL:',
    outputs.draft,
    '',
    'CROSS-REFERENCES:',
    outputs.crossReferences.map(c => `- ${c.ref} \u2014 ${c.note}`).join('\n'),
    '',
    'FOLLOW-UP QUESTIONS:',
    outputs.followUp.map(q => `- ${q}`).join('\n'),
    '',
    'Respond with a SINGLE valid JSON object — no fences, no extra text:',
    '{',
    '  "title": "<final title>",',
    '  "subtitle": "<short italic line under the title>",',
    '  "body": "<full body, markdown allowed: ## H2 headings, ### H3 labels, blockquotes (>), ordered lists (1.), unordered lists (-), and paragraphs separated by \\n\\n>"',
    '}',
  ].join('\n');
}

// Robust JSON extractor — strips fences, finds the first {...} block.
function extractJSON(text) {
  if (!text) return null;
  let s = text.trim();
  s = s.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '').trim();
  const start = s.indexOf('{');
  const end = s.lastIndexOf('}');
  if (start === -1 || end === -1) return null;
  try { return JSON.parse(s.slice(start, end + 1)); } catch { return null; }
}

// ——— small renderers ———
function renderMarkdown(md) {
  // Lightweight markdown → JSX. Handles ## / ### / > / 1. / - / paragraphs.
  if (!md) return null;
  const lines = md.split('\n');
  const out = [];
  let buf = [];
  let listType = null;
  const flushPara = () => {
    if (buf.length) {
      out.push(<p key={out.length}>{buf.join(' ')}</p>);
      buf = [];
    }
  };
  const flushList = () => {
    if (listType === 'ol') out.push(<ol key={out.length}>{listItems.map((t, i) => <li key={i}>{t}</li>)}</ol>);
    if (listType === 'ul') out.push(<ul key={out.length}>{listItems.map((t, i) => <li key={i}>{t}</li>)}</ul>);
    listType = null;
    listItems = [];
  };
  let listItems = [];

  for (const raw of lines) {
    const line = raw.replace(/\s+$/, '');
    if (!line.trim()) { flushPara(); flushList(); continue; }
    if (line.startsWith('## ')) { flushPara(); flushList(); out.push(<h2 key={out.length}>{line.slice(3)}</h2>); continue; }
    if (line.startsWith('### ')) { flushPara(); flushList(); out.push(<h3 key={out.length}>{line.slice(4)}</h3>); continue; }
    if (line.startsWith('> ')) { flushPara(); flushList(); out.push(<blockquote key={out.length}>{line.slice(2)}</blockquote>); continue; }
    const ol = line.match(/^\d+\.\s+(.*)/);
    if (ol) { flushPara(); if (listType && listType !== 'ol') flushList(); listType = 'ol'; listItems.push(ol[1]); continue; }
    if (line.startsWith('- ')) { flushPara(); if (listType && listType !== 'ul') flushList(); listType = 'ul'; listItems.push(line.slice(2)); continue; }
    if (listType) flushList();
    buf.push(line.trim());
  }
  flushPara(); flushList();
  return out;
}

// ——— Top app chrome ———
function AppBar({ topic, lens, onHome }) {
  return (
    <div className="app-bar no-print">
      <div className="left" onClick={onHome} style={{ cursor: 'pointer' }}>
        <Shield size={28} />
        <div>
          <div style={{ fontFamily: 'var(--serif)', fontSize: 20, color: 'var(--olive-deep)', lineHeight: 1 }}>My Bible Life</div>
          <div className="mb-label-muted" style={{ fontSize: 8, marginTop: 4, color: 'var(--olive-soft)' }}>Article Workflow</div>
        </div>
      </div>
      {topic && (
        <div className="crumbs">
          <span>{lens}</span>
          <span className="sep">/</span>
          <span className="active" style={{ fontStyle: 'italic', textTransform: 'none', fontFamily: 'var(--serif)', fontSize: 14, letterSpacing: 0 }}>{topic}</span>
        </div>
      )}
      <div className="right">
        <span className="btn btn-ghost" onClick={onHome}>New prompt</span>
      </div>
    </div>
  );
}

function StepsStrip({ screen, onJump, canJump }) {
  const order = ['home', 'outputs', 'compose', 'preview'];
  const labels = ['Prompt', 'AI Outputs', 'Compose', 'Publish'];
  const idx = order.indexOf(screen === 'loading' ? 'home' : screen);
  return (
    <div className="steps-strip no-print">
      {order.map((s, i) => (
        <React.Fragment key={s}>
          {i > 0 && <span className="joint" />}
          <div
            className={'step-dot ' + (i === idx ? 'active' : i < idx ? 'done' : '')}
            onClick={() => canJump(s) && onJump(s)}
            style={{ cursor: canJump(s) ? 'pointer' : 'default' }}
          >
            <span className="circle">{i + 1}</span>
            <span>{labels[i]}</span>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}

Object.assign(window, {
  LENSES, TEMPLATES, SAMPLE_PROMPTS,
  buildTitlePrompt, buildOutlinePrompt, buildDraftPrompt, buildRefsPrompt, buildFollowupPrompt,
  buildComposePrompt, extractJSON, renderMarkdown,
  AppBar, StepsStrip,
});
