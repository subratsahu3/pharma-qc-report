import { useState } from 'react';
import { FileCheck2 } from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PharmaQcPanel } from './components/PharmaQcPanel';

export function App() {
  const [resetCounter, setResetCounter] = useState(0);

  return (
    <ErrorBoundary moduleName="Pharmaceutical Quality Control Report" onReset={() => setResetCounter((c) => c + 1)}>
      <div className="app-shell">
        <header className="app-header">
          <div className="header-inner">
            <div className="brand">
              <div className="brand-icon">
                <FileCheck2 size={21} />
              </div>
              <div>
                <h1 className="brand-title">Pharmaceutical Quality Control Report</h1>
                <p className="brand-subtitle">GMP/GLP Certificate of Analysis (CoA), OOS/OOT detection & ALCOA+ audit trail</p>
              </div>
            </div>
            <div className="status-pill" title="100% client-side offline-ready workbench">
              <span className="status-dot" />
              24/7 OFFLINE READY
            </div>
          </div>
        </header>

        <main className="main-content">
          <ErrorBoundary
            key={resetCounter}
            moduleName="Pharmaceutical Quality Control Report"
            onReset={() => setResetCounter((c) => c + 1)}
          >
            <PharmaQcPanel />
          </ErrorBoundary>
        </main>

        <footer className="app-footer">
          Pharmaceutical Quality Control Report · Deployed on GitHub Pages · 100% Client-Side Numerical &amp; Analytical Workbench
        </footer>
      </div>
    </ErrorBoundary>
  );
}

export default App;
