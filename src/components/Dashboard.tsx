import { ProcessingResults } from '../types';

interface DashboardProps {
  results: ProcessingResults;
}

export default function Dashboard({ results }: DashboardProps) {
  const getColor = (strength: string) => {
    switch (strength) {
      case 'STRONG': return 'bg-green-500';
      case 'MODERATE': return 'bg-yellow-500';
      case 'WEAK': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const cascades = Object.entries(results.phase2);

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Flaw-Pipeline Flowchart</h2>
      <div className="flex items-center space-x-4 overflow-x-auto">
        {cascades.map(([cascade, data], index) => (
          <div key={cascade} className="flex items-center">
            <div className={`p-4 rounded-lg text-white text-center min-w-32 ${getColor(results.phase1[data.incarnation_1]?.connection_strength || 'WEAK')}`}>
              <div className="font-bold">{data.incarnation_1} Failure</div>
              <div className="text-sm">{data.incarnation_1_failure}</div>
            </div>
            <div className="mx-4 text-2xl">→</div>
            <div className={`p-4 rounded-lg text-white text-center min-w-32 ${getColor(results.phase1[data.incarnation_2]?.connection_strength || 'WEAK')}`}>
              <div className="font-bold">{data.incarnation_2} Defense</div>
              <div className="text-sm">{data.overcorrection_toward}</div>
            </div>
            {index < cascades.length - 1 && <div className="mx-4 text-2xl">→</div>}
          </div>
        ))}
      </div>
      <div className="mt-4 text-sm text-gray-600">
        <p>Green: Strong connection | Yellow: Moderate | Red: Weak</p>
        <p>Click boxes for details (expandable in future)</p>
      </div>
    </div>
  );
}