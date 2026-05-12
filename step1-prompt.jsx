// Step 1 — Prompt the AI. Mirrors the homepage layout of search.mybiblelife.org:
// shield logo, big serif headline, body copy, suggested-prompt cards, lens
// segmented control, and a pill-shaped input at the bottom.

function Step1Prompt() {
  return (
    <div style={{
      width: '100%', height: '100%', background: 'var(--bg)',
      padding: '40px 56px 36px', display: 'flex', flexDirection: 'column',
      overflow: 'hidden', position: 'relative',
    }}>
      {/* tiny page chrome to match the screenshot's identity strip */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ width: 80 }} />
        <div style={{ flex: 1, textAlign: 'center' }}><Logotype /></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'flex-end', width: 220 }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--olive-deep)' }}>Adam Hammonds</div>
            <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 2, borderBottom: '1px solid var(--line)' }}>adam.hammonds@gmail.com</div>
          </div>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--olive-deep)', color: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--serif)', fontSize: 14 }}>AH</div>
        </div>
      </div>

      {/* nav pills */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 14, marginTop: 22 }}>
        <span className="mb-pill"><I.clock /> View Chronology</span>
        <span className="mb-pill"><I.book /> Scholar's Library</span>
      </div>

      {/* hero */}
      <div style={{ textAlign: 'center', maxWidth: 720, margin: '38px auto 0' }}>
        <div className="mb-h-serif" style={{ fontSize: 54, lineHeight: 1.05 }}>Begin a New</div>
        <div className="mb-h-italic" style={{ fontSize: 54, lineHeight: 1.05 }}>Article Workflow</div>
        <p style={{ marginTop: 22, fontSize: 14, color: 'var(--muted)', lineHeight: 1.6 }}>
          Give the chat a passage, a topic, or a question. It will return an outline,
          a draft, cross-references, and follow-up questions — ready for your repository.
        </p>
      </div>

      {/* suggested cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 780, width: '100%', margin: '32px auto 0' }}>
        <div className="suggest-card">
          <div className="icon"><I.scroll /></div>
          <div style={{ flex: 1 }}>
            <div className="mb-label-muted">Historical Context</div>
            <div className="text">What is the historical context of 1 Peter chapter 3?</div>
          </div>
        </div>
        <div className="suggest-card">
          <div className="icon"><I.spark /></div>
          <div style={{ flex: 1 }}>
            <div className="mb-label-muted">Theological Evolution</div>
            <div className="text">How does suffering shape the believer's witness in 1 Peter?</div>
          </div>
        </div>
        <div className="suggest-card">
          <div className="icon"><I.pen /></div>
          <div style={{ flex: 1 }}>
            <div className="mb-label-muted">Design &amp; Symbolism</div>
            <div className="text">Outline an article on baptism as the antitype of Noah's flood.</div>
          </div>
        </div>
      </div>

      {/* lens segmented control */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 28 }}>
        <div className="mb-seg">
          <div className="seg active"><I.layers /> General</div>
          <div className="seg"><I.book /> Verse by Verse</div>
          <div className="seg"><I.spark /> Thematic</div>
          <div className="seg"><I.clock /> Historical</div>
        </div>
      </div>

      {/* prompt input */}
      <div style={{ maxWidth: 880, width: '100%', margin: '18px auto 0' }}>
        <div className="mb-input">
          <I.pen style={{ width: 16, height: 16, color: 'var(--muted-soft)' }} />
          <input placeholder="Type a passage, topic, or question — e.g. 1 Peter 3:13–22" defaultValue="" />
          <button className="send-btn active"><I.send style={{ width: 14, height: 14 }} /></button>
        </div>
      </div>

      <div style={{ flex: 1 }} />

      <div className="mb-footer" style={{ marginTop: 24 }}>
        Powered by Gemini · Verified by Scripture &amp; History
      </div>
    </div>
  );
}

window.Step1Prompt = Step1Prompt;
