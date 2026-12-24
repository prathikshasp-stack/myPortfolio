function WaferAnalyticsVisual() {
  return (
    <div className="pv-analytics">
      <div className="pv-wafer">
        {Array.from({ length: 16 }).map((_, idx) => (
          <span key={idx} />
        ))}
      </div>
      <div className="pv-bars">
        <span style={{ height: '38%' }} />
        <span style={{ height: '64%' }} />
        <span style={{ height: '52%' }} />
        <span style={{ height: '86%' }} />
        <span style={{ height: '70%' }} />
        <span style={{ height: '94%' }} />
      </div>
    </div>
  );
}

function RecipeGridVisual() {
  return (
    <>
      <div className="pv-grid-filters">
        <span className="pv-grid-chip pv-grid-chip--accent" />
        <span className="pv-grid-chip" />
        <span className="pv-grid-chip" />
      </div>
      <div className="pv-table">
        <div className="pv-row">
          <span className="pv-cell pv-cell--head" />
          <span className="pv-cell pv-cell--head" />
          <span className="pv-cell pv-cell--head" />
          <span className="pv-cell pv-cell--head" />
        </div>
        {[1, 2, 3, 4].map((row) => (
          <div key={row} className="pv-row">
            <span className="pv-cell" />
            <span className="pv-cell" />
            <span className="pv-cell pv-cell--cyan" />
            <span className="pv-cell" />
          </div>
        ))}
      </div>
    </>
  );
}

function WorkflowVisual() {
  return (
    <div className="pv-workflow">
      <div className="pv-step">
        <span className="pv-step__icon" />
        <span className="pv-step__line" />
        <span className="pv-step__line" style={{ width: '50%' }} />
      </div>
      <div className="pv-step pv-step--active">
        <span className="pv-step__icon" />
        <span className="pv-step__line" />
        <span className="pv-step__line" style={{ width: '58%' }} />
      </div>
      <div className="pv-step">
        <span className="pv-step__icon" />
        <span className="pv-step__line" />
        <span className="pv-step__line" style={{ width: '46%' }} />
      </div>
    </div>
  );
}

function DashboardVisual() {
  return (
    <div className="pv-dashboard">
      <div className="pv-stat-grid">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="pv-stat">
            <span className="pv-stat__num" />
            <span className="pv-stat__lbl" />
          </div>
        ))}
      </div>
      <div className="pv-checklist">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="pv-check-row">
            <span className="pv-check-box" />
            <span
              className="pv-check-line"
              style={{ width: n % 2 === 0 ? '68%' : '92%' }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectVisual({ type, accent = 'cyan' }) {
  return (
    <div className={`pv pv--${accent}`} aria-hidden="true">
      <div className="pv__frame">
        <div className="pv__topbar">
          <span className="pv__dot" />
          <span className="pv__dot" />
          <span className="pv__dot" />
          <span className="pv__pill" />
        </div>

        {type === 'analytics' && <WaferAnalyticsVisual />}
        {type === 'grid' && <RecipeGridVisual />}
        {type === 'workflow' && <WorkflowVisual />}
        {type === 'dashboard' && <DashboardVisual />}
      </div>
    </div>
  );
}
