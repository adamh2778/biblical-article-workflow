// Workflow diagram — the hero artboard.
// Five tiles in a row, connected by arrows, showing every step of the
// "topic → outputs → repository → compose → publish" flow.

const STEPS = [
  {
    num: 1,
    icon: <I.scroll />,
    title: 'Prompt',
    sub: 'pose the passage',
    body: 'Type a passage or question. The chat thinks like a scholar — historical, theological, devotional.',
    details: [
      'Free-text prompt',
      'Lens: General · Verse-by-verse · Thematic · Historical',
      'e.g. "1 Peter 3:13–22"',
    ],
  },
  {
    num: 2,
    icon: <I.spark />,
    title: 'AI Outputs',
    sub: 'four pillars',
    body: 'Each prompt returns four structured panels you can copy or send onward.',
    details: [
      'Article outline',
      'Draft article / blog post',
      'Cross-references',
      'Follow-up questions',
    ],
  },
  {
    num: 3,
    icon: <I.inbox />,
    title: 'Repository',
    sub: 'hand off & collect',
    body: 'Send the four panels to your external notebook — one click per destination.',
    details: [
      'NotebookLM',
      'Claude Project',
      'MyMind',
      'Markdown export',
    ],
  },
  {
    num: 4,
    icon: <I.pen />,
    title: 'Compose',
    sub: 'shape the piece',
    body: 'Pick a template. Pull notes from the repository into the structure of your chosen format.',
    details: [
      'Long article · Short article',
      'Devotional · Study guide',
      'Outline only',
    ],
  },
  {
    num: 5,
    icon: <I.globe />,
    title: 'Publish',
    sub: 'send to the web',
    body: 'Preview against the live site, then route to the right destination.',
    details: [
      'mybiblelife.org — long-form study',
      'mybiblelife.blog — devotionals & posts',
      'Export HTML / Markdown',
    ],
  },
];

function Arrow() {
  return (
    <div className="mb-arrow" style={{ width: 40, justifyContent: 'center' }}>
      <svg viewBox="0 0 40 24" width="40" height="24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M2 12h32" strokeDasharray="2 3" />
        <path d="M30 6l6 6-6 6" />
      </svg>
    </div>
  );
}

function WorkflowDiagram() {
  return (
    <div style={{
      width: '100%', height: '100%', background: 'var(--bg)',
      padding: '56px 56px 48px', display: 'flex', flexDirection: 'column',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* faint horizon line, echoing the screenshot's background */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0, height: 220,
        background: 'linear-gradient(to bottom, transparent, rgba(91,102,56,0.04))',
        pointerEvents: 'none',
      }} />

      {/* header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Shield size={48} />
          <div>
            <div style={{ fontFamily: 'var(--serif)', fontSize: 24, color: 'var(--olive-deep)', lineHeight: 1 }}>My Bible Life</div>
            <div className="mb-label-muted" style={{ marginTop: 6, fontSize: 9, color: 'var(--olive-soft)' }}>
              The Word Compass · Article Workflow
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="mb-label-muted" style={{ fontSize: 9 }}>Workflow Overview</div>
          <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 18, color: 'var(--olive-soft)', marginTop: 2 }}>
            five steps, one repository
          </div>
        </div>
      </div>

      {/* hero text */}
      <div style={{ textAlign: 'center', maxWidth: 880, margin: '0 auto 44px' }}>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 56, color: 'var(--olive-deep)', lineHeight: 1.05, letterSpacing: '-0.01em' }}>
          From a Passage
        </div>
        <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 56, color: 'var(--olive-deep)', lineHeight: 1.05, marginTop: 4 }}>
          to a Published Article
        </div>
        <div style={{ fontSize: 14, color: 'var(--ink-soft)', marginTop: 18, maxWidth: 620, marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.55 }}>
          A repeatable workflow for turning one biblical topic into outlines, drafts, devotionals,
          study guides, and outlines — ready for <span style={{ color: 'var(--olive)' }}>mybiblelife.org</span> and
          <span style={{ color: 'var(--olive)' }}> mybiblelife.blog</span>.
        </div>
      </div>

      {/* the five tiles */}
      <div style={{ display: 'flex', alignItems: 'stretch', gap: 0, marginTop: 8 }}>
        {STEPS.map((s, i) => (
          <React.Fragment key={s.num}>
            <div className="step-tile">
              <div className="step-num">{s.num}</div>
              <div className="step-icon">{s.icon}</div>
              <div>
                <h3>{s.title}</h3>
                <div className="step-sub">{s.sub}</div>
              </div>
              <p>{s.body}</p>
              <div className="step-detail">
                {s.details.map((d, idx) => (
                  <div className="row" key={idx}>
                    <span className="dot" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </div>
            {i < STEPS.length - 1 && <Arrow />}
          </React.Fragment>
        ))}
      </div>

      {/* footnote */}
      <div style={{ marginTop: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18 }}>
        <span className="mb-divider" style={{ width: 60 }} />
        <span className="mb-footer">Powered by Gemini · Verified by Scripture &amp; History</span>
        <span className="mb-divider" style={{ width: 60 }} />
      </div>
    </div>
  );
}

window.WorkflowDiagram = WorkflowDiagram;
