export type PharmaProductId =
  | 'paracetamol_500'
  | 'aspirin_325'
  | 'ibuprofen_400'
  | 'metformin_500'
  | 'amoxicillin_500';

export interface QcTestItem {
  id: string;
  parameter: string;
  methodRef: string;
  unit: string;
  specMin: number | null;
  specMax: number | null;
  specText: string;
  measuredValue: number | null;
  measuredText: string;
  isNumeric: boolean;
  ootWarningDelta?: number; // triggers OOT if within delta of spec boundary
}

export interface PharmaBatchPreset {
  productId: PharmaProductId;
  productName: string;
  strength: string;
  monograph: string;
  defaultBatchNo: string;
  tests: QcTestItem[];
}

export const PHARMA_PRESETS: Record<PharmaProductId, PharmaBatchPreset> = {
  paracetamol_500: {
    productId: 'paracetamol_500',
    productName: 'Paracetamol Tablets BP',
    strength: '500 mg',
    monograph: 'BP / USP <711> / ICH Q6A',
    defaultBatchNo: 'PCM-2026-041A',
    tests: [
      { id: 'app', parameter: 'Appearance', methodRef: 'Visual QC-SOP-01', unit: '—', specMin: null, specMax: null, specText: 'White capsule-shaped uncoated tablets', measuredValue: null, measuredText: 'White capsule-shaped uncoated tablets, defect-free', isNumeric: false },
      { id: 'id_ftir', parameter: 'Identification (FTIR Match)', methodRef: 'USP <197K>', unit: 'Cosine r', specMin: 0.95, specMax: 1.0, specText: '>= 0.950 vs Ref Std', measuredValue: 0.994, measuredText: '0.994', isNumeric: true },
      { id: 'assay', parameter: 'HPLC Assay (% Label Claim)', methodRef: 'BP / HPLC-SOP-12', unit: '%', specMin: 95.0, specMax: 105.0, specText: '95.0 - 105.0%', measuredValue: 99.6, measuredText: '99.6', isNumeric: true, ootWarningDelta: 1.2 },
      { id: 'diss', parameter: 'Dissolution (30 min, pH 5.8)', methodRef: 'USP <711> App II', unit: '%', specMin: 80.0, specMax: 105.0, specText: 'NLT 80.0% (Q)', measuredValue: 94.2, measuredText: '94.2', isNumeric: true, ootWarningDelta: 3.0 },
      { id: 'imp_4ap', parameter: '4-Aminophenol Impurity', methodRef: 'HPLC-IMP-04', unit: '% w/w', specMin: 0, specMax: 0.1, specText: 'NMT 0.10%', measuredValue: 0.024, measuredText: '0.024', isNumeric: true, ootWarningDelta: 0.02 },
      { id: 'kf', parameter: 'Water Content (Karl Fischer)', methodRef: 'USP <921>', unit: '% w/w', specMin: 0, specMax: 1.5, specText: 'NMT 1.50%', measuredValue: 0.68, measuredText: '0.68', isNumeric: true, ootWarningDelta: 0.25 },
      { id: 'wt_rsd', parameter: 'Uniformity of Mass (RSD)', methodRef: 'USP <905>', unit: '% RSD', specMin: 0, specMax: 2.0, specText: 'NMT 2.00%', measuredValue: 0.85, measuredText: '0.85', isNumeric: true, ootWarningDelta: 0.3 },
    ],
  },
  aspirin_325: {
    productId: 'aspirin_325',
    productName: 'Aspirin Delayed-Release Tablets USP',
    strength: '325 mg',
    monograph: 'USP Acetylsalicylic Acid Monograph',
    defaultBatchNo: 'ASA-2026-118B',
    tests: [
      { id: 'app', parameter: 'Appearance', methodRef: 'Visual QC-SOP-01', unit: '—', specMin: null, specMax: null, specText: 'White round biconvex tablets', measuredValue: null, measuredText: 'White round biconvex tablets', isNumeric: false },
      { id: 'id_ftir', parameter: 'Identification (FTIR Match)', methodRef: 'USP <197A>', unit: 'Cosine r', specMin: 0.95, specMax: 1.0, specText: '>= 0.950 vs USP RS', measuredValue: 0.989, measuredText: '0.989', isNumeric: true },
      { id: 'assay', parameter: 'HPLC Assay (% Label Claim)', methodRef: 'USP HPLC', unit: '%', specMin: 90.0, specMax: 110.0, specText: '90.0 - 110.0%', measuredValue: 98.4, measuredText: '98.4', isNumeric: true, ootWarningDelta: 2.0 },
      { id: 'free_sa', parameter: 'Free Salicylic Acid (Degradant)', methodRef: 'USP HPLC', unit: '% w/w', specMin: 0, specMax: 0.3, specText: 'NMT 0.30%', measuredValue: 0.14, measuredText: '0.14', isNumeric: true, ootWarningDelta: 0.05 },
      { id: 'diss_buf', parameter: 'Dissolution (Buffer Stage pH 6.8)', methodRef: 'USP <711>', unit: '%', specMin: 80.0, specMax: 105.0, specText: 'NLT 80.0%', measuredValue: 91.5, measuredText: '91.5', isNumeric: true, ootWarningDelta: 3.0 },
      { id: 'kf', parameter: 'Loss on Drying', methodRef: 'USP <731>', unit: '%', specMin: 0, specMax: 0.5, specText: 'NMT 0.50%', measuredValue: 0.22, measuredText: '0.22', isNumeric: true, ootWarningDelta: 0.08 },
    ],
  },
  ibuprofen_400: {
    productId: 'ibuprofen_400',
    productName: 'Ibuprofen Film-Coated Tablets USP',
    strength: '400 mg',
    monograph: 'USP Ibuprofen Tablets',
    defaultBatchNo: 'IBU-2026-072C',
    tests: [
      { id: 'app', parameter: 'Appearance', methodRef: 'Visual QC-SOP-01', unit: '—', specMin: null, specMax: null, specText: 'Orange film-coated oval tablets', measuredValue: null, measuredText: 'Orange film-coated oval tablets', isNumeric: false },
      { id: 'id_hplc', parameter: 'Identification (HPLC RT Match)', methodRef: 'USP <621>', unit: '% RT diff', specMin: 0, specMax: 2.0, specText: 'RT diff <= 2.0%', measuredValue: 0.35, measuredText: '0.35', isNumeric: true },
      { id: 'assay', parameter: 'HPLC Assay (% Label Claim)', methodRef: 'USP <621>', unit: '%', specMin: 90.0, specMax: 110.0, specText: '90.0 - 110.0%', measuredValue: 101.2, measuredText: '101.2', isNumeric: true, ootWarningDelta: 2.0 },
      { id: 'diss', parameter: 'Dissolution (60 min, pH 7.2)', methodRef: 'USP <711>', unit: '%', specMin: 80.0, specMax: 105.0, specText: 'NLT 80.0%', measuredValue: 96.0, measuredText: '96.0', isNumeric: true, ootWarningDelta: 3.0 },
      { id: 'imp_c', parameter: 'Ibuprofen Related Compound C', methodRef: 'USP HPLC', unit: '%', specMin: 0, specMax: 0.25, specText: 'NMT 0.25%', measuredValue: 0.06, measuredText: '0.06', isNumeric: true, ootWarningDelta: 0.05 },
      { id: 'kf', parameter: 'Water by Karl Fischer', methodRef: 'USP <921>', unit: '%', specMin: 0, specMax: 1.0, specText: 'NMT 1.00%', measuredValue: 0.41, measuredText: '0.41', isNumeric: true, ootWarningDelta: 0.15 },
    ],
  },
  metformin_500: {
    productId: 'metformin_500',
    productName: 'Metformin HCl Tablets USP',
    strength: '500 mg',
    monograph: 'USP Metformin Hydrochloride Tablets',
    defaultBatchNo: 'MET-2026-205D',
    tests: [
      { id: 'app', parameter: 'Appearance', methodRef: 'Visual QC-SOP-01', unit: '—', specMin: null, specMax: null, specText: 'White film-coated round tablets', measuredValue: null, measuredText: 'White film-coated round tablets', isNumeric: false },
      { id: 'id_ftir', parameter: 'Identification (FTIR Match)', methodRef: 'USP <197K>', unit: 'Cosine r', specMin: 0.95, specMax: 1.0, specText: '>= 0.950', measuredValue: 0.991, measuredText: '0.991', isNumeric: true },
      { id: 'assay', parameter: 'UV/HPLC Assay (% Label Claim)', methodRef: 'USP <621>', unit: '%', specMin: 95.0, specMax: 105.0, specText: '95.0 - 105.0%', measuredValue: 99.1, measuredText: '99.1', isNumeric: true, ootWarningDelta: 1.2 },
      { id: 'diss', parameter: 'Dissolution (45 min, pH 6.8)', methodRef: 'USP <711>', unit: '%', specMin: 70.0, specMax: 105.0, specText: 'NLT 70.0%', measuredValue: 89.4, measuredText: '89.4', isNumeric: true, ootWarningDelta: 3.0 },
      { id: 'imp_dcy', parameter: 'Cyanoguanidine Impurity', methodRef: 'HPLC-IMP-09', unit: '%', specMin: 0, specMax: 0.02, specText: 'NMT 0.020%', measuredValue: 0.008, measuredText: '0.008', isNumeric: true, ootWarningDelta: 0.004 },
      { id: 'lod', parameter: 'Loss on Drying (105 C)', methodRef: 'USP <731>', unit: '%', specMin: 0, specMax: 0.5, specText: 'NMT 0.50%', measuredValue: 0.19, measuredText: '0.19', isNumeric: true, ootWarningDelta: 0.08 },
    ],
  },
  amoxicillin_500: {
    productId: 'amoxicillin_500',
    productName: 'Amoxicillin Capsules USP',
    strength: '500 mg',
    monograph: 'USP Amoxicillin Capsules',
    defaultBatchNo: 'AMX-2026-309E',
    tests: [
      { id: 'app', parameter: 'Appearance', methodRef: 'Visual QC-SOP-01', unit: '—', specMin: null, specMax: null, specText: 'Size 0 hard gelatin capsules, yellow/maroon', measuredValue: null, measuredText: 'Size 0 hard gelatin capsules, yellow/maroon', isNumeric: false },
      { id: 'id_hplc', parameter: 'Identification (HPLC Peak Match)', methodRef: 'USP <621>', unit: '% RT diff', specMin: 0, specMax: 1.5, specText: 'RT diff <= 1.5%', measuredValue: 0.22, measuredText: '0.22', isNumeric: true },
      { id: 'assay', parameter: 'HPLC Assay (as Anhydrous)', methodRef: 'USP <621>', unit: '%', specMin: 90.0, specMax: 120.0, specText: '90.0 - 120.0%', measuredValue: 102.5, measuredText: '102.5', isNumeric: true, ootWarningDelta: 2.5 },
      { id: 'diss', parameter: 'Dissolution (60 min, Water)', methodRef: 'USP <711> App I', unit: '%', specMin: 80.0, specMax: 105.0, specText: 'NLT 80.0%', measuredValue: 93.8, measuredText: '93.8', isNumeric: true, ootWarningDelta: 3.0 },
      { id: 'kf', parameter: 'Water Content (Karl Fischer)', methodRef: 'USP <921>', unit: '%', specMin: 0, specMax: 14.5, specText: 'NMT 14.5%', measuredValue: 12.1, measuredText: '12.1', isNumeric: true, ootWarningDelta: 0.8 },
    ],
  },
};

export interface EvaluatedQcRow extends QcTestItem {
  status: 'PASS' | 'OOT' | 'OOS';
  deviationNote: string;
}

export interface AuditLogEntry {
  timestamp: string;
  analyst: string;
  parameter: string;
  oldValue: string;
  newValue: string;
  reason: string;
}

export function evaluateQcBatch(tests: readonly QcTestItem[]): {
  rows: EvaluatedQcRow[];
  batchDisposition: 'RELEASED (PASS)' | 'APPROVED WITH OOT WATCH' | 'QUARANTINE (OOS DEVIATION)';
  passCount: number;
  ootCount: number;
  oosCount: number;
} {
  let passCount = 0;
  let ootCount = 0;
  let oosCount = 0;

  const rows: EvaluatedQcRow[] = tests.map((t) => {
    if (!t.isNumeric || t.measuredValue === null || !Number.isFinite(t.measuredValue)) {
      const hasFailKeyword =
        !/defect-free/i.test(t.measuredText) &&
        /\b(fail|failed|defect|defective|discolor|discolored|reject|rejected|cracked)\b/i.test(
          t.measuredText
        );
      const status: EvaluatedQcRow['status'] = hasFailKeyword ? 'OOS' : 'PASS';
      if (status === 'OOS') oosCount++;
      else passCount++;
      return {
        ...t,
        status,
        deviationNote: status === 'OOS' ? 'Visual/qualitative specification failure — initiate OOS' : 'Meets specification',
      };
    }

    const v = t.measuredValue;
    const minFail = t.specMin !== null && v < t.specMin;
    const maxFail = t.specMax !== null && v > t.specMax;
    if (minFail || maxFail) {
      oosCount++;
      return {
        ...t,
        status: 'OOS',
        deviationNote: `Out-of-Specification (${v} outside ${t.specText}). Quarantine batch & initiate Phase I/II OOS investigation per FDA Guidance.`,
      };
    }

    const delta = t.ootWarningDelta ?? 0;
    const nearMin = t.specMin !== null && delta > 0 && v - t.specMin <= delta;
    const nearMax = t.specMax !== null && delta > 0 && t.specMax - v <= delta;
    if (nearMin || nearMax) {
      ootCount++;
      return {
        ...t,
        status: 'OOT',
        deviationNote: `Out-of-Trend alert: within ${delta} ${t.unit} of spec boundary. Review control chart.`,
      };
    }

    passCount++;
    return { ...t, status: 'PASS', deviationNote: 'Conforms' };
  });

  const batchDisposition =
    oosCount > 0
      ? 'QUARANTINE (OOS DEVIATION)'
      : ootCount > 0
      ? 'APPROVED WITH OOT WATCH'
      : 'RELEASED (PASS)';

  return { rows, batchDisposition, passCount, ootCount, oosCount };
}

export function buildCoaMarkdown(params: {
  productName: string;
  strength: string;
  monograph: string;
  batchNo: string;
  analyst: string;
  reviewer: string;
  reportDate: string;
  rows: readonly EvaluatedQcRow[];
  disposition: string;
  capaSummary: string;
  auditLog: readonly AuditLogEntry[];
}): string {
  const lines = [
    `# CERTIFICATE OF ANALYSIS (GMP / GLP SIMULATED QC REPORT)`,
    ``,
    `- **Product:** ${params.productName} (${params.strength})`,
    `- **Batch / Lot Number:** ${params.batchNo}`,
    `- **Compendial Reference:** ${params.monograph}`,
    `- **Analysis Date:** ${params.reportDate}`,
    `- **Analyst:** ${params.analyst} | **QA/QC Reviewer:** ${params.reviewer}`,
    `- **Final Disposition:** **${params.disposition}**`,
    ``,
    `## Analytical Test Results`,
    `| Parameter | Method | Specification | Result | Status |`,
    `|---|---|---|---|---|`,
    ...params.rows.map(
      (r) =>
        `| ${r.parameter} | ${r.methodRef} | ${r.specText} | ${r.isNumeric && r.measuredValue !== null ? `${r.measuredValue} ${r.unit}` : r.measuredText} | ${r.status} |`
    ),
    ``,
  ];

  const oosRows = params.rows.filter((r) => r.status !== 'PASS');
  if (oosRows.length > 0) {
    lines.push(`## Deviation & CAPA Summary`);
    for (const r of oosRows) {
      lines.push(`- **${r.parameter} (${r.status}):** ${r.deviationNote}`);
    }
    if (params.capaSummary.trim()) {
      lines.push(`- **CAPA Plan:** ${params.capaSummary.trim()}`);
    }
    lines.push('');
  }

  lines.push(`## ALCOA+ Data Integrity Audit Trail`);
  if (params.auditLog.length === 0) {
    lines.push(`- No manual edits recorded during session.`);
  } else {
    for (const a of params.auditLog) {
      lines.push(`- [${a.timestamp}] ${a.analyst}: ${a.parameter} changed (${a.oldValue} -> ${a.newValue}) | Reason: ${a.reason}`);
    }
  }

  return lines.join('\n');
}
