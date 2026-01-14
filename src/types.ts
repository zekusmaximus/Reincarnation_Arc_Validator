export interface IncarnationMetadata {
  title: string;
  protagonist_soul_name: string;
  frame_narrative_chapters?: {
    opening: string;
    closing: string;
  };
  historical_incarnations: HistoricalIncarnation[];
}

export interface HistoricalIncarnation {
  name: string;
  culture?: string;
  chapters: number[];
  core_flaw: string;
  death_trigger: string;
  lesson_failed: string;
  psychological_consequence?: string;
  soul_memory_moment?: string;
}

export interface InputData {
  manuscript_text: string;
  incarnation_metadata: IncarnationMetadata;
}

// Processing outputs

export interface Phase1Output {
  [incarnation: string]: {
    previous_death: string;
    psychological_consequence: string;
    current_flaw_manifestation: {
      prose_pattern: string;
      core_scene: string;
      emotional_tone: string;
    };
    connection_strength: 'STRONG' | 'MODERATE' | 'WEAK';
    flag_if_weak: string;
    suggested_revision: string;
  };
}

export interface Phase2Output {
  [cascade: string]: {
    incarnation_1: string;
    incarnation_1_failure: string;
    overcorrection_toward: string;
    incarnation_2: string;
    incarnation_2_flaw_created: string;
    logic_strength: 'AIRTIGHT' | 'COHERENT' | 'TENUOUS';
    narrative_momentum: string;
  };
}

export interface AgencyMoment {
  chapter: number;
  paragraph: string;
  description: string;
  type: 'Recognition' | 'Resistance' | 'Wisdom';
  evidence: string;
  efficacy: 'Yes' | 'No' | 'Partial';
}

export interface Phase3Output {
  [incarnation: string]: {
    name: string;
    chapters: number[];
    agency_moments: AgencyMoment[];
    agency_frequency: string;
    accumulation_pattern: 'Yes' | 'No';
    flags: string[];
  };
}

export interface EscalationScorecard {
  incarnation: string;
  chapters: string;
  avg_chapter_length: number;
  death_intensity: 'MODERATE' | 'HIGH' | 'VERY HIGH';
  philosophical_question: string;
  cumulative_stakes: string;
}

export interface Phase4Output {
  escalation_scorecard: EscalationScorecard[];
  escalation_index: {
    length_progression: 'INCREASING' | 'FLAT' | 'DECLINING';
    intensity_progression: 'INCREASING' | 'FLAT' | 'DECLINING';
    philosophical_depth: 'INCREASING' | 'FLAT' | 'DECLINING';
  };
  anthology_fatigue_alert: string;
  recommendation: string;
}

export interface RevisionHotspot {
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  incarnation: string;
  chapter: number;
  problem: string;
  suggestion: string;
  example_revision: string;
}

export interface ProcessingResults {
  phase1: Phase1Output;
  phase2: Phase2Output;
  phase3: Phase3Output;
  phase4: Phase4Output;
  hotspots: RevisionHotspot[];
}