import { useMemo } from 'react';
import { ProcessingResults } from '../types';

interface DetailedReportProps {
  results: ProcessingResults;
}

export default function DetailedReport({ results }: DetailedReportProps) {
  const markdown = useMemo(() => {
    let md = `# Reincarnation Arc Validation Report\n\n`;

    md += `## Phase 1: Flaw-to-Defense Mapping\n\n`;
    Object.entries(results.phase1).forEach(([inc, data]) => {
      md += `### ${inc}\n`;
      md += `- **Previous Death**: ${data.previous_death}\n`;
      md += `- **Psychological Consequence**: ${data.psychological_consequence}\n`;
      md += `- **Current Flaw Manifestation**: ${data.current_flaw_manifestation.prose_pattern} in ${data.current_flaw_manifestation.core_scene}, tone: ${data.current_flaw_manifestation.emotional_tone}\n`;
      md += `- **Connection Strength**: ${data.connection_strength}\n`;
      if (data.flag_if_weak) md += `- **Flag**: ${data.flag_if_weak}\n`;
      if (data.suggested_revision) md += `- **Suggestion**: ${data.suggested_revision}\n\n`;
    });

    md += `## Phase 2: Overcorrection Detector\n\n`;
    Object.entries(results.phase2).forEach(([cascade, data]) => {
      md += `### ${cascade}\n`;
      md += `- **${data.incarnation_1} Failure**: ${data.incarnation_1_failure}\n`;
      md += `- **Overcorrection Toward**: ${data.overcorrection_toward}\n`;
      md += `- **${data.incarnation_2} Flaw Created**: ${data.incarnation_2_flaw_created}\n`;
      md += `- **Logic Strength**: ${data.logic_strength}\n`;
      md += `- **Narrative Momentum**: ${data.narrative_momentum}\n\n`;
    });

    md += `## Phase 3: Agency Moment Locator\n\n`;
    Object.entries(results.phase3).forEach(([inc, data]) => {
      md += `### ${inc}\n`;
      md += `- **Chapters**: ${data.chapters.join(', ')}\n`;
      md += `- **Agency Frequency**: ${data.agency_frequency}\n`;
      md += `- **Accumulation Pattern**: ${data.accumulation_pattern}\n`;
      if (data.flags.length > 0) md += `- **Flags**: ${data.flags.join(', ')}\n`;
      md += `- **Agency Moments**: ${data.agency_moments.length} found\n\n`;
    });

    md += `## Phase 4: Thematic Escalation Auditor\n\n`;
    md += `### Escalation Scorecard\n\n`;
    results.phase4.escalation_scorecard.forEach(score => {
      md += `- **${score.incarnation}** (${score.chapters}): Avg length ${score.avg_chapter_length}, Death intensity ${score.death_intensity}, Question: ${score.philosophical_question}, Stakes: ${score.cumulative_stakes}\n`;
    });
    md += `\n### Escalation Index\n`;
    md += `- Length: ${results.phase4.escalation_index.length_progression}\n`;
    md += `- Intensity: ${results.phase4.escalation_index.intensity_progression}\n`;
    md += `- Depth: ${results.phase4.escalation_index.philosophical_depth}\n`;
    md += `- Anthology Fatigue: ${results.phase4.anthology_fatigue_alert}\n`;
    md += `- Recommendation: ${results.phase4.recommendation}\n\n`;

    md += `## Revision Hotspots\n\n`;
    results.hotspots.forEach(hotspot => {
      md += `- **${hotspot.priority}**: ${hotspot.incarnation} Ch.${hotspot.chapter} - ${hotspot.problem}. Suggestion: ${hotspot.suggestion}. Example: ${hotspot.example_revision}\n`;
    });

    return md;
  }, [results]);

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Detailed Report</h2>
      <pre className="whitespace-pre-wrap bg-gray-100 p-4 rounded">{markdown}</pre>
    </div>
  );
}
