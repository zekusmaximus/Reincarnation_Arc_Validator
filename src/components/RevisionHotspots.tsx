import { ProcessingResults } from '../types';

interface RevisionHotspotsProps {
  results: ProcessingResults;
}

export default function RevisionHotspots({ results }: RevisionHotspotsProps) {
  const sortedHotspots = [...results.hotspots].sort((a, b) => {
    const priorityOrder = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Revision Hotspots</h2>
      <div className="space-y-4">
        {sortedHotspots.map((hotspot, index) => (
          <div key={index} className="border rounded p-4">
            <div className="flex items-center mb-2">
              <span className={`px-2 py-1 rounded text-white text-sm font-bold ${
                hotspot.priority === 'CRITICAL' ? 'bg-red-500' :
                hotspot.priority === 'HIGH' ? 'bg-orange-500' :
                hotspot.priority === 'MEDIUM' ? 'bg-yellow-500' : 'bg-blue-500'
              }`}>
                {hotspot.priority}
              </span>
              <span className="ml-4 font-semibold">{hotspot.incarnation} - Chapter {hotspot.chapter}</span>
            </div>
            <p className="mb-2"><strong>Problem:</strong> {hotspot.problem}</p>
            <p className="mb-2"><strong>Suggestion:</strong> {hotspot.suggestion}</p>
            <p><strong>Example Revision:</strong> {hotspot.example_revision}</p>
          </div>
        ))}
      </div>
    </div>
  );
}