// Step 2 — AI Outputs. After a prompt is submitted, the chat returns four
// panels (outline / draft / cross-references / follow-up questions). Each can
// be copied or sent onward to the repository step.

function Step2Outputs() {
  return (
    <div style={{
      width: '100%', height: '100%', background: 'var(--bg)',
      padding: '32px 40px', display: 'flex', flexDirection: 'column',
      gap: 20, overflow: 'hidden',
    }}>
      {/* breadcrumb / context bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Shield size={28} />
          <div>
            <div className="mb-label-muted" style={{ fontSize: 9 }}>Prompt</div>
            <div style={{ fontFamily: 'var(--serif)', fontSize: 22, color: 'var(--olive-deep)', lineHeight: 1.1, marginTop: 2 }}>
              1 Peter 3:13–22 <span style={{ fontStyle: 'italic', color: 'var(--olive-soft)' }}>— suffering &amp; witness</span>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <span className="mb-chip mb-chip-out">General</span>
          <span className="mb-pill" style={{ padding: '8px 14px' }}><I.copy /> Copy all</span>
          <span className="mb-pill mb-pill-dark" style={{ padding: '8px 14px' }}>Send to repository <I.arrowRight /></span>
        </div>
      </div>

      <div style={{ height: 1, background: 'var(--line-soft)' }} />

      {/* four panels grid */}
      <div style={{
        flex: 1,
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gridTemplateRows: '1fr 1fr',
        gap: 16,
        minHeight: 0,
      }}>
        {/* OUTLINE */}
        <div className="panel">
          <div className="panel-head">
            <span className="head-icon"><I.list /></span>
            <span className="head-title">Article Outline</span>
            <span style={{ flex: 1 }} />
            <span style={{ color: 'var(--muted-soft)' }}><I.copy style={{ width: 14, height: 14 }} /></span>
          </div>
          <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ fontFamily: 'var(--serif)', fontSize: 18, color: 'var(--olive-deep)' }}>
              Suffering as Witness
            </div>
            <ol style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, color: 'var(--ink-soft)', lineHeight: 1.7 }}>
              <li>The blessing of suffering for righteousness <span style={{ color: 'var(--olive-soft)' }}>(vv. 13–14)</span></li>
              <li>Sanctify Christ as Lord — the believer's posture <span style={{ color: 'var(--olive-soft)' }}>(v. 15)</span></li>
              <li>Giving a defense with gentleness and reverence</li>
              <li>The conscience kept clean before God</li>
              <li>Christ's victorious suffering as our pattern <span style={{ color: 'var(--olive-soft)' }}>(vv. 18–22)</span></li>
              <li>Baptism as the antitype of Noah's flood</li>
            </ol>
          </div>
        </div>

        {/* DRAFT */}
        <div className="panel">
          <div className="panel-head">
            <span className="head-icon"><I.doc /></span>
            <span className="head-title">Draft Article</span>
            <span style={{ flex: 1 }} />
            <span className="mb-label-muted" style={{ color: 'var(--muted-soft)', fontSize: 9 }}>~ 820 words</span>
          </div>
          <div className="panel-body" style={{ overflow: 'hidden' }}>
            <div style={{ fontFamily: 'var(--serif)', fontSize: 17, color: 'var(--olive-deep)', marginBottom: 6 }}>
              Who Will Harm You?
            </div>
            <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', color: 'var(--olive-soft)', fontSize: 13, marginBottom: 10 }}>
              A study of 1 Peter 3:13–22
            </div>
            <p style={{ margin: 0, fontSize: 12.5, color: 'var(--ink-soft)', lineHeight: 1.65 }}>
              Peter's letter was written to scattered believers who knew the cost of allegiance to Christ.
              In verses 13–14, he asks a startling question: "who will harm you if you are zealous for what
              is good?" The promise is not that suffering will not come — Peter has already conceded that
              it will — but that no harm can finally touch a life hidden in Christ…
            </p>
            <p style={{ margin: '10px 0 0', fontSize: 12.5, color: 'var(--ink-soft)', lineHeight: 1.65 }}>
              Verse 15 anchors the believer: sanctify Christ as Lord in your heart. The defense Peter calls for is not legal but pastoral —
              "with gentleness and respect," a phrase that…
            </p>
          </div>
        </div>

        {/* CROSS-REFERENCES */}
        <div className="panel">
          <div className="panel-head">
            <span className="head-icon"><I.link /></span>
            <span className="head-title">Cross-references &amp; Related Passages</span>
          </div>
          <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              ['Isaiah 8:12–13', 'do not fear what they fear — sanctify the Lord'],
              ['Matthew 5:10–12', 'blessed are those persecuted for righteousness'],
              ['Romans 8:31–39', 'if God is for us, who can be against us'],
              ['Genesis 6–9', 'Noah, the flood, and the saving ark'],
              ['Hebrews 9:11–14', 'Christ\u2019s once-for-all sacrifice'],
            ].map(([ref, note]) => (
              <div key={ref} style={{ display: 'flex', alignItems: 'baseline', gap: 12, paddingBottom: 6, borderBottom: '1px solid var(--line-soft)' }}>
                <span style={{ fontFamily: 'var(--serif)', fontSize: 14, color: 'var(--olive-deep)', fontWeight: 500, minWidth: 130 }}>{ref}</span>
                <span style={{ fontSize: 12, color: 'var(--ink-soft)', fontStyle: 'italic' }}>{note}</span>
              </div>
            ))}
          </div>
        </div>

        {/* FOLLOW-UP QUESTIONS */}
        <div className="panel">
          <div className="panel-head">
            <span className="head-icon"><I.question /></span>
            <span className="head-title">Follow-up Questions</span>
          </div>
          <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              'How did the first-century audience hear the language of "suffering for righteousness"?',
              'What is the relationship between 1 Peter 3:19 ("spirits in prison") and 2 Peter 2:4–5?',
              'In what sense does Peter call baptism "the answer of a good conscience"?',
              'How does Christ\u2019s ascension and authority (v. 22) shape Christian ethics under pressure?',
              'Trace the typology of Noah\u2019s ark across the New Testament.',
            ].map((q, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '4px 0' }}>
                <span style={{ width: 18, color: 'var(--olive-soft)', fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 14, lineHeight: 1.4, flex: '0 0 auto' }}>{i + 1}.</span>
                <span style={{ fontSize: 12.5, color: 'var(--ink-soft)', lineHeight: 1.55 }}>{q}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

window.Step2Outputs = Step2Outputs;
