import { describe, expect, it } from 'vitest';
import { evaluateQcBatch, PHARMA_PRESETS } from './pharmaQc';

describe('Pharmaceutical QC Report', () => {
  it('releases nominal batches and quarantines OOS assay deviations', () => {
    expect(evaluateQcBatch(PHARMA_PRESETS.paracetamol_500.tests).batchDisposition).toBe('RELEASED (PASS)');
    const failed = PHARMA_PRESETS.paracetamol_500.tests.map((t) =>
      t.id === 'assay' ? { ...t, measuredValue: 91.0, measuredText: '91.0' } : t
    );
    expect(evaluateQcBatch(failed).batchDisposition).toBe('QUARANTINE (OOS DEVIATION)');
  });
});
