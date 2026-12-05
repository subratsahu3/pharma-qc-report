import { useMemo, useState } from 'react';
import { Download, FileCheck2, ShieldAlert } from 'lucide-react';
import {
  buildCoaMarkdown,
  evaluateQcBatch,
  PHARMA_PRESETS,
  type AuditLogEntry,
  type PharmaProductId,
  type QcTestItem,
} from '../chem/pharmaQc';
import { downloadTextFile } from '../utils/ioUtils';

export function PharmaQcPanel() {
  const [productId, setProductId] = useState<PharmaProductId>('paracetamol_500');
  const [batchNo, setBatchNo] = useState(PHARMA_PRESETS.paracetamol_500.defaultBatchNo);
  const [analyst, setAnalyst] = useState('A. Sharma (QC Analyst II)');
  const [reviewer, setReviewer] = useState('Dr. R. Nair (QA Lead)');
  const [changeReason, setChangeReason] = useState('Routine analytical testing entry');
  const [capaSummary, setCapaSummary] = useState(
    'Initiate Phase I Laboratory OOS Checklist (re-check chromatographic integration & standard prep); quarantine affected lot pending QA disposition.'
  );
  const [tests, setTests] = useState<QcTestItem[]>(() =>
    PHARMA_PRESETS.paracetamol_500.tests.map((t) => ({ ...t }))
  );
  const [auditLog, setAuditLog] = useState<AuditLogEntry[]>([]);

  const preset = PHARMA_PRESETS[productId];
  const evalRes = useMemo(() => evaluateQcBatch(tests), [tests]);

  const handleProductChange = (id: PharmaProductId) => {
    setProductId(id);
    const next = PHARMA_PRESETS[id];
    setBatchNo(next.defaultBatchNo);
    setTests(next.tests.map((t) => ({ ...t })));
    setAuditLog((prev) => [
      {
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
        analyst,
        parameter: 'Product Monograph',
        oldValue: preset.productName,
        newValue: next.productName,
        reason: 'Switched QC batch monograph',
      },
      ...prev,
    ]);
  };

  const updateTestValue = (testId: string, rawVal: string) => {
    setTests((prev) =>
      prev.map((t) => {
        if (t.id !== testId) return t;
        const oldText = t.isNumeric && t.measuredValue !== null ? String(t.measuredValue) : t.measuredText;
        if (oldText !== rawVal) {
          setAuditLog((log) => [
            {
              timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
              analyst,
              parameter: t.parameter,
              oldValue: oldText,
              newValue: rawVal,
              reason: changeReason || 'Analyst update',
            },
            ...log.slice(0, 29),
          ]);
        }
        if (t.isNumeric) {
          const num = Number(rawVal);
          return {
            ...t,
            measuredValue: Number.isFinite(num) ? num : 0,
            measuredText: rawVal,
          };
        }
        return { ...t, measuredText: rawVal };
      })
    );
  };

  const simulateOosDeviation = () => {
    setTests((prev) =>
      prev.map((t) => {
        if (t.id === 'assay' && t.specMin !== null) {
          const failVal = Number((t.specMin - 3.5).toFixed(1));
          setAuditLog((log) => [
            {
              timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
              analyst,
              parameter: t.parameter,
              oldValue: String(t.measuredValue),
              newValue: String(failVal),
              reason: 'Simulated Out-of-Specification (OOS) assay failure drill',
            },
            ...log,
          ]);
          return { ...t, measuredValue: failVal, measuredText: String(failVal) };
        }
        return t;
      })
    );
  };

  const reportDate = '2026-12-05';
  const markdownCoa = useMemo(
    () =>
      buildCoaMarkdown({
        productName: preset.productName,
        strength: preset.strength,
        monograph: preset.monograph,
        batchNo,
        analyst,
        reviewer,
        reportDate,
        rows: evalRes.rows,
        disposition: evalRes.batchDisposition,
        capaSummary,
        auditLog,
      }),
    [preset, batchNo, analyst, reviewer, evalRes, capaSummary, auditLog]
  );

  return (
    <div className="module-grid">
      <aside className="panel">
        <div className="panel-header">
          <div>
            <h2 className="panel-title">
              <FileCheck2 size={17} />
              10. Pharmaceutical QC Report
            </h2>
            <p className="panel-subtitle">GMP/GLP CoA, OOS/OOT detection &amp; ALCOA+ audit trail</p>
          </div>
        </div>

        <div className="control-group">
          <div className="control-label"><span>Product Monograph</span></div>
          <select value={productId} onChange={(e) => handleProductChange(e.target.value as PharmaProductId)}>
            {(Object.keys(PHARMA_PRESETS) as PharmaProductId[]).map((id) => (
              <option key={id} value={id}>
                {PHARMA_PRESETS[id].productName} ({PHARMA_PRESETS[id].strength})
              </option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <div className="control-label"><span>Batch / Lot Number</span></div>
          <input type="text" value={batchNo} onChange={(e) => setBatchNo(e.target.value)} />
        </div>

        <div className="control-group">
          <div className="control-label"><span>QC Analyst</span></div>
          <input type="text" value={analyst} onChange={(e) => setAnalyst(e.target.value)} />
        </div>

        <div className="control-group">
          <div className="control-label"><span>QA Reviewer</span></div>
          <input type="text" value={reviewer} onChange={(e) => setReviewer(e.target.value)} />
        </div>

        <div className="control-group">
          <div className="control-label"><span>ALCOA+ Edit Reason</span></div>
          <input type="text" value={changeReason} onChange={(e) => setChangeReason(e.target.value)} />
        </div>

        <hr className="divider" />
        <div className="btn-row">
          <button type="button" className="btn btn-rose" onClick={simulateOosDeviation}>
            <ShieldAlert size={14} />
            Simulate OOS Deviation
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => handleProductChange(productId)}
          >
            Reset Nominal
          </button>
        </div>

        <div className="btn-row" style={{ marginTop: '0.65rem' }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => downloadTextFile(`CoA_${batchNo}.md`, markdownCoa, 'text/markdown')}
          >
            <Download size={14} />
            Export CoA (.md)
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => {
              const rows = [
                'parameter,method,spec,result,status,deviation_note',
                ...evalRes.rows.map(
                  (r) =>
                    `"${r.parameter}","${r.methodRef}","${r.specText}","${r.measuredText}",${r.status},"${r.deviationNote}"`
                ),
              ];
              downloadTextFile(`CoA_${batchNo}.csv`, rows.join('\n'));
            }}
          >
            <Download size={14} />
            Export CSV
          </button>
        </div>
      </aside>

      <div className="canvas-stack">
        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-label">Batch Disposition</div>
            <div className="kpi-value">
              <span
                className={`badge ${
                  evalRes.oosCount > 0
                    ? 'badge-err'
                    : evalRes.ootCount > 0
                    ? 'badge-warn'
                    : 'badge-ok'
                }`}
              >
                {evalRes.batchDisposition}
              </span>
            </div>
            <div className="kpi-sub">Lot {batchNo}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Tests Passing</div>
            <div className="kpi-value" style={{ color: 'var(--accent-emerald)' }}>
              {evalRes.passCount} / {evalRes.rows.length}
            </div>
            <div className="kpi-sub">{preset.monograph}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">OOT / OOS Flags</div>
            <div className="kpi-value">
              {evalRes.ootCount} OOT · {evalRes.oosCount} OOS
            </div>
            <div className="kpi-sub">ICH Q6A &amp; FDA OOS rules</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Audit Trail Entries</div>
            <div className="kpi-value">{auditLog.length}</div>
            <div className="kpi-sub">ALCOA+ attributable log</div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <div>
              <h3 className="panel-title">Certificate of Analysis — Analytical Test Sheet</h3>
              <p className="panel-subtitle">Modify any result below to test OOS/OOT detection and automatic ALCOA+ audit logging</p>
            </div>
          </div>
          <div className="data-table-wrap" style={{ maxHeight: 330 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Test Parameter</th>
                  <th>Method</th>
                  <th>Specification</th>
                  <th>Result (Editable)</th>
                  <th>Status</th>
                  <th>Deviation / Remarks</th>
                </tr>
              </thead>
              <tbody>
                {evalRes.rows.map((r) => (
                  <tr key={r.id}>
                    <td style={{ fontFamily: 'var(--font-sans)', fontWeight: 600 }}>{r.parameter}</td>
                    <td>{r.methodRef}</td>
                    <td>{r.specText}</td>
                    <td style={{ minWidth: 120 }}>
                      {r.isNumeric ? (
                        <input
                          type="number"
                          step="any"
                          value={r.measuredValue ?? 0}
                          onChange={(e) => updateTestValue(r.id, e.target.value)}
                        />
                      ) : (
                        <input
                          type="text"
                          value={r.measuredText}
                          onChange={(e) => updateTestValue(r.id, e.target.value)}
                        />
                      )}
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          r.status === 'PASS' ? 'badge-ok' : r.status === 'OOT' ? 'badge-warn' : 'badge-err'
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td style={{ fontFamily: 'var(--font-sans)' }}>{r.deviationNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {(evalRes.oosCount > 0 || evalRes.ootCount > 0) && (
          <div className="panel" style={{ borderColor: 'rgba(251, 113, 133, 0.45)' }}>
            <div className="panel-header">
              <h3 className="panel-title" style={{ color: 'var(--accent-rose)' }}>
                <ShieldAlert size={16} />
                Deviation &amp; CAPA Investigation Plan
              </h3>
            </div>
            <textarea
              rows={3}
              value={capaSummary}
              onChange={(e) => setCapaSummary(e.target.value)}
            />
          </div>
        )}

        <div className="two-col">
          <div className="panel">
            <div className="panel-header">
              <h3 className="panel-title">ALCOA+ Audit Trail</h3>
            </div>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Timestamp</th>
                    <th>Parameter</th>
                    <th>Old → New</th>
                    <th>Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {auditLog.length === 0 ? (
                    <tr>
                      <td colSpan={4} style={{ color: 'var(--text-muted)' }}>
                        No edits recorded yet. Edit any test result above to generate an attributable audit entry.
                      </td>
                    </tr>
                  ) : (
                    auditLog.map((a, i) => (
                      <tr key={i}>
                        <td>{a.timestamp}</td>
                        <td style={{ fontFamily: 'var(--font-sans)' }}>{a.parameter}</td>
                        <td>{a.oldValue} → {a.newValue}</td>
                        <td style={{ fontFamily: 'var(--font-sans)' }}>{a.reason}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <h3 className="panel-title">Formatted CoA Preview</h3>
            </div>
            <div className="code-block">{markdownCoa}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
