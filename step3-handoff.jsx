// Step 3 — Hand off to external repository.
// Four destination cards (NotebookLM, Claude Project, MyMind, Markdown export)
// plus a "what's being sent" preview on the right.

function Step3Handoff() {
  const dests = [
    { key: 'notebooklm', logo: 'N', name: 'NotebookLM', desc: 'Add the four outputs as a new source in your "1 Peter" notebook.', selected: true },
    { key: 'claude', logo: 'C', name: 'Claude Project', desc: 'Append to the project knowledge of "Epistles · Study Workflow."' },
    { key: 'mymind', logo: 'm', name: 'MyMind', desc: 'Save each panel as a tagged card — searchable across your whole library.' },
    { key: 'markdown', logo: '⌘', name: 'Markdown Export', desc: 'Download a single .md bundle with frontmatter — drop into any vault.' },
  ];

  return (
    <div style={{ width: '100%', height: '100%', background: 'var(--bg)', padding: '32px 40px', display: 'flex', flexDirection: 'column', gap: 18, overflow: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div className="mb-label-muted" style={{ fontSize: 9 }}>Step 03 · Repository</div>
          <div className="mb-h-serif" style={{ fontSize: 34, marginTop: 6 }}>Send to your <span className="mb-h-italic" style={{ fontSize: 34 }}>repository</span></div>
          <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 6, maxWidth: 520 }}>
            Hand off the four AI outputs to the notebook of your choice. Everything keeps a backlink to the source prompt and lens.
          </div>
        </div>
        <span className="mb-chip mb-chip-out"><I.check style={{ width: 12, height: 12 }} /> 4 outputs ready</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 18, flex: 1, minHeight: 0 }}>
        {/* destinations */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="mb-label" style={{ marginBottom: 2 }}>Destinations</div>
          {dests.map(d => (
            <div key={d.key} className={'dest-card' + (d.selected ? ' selected' : '')}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="logo">{d.logo}</div>
                <div style={{ flex: 1 }}>
                  <div className="name">{d.name}</div>
                  <div className="desc">{d.desc}</div>
                </div>
                {d.selected
                  ? <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--olive-deep)', color: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><I.check style={{ width: 12, height: 12 }} /></div>
                  : <div style={{ width: 22, height: 22, borderRadius: '50%', border: '1.5px solid var(--line)' }} />}
              </div>
            </div>
          ))}
          <div style={{ marginTop: 'auto', display: 'flex', gap: 10 }}>
            <span className="mb-pill" style={{ flex: 1, justifyContent: 'center' }}><I.copy /> Copy as Markdown</span>
            <span className="mb-pill mb-pill-dark" style={{ flex: 1, justifyContent: 'center' }}>Send to NotebookLM <I.arrowRight /></span>
          </div>
        </div>

        {/* preview of bundle */}
        <div className="panel" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="panel-head">
            <span className="head-icon"><I.layers /></span>
            <span className="head-title">Bundle Preview</span>
            <span style={{ flex: 1 }} />
            <span className="mb-label-muted" style={{ fontSize: 9 }}>1-peter-3.md</span>
          </div>
          <div className="panel-body" style={{ flex: 1, overflow: 'hidden', fontFamily: 'ui-monospace, SF Mono, Menlo, monospace', fontSize: 11.5, color: 'var(--ink-soft)', lineHeight: 1.7 }}>
            <div style={{ color: 'var(--muted)' }}>---</div>
            <div><span style={{ color: 'var(--olive)' }}>title:</span> "Who Will Harm You?"</div>
            <div><span style={{ color: 'var(--olive)' }}>passage:</span> 1 Peter 3:13–22</div>
            <div><span style={{ color: 'var(--olive)' }}>lens:</span> general</div>
            <div><span style={{ color: 'var(--olive)' }}>date:</span> 2026-05-12</div>
            <div><span style={{ color: 'var(--olive)' }}>tags:</span> [suffering, witness, baptism, noah]</div>
            <div style={{ color: 'var(--muted)' }}>---</div>
            <div style={{ marginTop: 10, fontFamily: 'var(--sans)' }}>
              <div className="mb-label" style={{ marginBottom: 4 }}>Outline</div>
              <div>Suffering as Witness — six headings, 1 Peter 3:13–22.</div>
              <div className="mb-label" style={{ marginTop: 10, marginBottom: 4 }}>Draft</div>
              <div>~820-word draft article, ready to refine.</div>
              <div className="mb-label" style={{ marginTop: 10, marginBottom: 4 }}>Cross-references</div>
              <div>5 passages linked with one-line notes.</div>
              <div className="mb-label" style={{ marginTop: 10, marginBottom: 4 }}>Follow-up Questions</div>
              <div>5 questions to explore in the next prompt.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

window.Step3Handoff = Step3Handoff;
