// Step 5 — Publish. Choose target site, preview, route.

function Step5Publish() {
  return (
    <div style={{ width: '100%', height: '100%', background: 'var(--bg)', padding: '32px 40px', display: 'flex', flexDirection: 'column', gap: 18, overflow: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div className="mb-label-muted" style={{ fontSize: 9 }}>Step 05 · Publish</div>
          <div className="mb-h-serif" style={{ fontSize: 34, marginTop: 6 }}>
            Send it to <span className="mb-h-italic" style={{ fontSize: 34 }}>the right home</span>
          </div>
          <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 6, maxWidth: 600 }}>
            Long-form study lives at mybiblelife.org. Devotionals and short posts live at mybiblelife.blog.
            Preview the rendered article against the live site before publishing.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <span className="mb-pill"><I.download /> Download HTML</span>
          <span className="mb-pill mb-pill-dark">Publish to .org <I.arrowRight /></span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, flex: 1, minHeight: 0 }}>
        {/* mybiblelife.org */}
        <div className="target" style={{ borderColor: 'var(--olive)', boxShadow: '0 0 0 2px var(--olive-tint), var(--shadow-md)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Shield size={28} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 20, color: 'var(--olive-deep)' }}>mybiblelife.org</div>
              <div className="url">long-form study · scholar's library</div>
            </div>
            <span className="mb-chip"><I.check style={{ width: 12, height: 12 }} /> Routing here</span>
          </div>
          <div className="preview" style={{ flex: 1, overflow: 'hidden' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}><Shield size={22} /></div>
            <div style={{ textAlign: 'center', fontFamily: 'var(--serif)', fontStyle: 'italic', color: 'var(--olive-soft)', fontSize: 11 }}>A study of 1 Peter 3:13–22</div>
            <div style={{ textAlign: 'center', fontFamily: 'var(--serif)', fontSize: 22, color: 'var(--olive-deep)', lineHeight: 1.1, marginTop: 2 }}>Who Will Harm You?</div>
            <div style={{ height: 1, width: 40, background: 'var(--olive-soft)', margin: '10px auto' }} />
            <p style={{ margin: 0, fontSize: 11.5, color: 'var(--ink-soft)', lineHeight: 1.55 }}>
              Peter writes to scattered believers who already feel the cost of allegiance to Christ.
              In verses 13–14 he asks a startling question — and immediately re-frames the believer's
              imagination…
            </p>
            <div className="mb-label" style={{ marginTop: 10, fontSize: 9 }}>II · The defense of gentleness</div>
            <p style={{ margin: '4px 0 0', fontSize: 11.5, color: 'var(--ink-soft)', lineHeight: 1.55 }}>
              "Sanctify Christ as Lord in your hearts." The defense Peter calls for is not legal but pastoral…
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, fontSize: 11, color: 'var(--muted)' }}>
            <span className="mb-chip mb-chip-out">Long article</span>
            <span className="mb-chip mb-chip-out">Study guide</span>
            <span className="mb-chip mb-chip-out">Outline</span>
          </div>
        </div>

        {/* mybiblelife.blog */}
        <div className="target">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 28, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--olive-soft)' }}><I.rss style={{ width: 22, height: 22 }} /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 20, color: 'var(--olive-deep)' }}>mybiblelife.blog</div>
              <div className="url">devotionals · short reflections</div>
            </div>
            <span className="mb-chip mb-chip-out">Ready</span>
          </div>
          <div className="preview" style={{ flex: 1, overflow: 'hidden' }}>
            <div className="mb-label" style={{ fontSize: 9 }}>Daily Devotional · May 12</div>
            <div style={{ fontFamily: 'var(--serif)', fontSize: 20, color: 'var(--olive-deep)', marginTop: 6, lineHeight: 1.15 }}>
              A Gentle Defense
            </div>
            <p style={{ margin: '8px 0 0', fontSize: 11.5, color: 'var(--ink-soft)', lineHeight: 1.55 }}>
              "Sanctify Christ as Lord in your hearts, always being prepared to make a defense…
              yet do it with gentleness and respect." Peter's instruction holds two postures together:
              firmness of conviction and softness of voice.
            </p>
            <div className="mb-label" style={{ marginTop: 10, fontSize: 9 }}>Reflect</div>
            <p style={{ margin: '4px 0 0', fontSize: 11.5, color: 'var(--ink-soft)', lineHeight: 1.55 }}>
              Where does the gentleness of Christ need to season your speech today?
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <span className="mb-chip mb-chip-out">Devotional</span>
            <span className="mb-chip mb-chip-out">Short article</span>
          </div>
        </div>
      </div>

      <div className="mb-footer">Powered by Gemini · Verified by Scripture &amp; History</div>
    </div>
  );
}

window.Step5Publish = Step5Publish;
