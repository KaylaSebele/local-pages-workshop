/* Local Pages Workshop — main App */

const TWEAKS = /*EDITMODE-BEGIN*/{
  "showConfetti": true,
  "startingStep": 0
}/*EDITMODE-END*/;

function validateStep(stepIndex, s) {
  // Step 1 requires all 4 fields
  if (stepIndex === 0) {
    const missing = [];
    if (!s.brandName.trim()) missing.push("brand name");
    if (!s.homepageUrl.trim()) missing.push("homepage URL");
    if (!s.subdomain.trim()) missing.push("subdomain");
    if (!s.storeCount.toString().trim()) missing.push("store count");
    if (missing.length) return `Please fill in: ${missing.join(", ")}.`;
  }
  return null;
}

function App() {
  const [tweaks, setTweak] = window.useTweaks ? window.useTweaks(TWEAKS) : [TWEAKS, () => {}];

  const [state, setState] = React.useState(() => ({ ...DEFAULT_STATE }));
  const [stepIndex, setStepIndex] = React.useState(tweaks.startingStep || 0);
  const [showBrief, setShowBrief] = React.useState(false);
  const [tried, setTried] = React.useState(false);

  const set = React.useCallback((patch) => {
    setState(prev => ({ ...prev, ...patch }));
  }, []);

  const loadDemo = () => {
    setState({ ...DEFAULT_STATE, ...DEMO_PRESET });
  };
  const resetAll = () => {
    setState({ ...DEFAULT_STATE });
    setStepIndex(0);
  };

  const currentStep = STEPS[stepIndex];

  // Brief enabled when Step 8 (analytics) complete — i.e. you've at least
  // visited step 8. We treat the Generate button as enabled from step 8 onward
  // and once Step 1 is filled.
  const step1Valid = state.brandName.trim() && state.homepageUrl.trim() && state.subdomain.trim() && state.storeCount.toString().trim();
  const canGenerateBrief = step1Valid && stepIndex >= 7;

  const onContinue = () => {
    const err = validateStep(stepIndex, state);
    if (err) {
      setTried(true);
      return;
    }
    if (stepIndex < STEPS.length - 1) {
      setStepIndex(stepIndex + 1);
      setTried(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // last step's continue opens the brief
      setShowBrief(true);
    }
  };

  const onBack = () => {
    if (stepIndex > 0) {
      setStepIndex(stepIndex - 1);
      setTried(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const onStepClick = (i) => {
    // Allow forward jumps only if step 1 is valid
    if (i > 0 && !step1Valid) {
      setTried(true);
      setStepIndex(0);
      return;
    }
    setStepIndex(i);
    setTried(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const validationMessage = tried ? validateStep(stepIndex, state) : null;

  // Render current step component
  const renderStep = () => {
    switch (stepIndex) {
      case 0: return <Step1_BrandSetup s={state} set={set} />;
      case 1: return <Step2_BrandIdentity s={state} set={set} />;
      case 2: return <Step3_LocatorLayout s={state} set={set} />;
      case 3: return <Step4_SearchResults s={state} set={set} />;
      case 4: return <Step5_LocalPage s={state} set={set} />;
      case 5: return <Step6_Reviews s={state} set={set} />;
      case 6: return <Step7_SEO s={state} set={set} />;
      case 7: return <Step8_Analytics s={state} set={set} />;
      case 8: return <Step9_Review s={state} set={set} />;
      default: return null;
    }
  };

  // Step-level subtitles (from brief)
  const subtitles = [
    "Let's start with your brand basics. This information powers all your Local Pages.",
    "Your Local Pages will inherit your brand identity. Share the basics and we'll match your look.",
    "This is what your customers see when they search for a store. Pick the layout that best matches how you want it to look.",
    "Set up how customers will search for your stores and how results are displayed.",
    "Each store gets its own page. Choose the blocks that appear on every location page and the order they appear in.",
    "Local Pages display real customer reviews. Configure the platforms to pull from and the minimum quality threshold.",
    "This is the most important step for your Local Pages to rank in Google. Every location page needs unique SEO content — here's what we need and the formats that work best.",
    "Social Places Analytics runs automatically on all Local Pages. If your brand uses additional tracking tools, we can install them alongside ours.",
    "Almost there. Let's confirm the key information and set expectations for what happens next."
  ];

  return (
    <div className="app">
      <Header
        stepIndex={stepIndex}
        totalSteps={STEPS.length}
        currentStep={currentStep}
        canGenerateBrief={canGenerateBrief}
        onGenerateBrief={() => setShowBrief(true)}
        onStepClick={onStepClick}
      />

      <main className="main">
        {tweaks.showConfetti && <ConfettiBackdrop />}

        <div className="main-inner">
          <div className="step-header">
            <div className="step-eyebrow">Step {stepIndex + 1} of {STEPS.length}</div>
            <h1 className="step-title">{currentStep.title}</h1>
            <p className="step-subtitle">{subtitles[stepIndex]}</p>
          </div>

          {renderStep()}

          <NavRow
            stepIndex={stepIndex}
            totalSteps={STEPS.length}
            onBack={onBack}
            onContinue={onContinue}
            continueLabel={stepIndex === STEPS.length - 1 ? "Generate brief" : null}
            validationMessage={validationMessage}
          />
        </div>
      </main>

      <Footer />

      {showBrief && <BriefModal s={state} onClose={() => setShowBrief(false)} />}

      <WorkshopTweaks
        onLoadDemo={loadDemo}
        onReset={resetAll}
        onJumpToStep={(i) => onStepClick(i)}
        stepIndex={stepIndex}
        tweaks={tweaks}
        setTweak={setTweak}
      />
    </div>
  );
}

// ============ TWEAKS PANEL ============

function WorkshopTweaks({ onLoadDemo, onReset, onJumpToStep, stepIndex, tweaks, setTweak }) {
  if (!window.TweaksPanel) return null;
  const { TweaksPanel, TweakSection, TweakSelect, TweakToggle, TweakButton } = window;

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Demo data" />
      <TweakButton label="Load preset demo data" onClick={onLoadDemo} />
      <TweakButton label="Reset all to defaults" onClick={onReset} secondary />

      <TweakSection label="Jump to step" />
      <TweakSelect
        label="Current step"
        value={String(stepIndex)}
        onChange={(v) => onJumpToStep(parseInt(v, 10))}
        options={STEPS.map((s, i) => ({ value: String(i), label: `${i + 1}. ${s.title}` }))}
      />

      <TweakSection label="Visuals" />
      <TweakToggle
        label="Confetti dots"
        value={tweaks.showConfetti}
        onChange={(v) => setTweak("showConfetti", v)}
      />
    </TweaksPanel>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
