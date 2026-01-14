'use client';

import { useState } from 'react';
import { InputData, ProcessingResults } from '../types';
import { processManuscript } from '../processing';
import Dashboard from '../components/Dashboard';
import DetailedReport from '../components/DetailedReport';
import CSVExport from '../components/CSVExport';
import RevisionHotspots from '../components/RevisionHotspots';

export default function Home() {
  const [manuscriptText, setManuscriptText] = useState('');
  const [metadataJson, setMetadataJson] = useState('');
  const [results, setResults] = useState<ProcessingResults | null>(null);
  const [error, setError] = useState<string | null>(null);

  const validateMetadata = (metadata: any, totalChapters: number): string | null => {
    if (!metadata.title || typeof metadata.title !== 'string') return 'Title is required and must be a string';
    if (!metadata.protagonist_soul_name || typeof metadata.protagonist_soul_name !== 'string') return 'Protagonist soul name is required';
    if (!metadata.historical_incarnations || !Array.isArray(metadata.historical_incarnations)) return 'Historical incarnations must be an array';
    for (const inc of metadata.historical_incarnations) {
      if (!inc.name || !inc.chapters || !Array.isArray(inc.chapters) || !inc.core_flaw || !inc.death_trigger || !inc.lesson_failed) {
        return `Incarnation ${inc.name || 'unknown'} missing required fields`;
      }
      for (const ch of inc.chapters) {
        if (typeof ch !== 'number' || ch < 1 || ch > totalChapters) {
          return `Incarnation ${inc.name} references invalid chapter: ${ch}. (Manuscript has ${totalChapters} chapters detected)`;
        }
      }
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const metadata = JSON.parse(metadataJson);
      
      // Preliminary chapter split to validate metadata against
      const chapters = manuscriptText.split(/\bChapter\s+\d+/i).slice(1);
      const totalChapters = chapters.length;

      const validationError = validateMetadata(metadata, totalChapters);
      if (validationError) {
        setError(validationError);
        return;
      }
      const input: InputData = {
        manuscript_text: manuscriptText,
        incarnation_metadata: metadata,
      };
      const processedResults = processManuscript(input);
      setResults(processedResults);
    } catch (err) {
      setError('Invalid JSON in metadata');
    }
  };

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8">Reincarnation Arc Validator</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Manuscript Text</label>
          <textarea
            value={manuscriptText}
            onChange={(e) => setManuscriptText(e.target.value)}
            className="w-full h-64 p-2 border rounded"
            placeholder="Paste your manuscript text here..."
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Incarnation Metadata (JSON)</label>
          <textarea
            value={metadataJson}
            onChange={(e) => setMetadataJson(e.target.value)}
            className="w-full h-64 p-2 border rounded font-mono text-sm"
            placeholder='{"title": "...", "protagonist_soul_name": "...", "historical_incarnations": [...]}'
            required
          />
        </div>
        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
          Validate Arc
        </button>
      </form>
      {error && <p className="text-red-500 mt-4">{error}</p>}
      {results && (
        <div className="mt-8 space-y-8">
          <Dashboard results={results} />
          <DetailedReport results={results} />
          <CSVExport results={results} />
          <RevisionHotspots results={results} />
        </div>
      )}
    </main>
  );
}
