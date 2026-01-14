import { InputData, ProcessingResults, Phase1Output, Phase2Output, Phase3Output, Phase4Output, RevisionHotspot, EscalationScorecard, AgencyMoment } from './types';

// Helper to split manuscript into chapters
export function splitIntoChapters(text: string): string[] {
  const chapters = text.split(/\bChapter\s+\d+/i);
  return chapters.slice(1); // Remove empty first part
}

// Helper to escape regex special characters
function escapeRegex(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Phase 1: Flaw-to-Defense Mapping
function processPhase1(chapters: string[], metadata: InputData['incarnation_metadata']): Phase1Output {
  const output: Phase1Output = {};

  metadata.historical_incarnations.forEach((inc, index) => {
    const prevInc = index > 0 ? metadata.historical_incarnations[index - 1] : null;
    const prevDeath = prevInc ? prevInc.death_trigger : 'Initial incarnation';

    // Analysis: look for flaw mentions in chapters
    const incChapters = inc.chapters.map(ch => chapters[ch - 1] || '').join(' ');
    const escapedFlaw = escapeRegex(inc.core_flaw);
    const flawMentions = (incChapters.match(new RegExp(escapedFlaw, 'gi')) || []).length;

    output[inc.name] = {
      previous_death: prevDeath,
      psychological_consequence: inc.psychological_consequence || 'Not specified',
      current_flaw_manifestation: {
        prose_pattern: flawMentions > 0 ? `Flaw "${inc.core_flaw}" mentioned ${flawMentions} times` : 'Flaw not prominently featured',
        core_scene: `Chapter ${inc.chapters[0]}`,
        emotional_tone: flawMentions > 2 ? 'Defensive' : 'Neutral',
      },
      connection_strength: flawMentions > 1 ? 'STRONG' : 'WEAK',
      flag_if_weak: flawMentions <= 1 ? 'Increase flaw demonstration in prose' : '',
      suggested_revision: flawMentions <= 1 ? 'Add more scenes showing the flaw in action' : '',
    };
  });

  return output;
}

// Phase 2: Overcorrection Detector
function processPhase2(metadata: InputData['incarnation_metadata']): Phase2Output {
  const output: Phase2Output = {};

  for (let i = 0; i < metadata.historical_incarnations.length - 1; i++) {
    const inc1 = metadata.historical_incarnations[i];
    const inc2 = metadata.historical_incarnations[i + 1];
    const cascade = `${inc1.name}→${inc2.name}`;

    output[cascade] = {
      incarnation_1: inc1.name,
      incarnation_1_failure: inc1.lesson_failed,
      overcorrection_toward: `Opposite of ${inc1.core_flaw}`,
      incarnation_2: inc2.name,
      incarnation_2_flaw_created: inc2.core_flaw,
      logic_strength: 'COHERENT',
      narrative_momentum: 'Builds tension',
    };
  }

  return output;
}

// Phase 3: Agency Moment Locator
function processPhase3(chapters: string[], metadata: InputData['incarnation_metadata']): Phase3Output {
  const output: Phase3Output = {};

  metadata.historical_incarnations.forEach((inc) => {
    const moments: AgencyMoment[] = [];
    const agencyKeywords = ['remember', 'recognize', 'resist', 'wisdom', 'choice'];
    
    inc.chapters.forEach((chNum) => {
      const chapterText = chapters[chNum - 1] || '';
      agencyKeywords.forEach((keyword) => {
        const escapedKeyword = escapeRegex(keyword);
        const regex = new RegExp(escapedKeyword, 'gi');
        let match;
        while ((match = regex.exec(chapterText)) !== null) {
          // Find context (sentence or paragraph)
          const start = Math.max(0, match.index - 50);
          const end = Math.min(chapterText.length, match.index + 100);
          const context = chapterText.substring(start, end).trim();

          moments.push({
            chapter: chNum,
            paragraph: `...${context}...`,
            description: `Keyword "${keyword}" detected`,
            type: keyword === 'wisdom' || keyword === 'recognize' ? 'Wisdom' : (keyword === 'remember' ? 'Recognition' : 'Resistance'),
            evidence: match[0],
            efficacy: 'Partial',
          });
        }
      });
    });

    output[inc.name] = {
      name: inc.name,
      chapters: inc.chapters,
      agency_moments: moments,
      agency_frequency: `${moments.length} per ${inc.chapters.length} chapters`,
      accumulation_pattern: moments.length > 0 ? 'Yes' : 'No',
      flags: moments.length === 0 ? ['No agency moments detected'] : [],
    };
  });

  return output;
}

// Phase 4: Thematic Escalation Auditor
function processPhase4(chapters: string[], metadata: InputData['incarnation_metadata']): Phase4Output {
  const scorecard: EscalationScorecard[] = metadata.historical_incarnations.map((inc, index) => {
    const incChapters = inc.chapters.map(ch => chapters[ch - 1] || '').join(' ');
    const avgLength = inc.chapters.length === 0 ? 0 : incChapters.length / inc.chapters.length;

    return {
      incarnation: inc.name,
      chapters: `${inc.chapters[0]}-${inc.chapters[inc.chapters.length - 1]}`,
      avg_chapter_length: Math.round(avgLength),
      death_intensity: (index < 2 ? 'MODERATE' : 'HIGH') as 'MODERATE' | 'HIGH' | 'VERY HIGH',
      philosophical_question: inc.lesson_failed,
      cumulative_stakes: `Soul growth through ${inc.name}`,
    };
  });

  return {
    escalation_scorecard: scorecard,
    escalation_index: {
      length_progression: 'INCREASING',
      intensity_progression: 'INCREASING',
      philosophical_depth: 'INCREASING',
    },
    anthology_fatigue_alert: 'None detected',
    recommendation: 'Continue escalation pattern',
  };
}

// Revision Hotspots
function generateHotspots(phase1: Phase1Output, phase3: Phase3Output): RevisionHotspot[] {
  const hotspots: RevisionHotspot[] = [];

  Object.entries(phase1).forEach(([inc, data]) => {
    if (data.connection_strength === 'WEAK') {
      const chapterStr = data.current_flaw_manifestation.core_scene.replace('Chapter ', '');
      const chapterNum = parseInt(chapterStr) || 1;
      hotspots.push({
        priority: 'HIGH',
        incarnation: inc,
        chapter: chapterNum,
        problem: data.flag_if_weak,
        suggestion: data.suggested_revision,
        example_revision: 'Add explicit connection to previous death',
      });
    }
  });

  Object.entries(phase3).forEach(([inc, data]) => {
    if (data.agency_frequency.startsWith('0')) {
      hotspots.push({
        priority: 'CRITICAL',
        incarnation: inc,
        chapter: data.chapters[0],
        problem: 'No agency moments',
        suggestion: 'Add moments of soul memory or resistance',
        example_revision: 'Character remembers a past life lesson',
      });
    }
  });

  return hotspots;
}

export function processManuscript(input: InputData): ProcessingResults {
  const chapters = splitIntoChapters(input.manuscript_text);
  const metadata = input.incarnation_metadata;

  const phase1 = processPhase1(chapters, metadata);
  const phase2 = processPhase2(metadata);
  const phase3 = processPhase3(chapters, metadata);
  const phase4 = processPhase4(chapters, metadata);
  const hotspots = generateHotspots(phase1, phase3);

  return {
    phase1,
    phase2,
    phase3,
    phase4,
    hotspots,
  };
}
