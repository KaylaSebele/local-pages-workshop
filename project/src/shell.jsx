/* Local Pages Workshop — shell: header, step nav, footer, nav row */

function Header({ stepIndex, totalSteps, currentStep, canGenerateBrief, onGenerateBrief, onStepClick }) {
  return (
    <header className="header">
      <div className="header-logo">
        <img src="assets/logo-primary.png" alt="Social Places" />
        <span className="header-tag">Local Pages Workshop</span>
      </div>

      <div className="step-nav">
        <div className="step-nav-inner">
          {Array.from({ length: totalSteps }).map((_, i) => {
            const num = i + 1;
            const done = i < stepIndex;
            const cur = i === stepIndex;
            return (
              <button
                key={i}
                type="button"
                className={`step-dot ${done ? "done" : ""} ${cur ? "current" : ""}`}
                title={`Step ${num}: ${STEPS[i].title}`}
                onClick={() => onStepClick(i)}
              >
                {done ? <Icon.Check size={12} /> : num}
              </button>
            );
          })}
        </div>
        <span className="step-current-label">
          <span className="step-num">Step {stepIndex + 1} of {totalSteps}</span>
          {currentStep.title}
        </span>
      </div>

      <div className="header-right">
        <button
          className="btn btn-pink"
          disabled={!canGenerateBrief}
          onClick={onGenerateBrief}
        >
          <Icon.Sparkle size={16} />
          Generate Brief
        </button>
      </div>
    </header>
  );
}

function NavRow({ stepIndex, totalSteps, onBack, onContinue, continueLabel, continueDisabled, validationMessage }) {
  return (
    <div className="nav-row">
      <button
        type="button"
        className="btn btn-ghost"
        onClick={onBack}
        disabled={stepIndex === 0}
      >
        <Icon.ArrowLeft size={16} />
        Back
      </button>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        {validationMessage && (
          <span style={{ fontSize: 13, color: "var(--sp-pink)", fontWeight: 500 }}>
            {validationMessage}
          </span>
        )}
        <button
          type="button"
          className="btn btn-primary"
          onClick={onContinue}
          disabled={continueDisabled}
        >
          {continueLabel || (stepIndex === totalSteps - 1 ? "Review brief" : "Continue")}
          <Icon.ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <span className="footer-default">
        <span className="footer-check"><Icon.Check size={10} /></span>
        Selections marked with a check are platform defaults — click any option to change.
      </span>
      <span>Workshop Tool · v1.0</span>
    </footer>
  );
}

Object.assign(window, { Header, NavRow, Footer });
