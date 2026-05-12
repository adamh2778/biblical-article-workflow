// Step 4 — Compose. Pick a template, see its structure, see notes from the
// repository pulled into the right slots.

function Step4Compose() {
  const templates = [
    { key: 'long', name: 'Long Article', meta: '1200–1800 w · mybiblelife.org', active: true,
      blocks: ['heading', 'long', 'med', 'short', 'heading', 'long', 'long', 'med', 'heading', 'med', 'short'] },
    { key: 'short', name: 'Short Article', meta: '300–500 w · mybiblelife.blog',
      blocks: ['heading', 'long', 'med', 'short', 'med'] },
    { key: 'devo', name: 'Devotional', meta: '200–350 w · mybiblelife.blog',
      blocks: ['heading', 'med', 'long', 'short', 'heading', 'med'] },
    { key: 'guide', name: 'Study Guide', meta: '4–6 questions · mybiblelife.org',
      blocks: ['heading', 'long', 'med', 'heading', 'short', 'short', 'short', 'short'] },
    { key: 'outline', name: 'Outline', meta: 'headings only · either site',
      blocks: ['heading', 'short', 'heading', 'short', 'heading', 'short'] },
  ];

  return (
    <div style={{ width: '100%', height: '100%', background: 'var(--bg)', padding: '32px 40px', display: 'flex', flexDirection: 'column', gap: 18, overflow: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div className="mb-label-muted" style={{ fontSize: 9 }}>Step 04 · Compose</div>
          <div className="mb-h-serif" style={{ fontSize: 34, marginTop: 6 }}>
            Shape it into <span className="mb-h-italic" style={{ fontSize: 34 }}>the right form</span>
          </div>
          <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 6, maxWidth: 600 }}>
            Five templates pull the repository's notes into a working draft. Pick one, swap blocks, or write fresh.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <span className="mb-chip mb-chip-out"><I.inbox style={{ width: 12, height: 12 }} /> Pulling from 1 Peter notebook</span>
        </div>
      </div>

      {/* templates strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
        {templates.map(t => (
          <div key={t.key} className={'tmpl' + (t.active ? ' active' : '')}>
            <div className="name">{t.name}</div>
            <div className="meta">{t.meta}</div>
            <div className="blocks">
              {t.blocks.map((b, i) => <div key={i} className={'block ' + b} />)}
            </div>
          </div>
        ))}
      </div>

      {/* composer pane */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 18, flex: 1, minHeight: 0 }}>
        <div className="panel" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="panel-head">
            <span className="head-icon"><I.pen /></span>
            <span className="head-title">Composer · Long Article</span>
            <span style={{ flex: 1 }} />
            <span className="mb-label-muted" style={{ fontSize: 9 }}>1 Peter 3:13–22 · 1,420 words</span>
          </div>
          <div className="panel-body" style={{ flex: 1, overflow: 'hidden', padding: '22px 26px' }}>
            <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', color: 'var(--olive-soft)', fontSize: 13 }}>A study of 1 Peter 3:13–22</div>
            <div style={{ fontFamily: 'var(--serif)', fontSize: 30, color: 'var(--olive-deep)', lineHeight: 1.1, marginTop: 4 }}>
              Who Will Harm You?
            </div>
            <div style={{ height: 1, width: 60, background: 'var(--olive-soft)', margin: '14px 0' }} />

            <div className="mb-label" style={{ marginBottom: 6 }}>I · Suffering as witness</div>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--ink-soft)', lineHeight: 1.65 }}>
              Peter writes to scattered believers who already feel the cost of allegiance to Christ.
              In verses 13–14 he asks a startling question — and immediately re-frames the believer's
              imagination: harm is not the worst thing that can happen to a faithful life.
            </p>

            <div className="mb-label" style={{ marginTop: 14, marginBottom: 6 }}>II · The defense of gentleness</div>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--ink-soft)', lineHeight: 1.65 }}>
              "Sanctify Christ as Lord in your hearts." The defense Peter calls for is not legal but pastoral —
              "with gentleness and respect," a phrase that quietly subverts the violence of an…
            </p>

            <div className="mb-label" style={{ marginTop: 14, marginBottom: 6 }}>III · The pattern of Christ</div>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--ink-soft)', lineHeight: 1.65 }}>
              Verses 18–22 lift the gaze from the believer's pressure to Christ's victorious suffering…
            </p>
          </div>
        </div>

        {/* Notes from repository */}
        <div className="panel" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="panel-head">
            <span className="head-icon"><I.inbox /></span>
            <span className="head-title">From the Repository</span>
            <span style={{ flex: 1 }} />
            <span className="mb-label-muted" style={{ fontSize: 9 }}>drag to insert</span>
          </div>
          <div className="panel-body" style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { label: 'Outline', text: 'Six headings — Suffering as Witness.', tag: 'outline' },
              { label: 'Cross-ref', text: 'Isaiah 8:12–13 · "do not fear what they fear."', tag: 'reference' },
              { label: 'Cross-ref', text: 'Genesis 6–9 · Noah, the flood, the saving ark.', tag: 'reference' },
              { label: 'Quote', text: '"…the answer of a good conscience toward God."', tag: 'quote' },
              { label: 'Follow-up', text: 'Trace the typology of Noah\u2019s ark across the NT.', tag: 'question' },
              { label: 'Note', text: 'Peter\u2019s audience: scattered, marginal, watched.', tag: 'note' },
            ].map((n, i) => (
              <div key={i} style={{ border: '1px solid var(--line-soft)', borderRadius: 10, padding: '10px 12px', background: 'var(--paper-pure)', cursor: 'grab' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="mb-label" style={{ fontSize: 9 }}>{n.label}</span>
                  <span className="mb-label-muted" style={{ fontSize: 9 }}>{n.tag}</span>
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--ink-soft)', marginTop: 4, lineHeight: 1.5 }}>{n.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

window.Step4Compose = Step4Compose;
