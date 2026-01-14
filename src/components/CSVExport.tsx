import { useMemo } from 'react';
import { ProcessingResults } from '../types';
import Papa from 'papaparse';

interface CSVExportProps {
  results: ProcessingResults;
}

export default function CSVExport({ results }: CSVExportProps) {
  const csv = useMemo(() => {
    const data = Object.entries(results.phase1).map(([inc, phase1Data]) => {
      const phase3Data = results.phase3[inc];
      const escalation = results.phase4.escalation_scorecard.find(s => s.incarnation === inc);
      const overcorrection = Object.values(results.phase2).find(p2 => p2.incarnation_2 === inc);

      return {
        Incarnation: inc,
        Flaw: phase1Data.current_flaw_manifestation.prose_pattern,
        'Previous Death Trigger': phase1Data.previous_death,
        'Defense Strength': phase1Data.connection_strength,
        'Overcorrection Quality': overcorrection?.logic_strength || 'N/A',
        'Agency Count': phase3Data?.agency_moments.length || 0,
        'Escalation Score': escalation?.death_intensity || 'N/A',
      };
    });

    return Papa.unparse(data);
  }, [results]);

  const downloadCSV = () => {
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'reincarnation-arc-summary.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">CSV Export</h2>
      <button
        onClick={downloadCSV}
        className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
      >
        Download CSV Summary
      </button>
      <pre className="mt-4 bg-gray-100 p-4 rounded text-sm overflow-x-auto">{csv}</pre>
    </div>
  );
}
