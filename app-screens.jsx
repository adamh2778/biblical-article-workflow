// app-screens.jsx — The four content screens of the live workflow app.

function HomeScreen({ onSubmit, initialTopic, initialLens }) {
  const [topic, setTopic] = useState(initialTopic || '');
  const [lens, setLens] = useState(initialLens || 'general');

  const submit = () => {
    const t = topic.trim();
    if (!t) return;
    onSubmit(t, lens);
  };

  return (
    <div className="page" style={{ alignItems: 'center' }}>
      <div style={{ marginTop: 12 }}><Logotype /></div>

      <div style={{ display: 'flex', gap: 14, marginTop: 22 }}>
        <span className="mb-pill"><I.clock /> View Chronology</span>
        <span className="mb-pill"><I.book /> Scholar's Library</span>
      </div>

      <div style={{ textAlign: 'center', maxWidth: 720, margin: '38px auto 0' }}>
        <div className="mb-h-serif" style={{ fontSize: 54, lineHeight: 1.05 }}>Begin a New</div>
        <div className="mb-h-italic" style={{ fontSize: 54, lineHeight: 1.05 }}>Article Workflow</div>
        <p style={{ marginTop: 22, fontSize: 14, color: 'var(--muted)', lineHeight: 1.6 }}>
          Give the chat a passage, a topic, or a question. It will return an outline, a draft,
          cross-references, and follow-up questions — ready to compose and publish.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 780, width: '100%', margin: '32px auto 0' }}>
        {SAMPLE_PROMPTS.map((s, i) => (
          <div key={i} className="suggest-card" onClick={() => setTopic(s.text)}>
            <div className="icon">{s.icon}</div>
            <div style={{ flex: 1 }}>
              <div className="mb-label-muted">{s.label}</div>
              <div className="text">{s.text}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 28 }}>
        <div className="mb-seg">
          {LENSES.map(l => (
            <div key={l.key} className={'seg' + (lens === l.key ? ' active' : '')} onClick={() => setLens(l.key)}>
              {l.icon} {l.label}
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 880, width: '100%', margin: '18px auto 0' }}>
        <div className="mb-input">
          <I.pen style={{ width: 16, height: 16, color: 'var(--muted-soft)' }} />
          <input
            placeholder="Type a passage, topic, or question — e.g. 1 Peter 3:13–22"
            value={topic}
            onChange={e => setTopic(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') submit(); }}
          />
          <button className={'send-btn' + (topic.trim() ? ' active' : '')} onClick={submit} aria-label="Send">
            <I.send style={{ width: 14, height: 14 }} />
          </button>
        </div>
      </div>

      <div style={{ flex: 1 }} />
      <div className="mb-footer" style={{ marginTop: 32 }}>
        Powered by Claude · Verified by Scripture &amp; History
      </div>
    </div>
  );
}

function LoadingScreen({ topic, lens }) {
  const messages = [
    'consulting the scholar\u2019s library',
    'gathering cross-references',
    'drafting the outline',
    'shaping the prose',
    'composing follow-up questions',
  ];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx(i => (i + 1) % messages.length), 1700);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="page" style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Shield size={56} />
      <div style={{ fontFamily: 'var(--serif)', fontSize: 32, color: 'var(--olive-deep)', marginTop: 18 }}>{topic}</div>
      <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', color: 'var(--olive-soft)', fontSize: 16, marginTop: 4 }}>
        {messages[idx]}…
      </div>
      <div className="dotpulse" style={{ marginTop: 28 }}>
        <span></span><span></span><span></span>
      </div>
    </div>
  );
}

function OutputsScreen({ topic, lens, outputs, setOutputs, onCompose, toast }) {
  const update = (key, val) => setOutputs({ ...outputs, [key]: val });

  const copyText = (text, label) => {
    navigator.clipboard.writeText(text);
    toast(`${label} copied`);
  };

  const allMarkdown = useMemo(() => {
    let md = `# ${outputs.title || topic}\n\n_${outputs.subtitle || ''}_\n\n`;
    md += '## Outline\n\n';
    outputs.outline.forEach(s => {
      md += `### ${s.heading}\n`;
      s.points.forEach(p => md += `- ${p}\n`);
      md += '\n';
    });
    md += '## Draft\n\n' + outputs.draft + '\n\n';
    md += '## Cross-references\n\n';
    outputs.crossReferences.forEach(c => md += `- **${c.ref}** — ${c.note}\n`);
    md += '\n## Follow-up Questions\n\n';
    outputs.followUp.forEach((q, i) => md += `${i + 1}. ${q}\n`);
    return md;
  }, [outputs, topic]);

  return (
    <div className="page">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
        <div>
          <div className="mb-label-muted" style={{ fontSize: 9 }}>Step 02 · AI Outputs</div>
          <div style={{ fontFamily: 'var(--serif)', fontSize: 30, color: 'var(--olive-deep)', lineHeight: 1.1, marginTop: 4 }}>
            {outputs.title}
          </div>
          <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', color: 'var(--olive-soft)', fontSize: 15, marginTop: 2 }}>
            {outputs.subtitle}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <span className="btn" onClick={() => copyText(allMarkdown, 'All outputs')}><I.copy /> Copy all</span>
          <span className="btn btn-primary" onClick={onCompose}>Compose article <I.arrowRight /></span>
        </div>
      </div>

      <div className="outputs-grid">
        {/* OUTLINE */}
        <div className="panel">
          <div className="panel-head">
            <span className="head-icon"><I.list /></span>
            <span className="head-title">Article Outline</span>
            <span style={{ flex: 1 }} />
            <span style={{ color: 'var(--muted-soft)', cursor: 'pointer' }}
              onClick={() => copyText(outputs.outline.map(s => `${s.heading}\n` + s.points.map(p => `  - ${p}`).join('\n')).join('\n\n'), 'Outline')}>
              <I.copy style={{ width: 14, height: 14 }} />
            </span>
          </div>
          <div className="panel-body scroll" style={{ maxHeight: 360 }}>
            {outputs.outline.map((s, i) => (
              <div key={i} style={{ marginBottom: 14 }}>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 16, color: 'var(--olive-deep)' }}
                  contentEditable suppressContentEditableWarning className="editable"
                  onBlur={e => {
                    const next = [...outputs.outline];
                    next[i] = { ...next[i], heading: e.target.textContent };
                    update('outline', next);
                  }}>
                  {s.heading}
                </div>
                <ul style={{ margin: '4px 0 0', paddingLeft: 18, fontSize: 12.5, color: 'var(--ink-soft)', lineHeight: 1.65 }}>
                  {s.points.map((p, j) => <li key={j}>{p}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* DRAFT */}
        <div className="panel">
          <div className="panel-head">
            <span className="head-icon"><I.doc /></span>
            <span className="head-title">Draft Article</span>
            <span style={{ flex: 1 }} />
            <span className="mb-label-muted" style={{ fontSize: 9, color: 'var(--muted-soft)' }}>
              {(outputs.draft || '').trim().split(/\s+/).filter(Boolean).length} words
            </span>
            <span style={{ color: 'var(--muted-soft)', cursor: 'pointer', marginLeft: 10 }} onClick={() => copyText(outputs.draft, 'Draft')}>
              <I.copy style={{ width: 14, height: 14 }} />
            </span>
          </div>
          <div className="panel-body scroll" style={{ maxHeight: 360 }}>
            <textarea
              value={outputs.draft}
              onChange={e => update('draft', e.target.value)}
              style={{
                width: '100%', minHeight: 320, border: 'none', outline: 'none',
                background: 'transparent', resize: 'vertical',
                fontFamily: 'var(--serif)', fontSize: 14, color: 'var(--ink-soft)', lineHeight: 1.65,
              }}
            />
          </div>
        </div>

        {/* CROSS-REFERENCES */}
        <div className="panel">
          <div className="panel-head">
            <span className="head-icon"><I.link /></span>
            <span className="head-title">Cross-references</span>
            <span style={{ flex: 1 }} />
            <span style={{ color: 'var(--muted-soft)', cursor: 'pointer' }}
              onClick={() => copyText(outputs.crossReferences.map(c => `${c.ref} — ${c.note}`).join('\n'), 'Cross-references')}>
              <I.copy style={{ width: 14, height: 14 }} />
            </span>
          </div>
          <div className="panel-body scroll" style={{ maxHeight: 360, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {outputs.crossReferences.map((c, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'baseline', gap: 12, paddingBottom: 6, borderBottom: '1px solid var(--line-soft)' }}>
                <span style={{ fontFamily: 'var(--serif)', fontSize: 14, color: 'var(--olive-deep)', fontWeight: 500, minWidth: 130 }}>{c.ref}</span>
                <span style={{ fontSize: 12, color: 'var(--ink-soft)', fontStyle: 'italic' }}>{c.note}</span>
              </div>
            ))}
          </div>
        </div>

        {/* FOLLOW-UP */}
        <div className="panel">
          <div className="panel-head">
            <span className="head-icon"><I.question /></span>
            <span className="head-title">Follow-up Questions</span>
            <span style={{ flex: 1 }} />
            <span style={{ color: 'var(--muted-soft)', cursor: 'pointer' }}
              onClick={() => copyText(outputs.followUp.map((q, i) => `${i + 1}. ${q}`).join('\n'), 'Follow-up questions')}>
              <I.copy style={{ width: 14, height: 14 }} />
            </span>
          </div>
          <div className="panel-body scroll" style={{ maxHeight: 360, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {outputs.followUp.map((q, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <span style={{ width: 18, color: 'var(--olive-soft)', fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 14, flex: '0 0 auto' }}>{i + 1}.</span>
                <span style={{ fontSize: 12.5, color: 'var(--ink-soft)', lineHeight: 1.55 }}>{q}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ComposeScreen({ topic, outputs, template, setTemplate, composed, setComposed, busy, onCompose, onPreview, toast }) {
  return (
    <div className="page" style={{ minHeight: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
        <div>
          <div className="mb-label-muted" style={{ fontSize: 9 }}>Step 03 · Compose</div>
          <div className="mb-h-serif" style={{ fontSize: 30, marginTop: 4 }}>
            Shape it into <span className="mb-h-italic" style={{ fontSize: 30 }}>the right form</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <span className="btn" onClick={onCompose}><I.spark /> Re-generate</span>
          <span className="btn btn-primary" onClick={onPreview}>Preview &amp; Export <I.arrowRight /></span>
        </div>
      </div>

      <div className="compose-split">
        <div className="tmpl-list">
          <div className="mb-label">Templates</div>
          {TEMPLATES.map(t => (
            <div key={t.key} className={'tmpl' + (template === t.key ? ' active' : '')} onClick={() => setTemplate(t.key)}>
              <div className="name">{t.name}</div>
              <div className="meta">{t.meta}</div>
            </div>
          ))}
        </div>

        <div className="panel" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="panel-head">
            <span className="head-icon"><I.pen /></span>
            <span className="head-title">Composer · {TEMPLATES.find(t => t.key === template).name}</span>
            <span style={{ flex: 1 }} />
            <span className="mb-label-muted" style={{ fontSize: 9 }}>
              {composed ? `${composed.body.trim().split(/\s+/).filter(Boolean).length} words` : 'awaiting generation'}
            </span>
          </div>
          <div className="panel-body scroll" style={{ flex: 1, minHeight: 420, padding: '24px 30px' }}>
            {busy && (
              <div style={{ textAlign: 'center', padding: 40 }}>
                <div className="dotpulse"><span></span><span></span><span></span></div>
                <div className="mb-label-muted" style={{ marginTop: 14 }}>Composing…</div>
              </div>
            )}
            {!busy && composed && (
              <>
                <input
                  className="editable"
                  style={{ fontFamily: 'var(--serif)', fontSize: 28, color: 'var(--olive-deep)', border: 'none', outline: 'none', background: 'transparent', width: '100%', lineHeight: 1.15 }}
                  value={composed.title}
                  onChange={e => setComposed({ ...composed, title: e.target.value })}
                />
                <input
                  className="editable"
                  style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', color: 'var(--olive-soft)', fontSize: 15, border: 'none', outline: 'none', background: 'transparent', width: '100%', marginTop: 4 }}
                  value={composed.subtitle}
                  onChange={e => setComposed({ ...composed, subtitle: e.target.value })}
                />
                <div style={{ height: 1, width: 60, background: 'var(--olive-soft)', margin: '20px 0' }} />
                <textarea
                  value={composed.body}
                  onChange={e => setComposed({ ...composed, body: e.target.value })}
                  style={{
                    width: '100%', minHeight: 420, border: 'none', outline: 'none',
                    background: 'transparent', resize: 'vertical',
                    fontFamily: 'var(--serif)', fontSize: 15, color: 'var(--ink)', lineHeight: 1.7,
                  }}
                />
              </>
            )}
            {!busy && !composed && (
              <div style={{ textAlign: 'center', padding: 60 }}>
                <div className="mb-label-muted">Pick a template and click Generate</div>
                <span className="btn btn-primary" style={{ marginTop: 18 }} onClick={onCompose}>
                  <I.spark /> Generate {TEMPLATES.find(t => t.key === template).name}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function PreviewScreen({ composed, topic, template, onBack, toast }) {
  const articleRef = useRef(null);

  const exportPDF = () => { window.print(); };

  const exportHTML = () => {
    const html = articleRef.current ? articleRef.current.outerHTML : '';
    const full = `<!doctype html><html><head><meta charset="utf-8"><title>${composed.title}</title>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Manrope:wght@400;600&display=swap" rel="stylesheet">
<style>
body{font-family:"Manrope",sans-serif;background:#efece1;margin:0;padding:60px 20px;color:#2b2e22}
.article-paper{max-width:760px;margin:0 auto;background:#fff;padding:60px 70px;border-radius:14px;box-shadow:0 4px 16px rgba(60,55,30,.08)}
.article-paper .eyebrow{text-align:center;font-family:"Cormorant Garamond",serif;font-style:italic;color:#8a9466;font-size:16px}
.article-paper h1{text-align:center;font-family:"Cormorant Garamond",serif;font-weight:500;color:#3f4825;font-size:40px;line-height:1.1;margin:8px 0 0}
.article-paper .rule{width:60px;height:1px;background:#8a9466;margin:24px auto}
.article-paper h2{font-family:"Cormorant Garamond",serif;color:#3f4825;font-weight:500;font-size:22px;margin:24px 0 10px}
.article-paper h3{font-family:"Manrope",sans-serif;color:#5b6638;font-size:10px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;margin:22px 0 6px}
.article-paper p,.article-paper li{font-family:"Cormorant Garamond",serif;font-size:17px;line-height:1.7;color:#2b2e22}
.article-paper blockquote{margin:18px 0;padding:4px 0 4px 18px;border-left:2px solid #8a9466;font-family:"Cormorant Garamond",serif;font-style:italic;color:#3f4825;font-size:18px}
.colophon{margin-top:36px;text-align:center;font-family:"Manrope";font-size:10px;letter-spacing:.22em;text-transform:uppercase;color:#b3b0a0;font-weight:600}
</style></head><body>${html}</body></html>`;
    download(full, slug(composed.title) + '.html', 'text/html');
    toast('HTML downloaded');
  };

  const exportMarkdown = () => {
    const md = `# ${composed.title}\n\n_${composed.subtitle}_\n\n${composed.body}\n`;
    download(md, slug(composed.title) + '.md', 'text/markdown');
    toast('Markdown downloaded');
  };

  return (
    <div className="page">
      <div className="no-print" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
        <div>
          <div className="mb-label-muted" style={{ fontSize: 9 }}>Step 04 · Preview &amp; Publish</div>
          <div className="mb-h-serif" style={{ fontSize: 30, marginTop: 4 }}>
            Preview &amp; <span className="mb-h-italic" style={{ fontSize: 30 }}>export</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <span className="btn" onClick={onBack}>← Back to compose</span>
          <span className="btn" onClick={exportMarkdown}><I.download /> Markdown</span>
          <span className="btn" onClick={exportHTML}><I.download /> HTML</span>
          <span className="btn btn-primary" onClick={exportPDF}><I.download /> PDF</span>
        </div>
      </div>

      <article className="article-paper" ref={articleRef}>
        <div className="eyebrow">{composed.subtitle}</div>
        <h1>{composed.title}</h1>
        <div className="rule" />
        {renderMarkdown(composed.body)}
        <div className="colophon">mybiblelife.org · The Word Compass</div>
      </article>
    </div>
  );
}

function slug(s) {
  return (s || 'article').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
}

function download(text, name, mime) {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

Object.assign(window, { HomeScreen, LoadingScreen, OutputsScreen, ComposeScreen, PreviewScreen });
