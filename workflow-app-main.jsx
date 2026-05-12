// workflow-app-main.jsx — Top-level App wires AI calls + screen routing.

function WorkflowApp() {
  const [screen, setScreen] = useState('home');
  const [topic, setTopic] = useState('');
  const [lens, setLens] = useState('general');
  const [outputs, setOutputs] = useState(null);
  const [template, setTemplate] = useState('long');
  const [composed, setComposed] = useState(null);
  const [composing, setComposing] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [error, setError] = useState('');

  const toast = (m) => {
    setToastMsg(m);
    setTimeout(() => setToastMsg(''), 1800);
  };

  const submitPrompt = async (t, l) => {
    setTopic(t); setLens(l);
    setOutputs(null); setComposed(null);
    setError('');
    setScreen('loading');
    // Four parallel calls — the 1024-token cap forces us to fetch each output
    // in its own request. Promise.allSettled so one failure doesn't lose all four.
    const calls = [
      window.claude.complete(buildTitlePrompt(t, l)),
      window.claude.complete(buildOutlinePrompt(t, l)),
      window.claude.complete(buildDraftPrompt(t, l)),
      window.claude.complete(buildRefsPrompt(t, l)),
      window.claude.complete(buildFollowupPrompt(t, l)),
    ];
    try {
      const results = await Promise.allSettled(calls);
      const parsed = results.map(r => r.status === 'fulfilled' ? extractJSON(r.value) : null);
      const [titleR, outlineR, draftR, refsR, followR] = parsed;

      const merged = {
        title: titleR?.title || t,
        subtitle: titleR?.subtitle || '',
        outline: Array.isArray(outlineR?.outline) ? outlineR.outline : [],
        draft: typeof draftR?.draft === 'string' ? draftR.draft : '',
        crossReferences: Array.isArray(refsR?.crossReferences) ? refsR.crossReferences : [],
        followUp: Array.isArray(followR?.followUp) ? followR.followUp : [],
      };

      // At least one substantive output must have arrived.
      const ok = merged.outline.length || merged.draft || merged.crossReferences.length || merged.followUp.length;
      if (!ok) throw new Error('all four outputs empty');

      setOutputs(merged);
      setScreen('outputs');
    } catch (e) {
      console.error(e);
      setError('The model didn\u2019t respond cleanly. Try again, or simplify the prompt.');
      setScreen('home');
    }
  };

  const compose = async () => {
    if (!outputs) return;
    setComposing(true);
    setComposed(null);
    setScreen('compose');
    try {
      const text = await window.claude.complete(buildComposePrompt(outputs, template, topic));
      const json = extractJSON(text);
      if (!json || !json.body) throw new Error('bad response');
      setComposed({
        title: json.title || outputs.title,
        subtitle: json.subtitle || outputs.subtitle,
        body: json.body,
      });
    } catch (e) {
      console.error(e);
      toast('Compose failed — try again');
    } finally {
      setComposing(false);
    }
  };

  // Trigger compose automatically the first time the user lands on compose,
  // or whenever they change template.
  useEffect(() => {
    if (screen === 'compose' && !composed && !composing) {
      compose();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, template]);

  const onCompose = () => {
    setComposed(null);
    if (screen !== 'compose') setScreen('compose');
    else compose();
  };

  const canJump = (s) => {
    if (s === 'home') return true;
    if (s === 'outputs') return !!outputs;
    if (s === 'compose') return !!outputs;
    if (s === 'preview') return !!composed;
    return false;
  };

  return (
    <div className="app-shell">
      <AppBar
        topic={screen !== 'home' ? topic : ''}
        lens={LENSES.find(l => l.key === lens)?.label}
        onHome={() => setScreen('home')}
      />
      {screen !== 'home' && <StepsStrip screen={screen} canJump={canJump} onJump={setScreen} />}

      {screen === 'home' && (
        <HomeScreen onSubmit={submitPrompt} initialTopic={topic} initialLens={lens} />
      )}
      {screen === 'loading' && <LoadingScreen topic={topic} lens={lens} />}
      {screen === 'outputs' && outputs && (
        <OutputsScreen
          topic={topic} lens={lens}
          outputs={outputs} setOutputs={setOutputs}
          onCompose={() => setScreen('compose')}
          toast={toast}
        />
      )}
      {screen === 'compose' && outputs && (
        <ComposeScreen
          topic={topic}
          outputs={outputs}
          template={template} setTemplate={(t) => { setTemplate(t); setComposed(null); }}
          composed={composed} setComposed={setComposed}
          busy={composing}
          onCompose={onCompose}
          onPreview={() => composed && setScreen('preview')}
          toast={toast}
        />
      )}
      {screen === 'preview' && composed && (
        <PreviewScreen
          composed={composed}
          topic={topic}
          template={template}
          onBack={() => setScreen('compose')}
          toast={toast}
        />
      )}

      {error && (
        <div className="toast" style={{ background: '#8a3a2a' }}>{error}</div>
      )}
      {toastMsg && <div className="toast">{toastMsg}</div>}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<WorkflowApp />);
