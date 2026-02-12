export interface Persona {
  name: string;
  description: string;
  domain: string;
  knowledge_level: string;
  engagement_style: string;
  confidence: string;
  misconceptions: string[];
  prerequisite_gaps: string[];
}

export interface Objective {
  id: string;
  name: string;
  description: string;
  scoring: Record<string, string>;
}

export interface EvaluateRequest {
  persona: string;
  objectives: string[];
  max_turns: number;
  tutor_prompt?: string;
}

// SSE event types
export interface SSEEvent {
  type: string;
  data: Record<string, unknown>;
}

export interface EvalStartedData {
  persona: string;
  persona_description: string;
  objectives: string[];
  max_turns: number;
}

export interface AgentThinkingData {
  text: string;
}

export interface LearnerMessageData {
  turn: number;
  max_turns: number;
  message: string;
  intent: string;
  persona: string;
}

export interface TutorResponseData {
  turn: number;
  max_turns: number;
  message: string;
}

export interface ObservationData {
  turn: number;
  notes: string;
  detected_scaffolding: boolean;
  detected_misconception_response: boolean;
  asked_probing_question: boolean;
  gave_direct_answer: boolean;
  acknowledged_emotion: boolean;
}

export interface StrategyUpdateData {
  current_assessment: string;
  next_strategy: string;
}

export interface ResultData {
  id: string;
  report: EvaluationReport;
}

export interface ErrorData {
  error: string;
  traceback?: string;
}

// Results types
export interface EvaluationSummary {
  id: string;
  persona_name: string;
  objectives: string[];
  avg_score: number;
  total_turns: number;
  stopped_reason: string;
  created_at: string;
}

export interface EvaluationDetail {
  id: string;
  persona_name: string;
  objectives: string[];
  avg_score: number;
  total_turns: number;
  stopped_reason: string;
  created_at: string;
  report: EvaluationReport;
}

export interface EvaluationReport {
  persona_used: string;
  objectives_tested: string[];
  conversation: Message[];
  turn_observations: TurnObservation[];
  scores: ObjectiveScore[];
  overall_summary: string;
  recommendations: string[];
  total_turns: number;
  stopped_reason: string;
}

export interface Message {
  role: string;
  content: string;
  turn_number: number;
}

export interface TurnObservation {
  turn_number: number;
  tutor_message: string;
  detected_scaffolding: boolean;
  detected_misconception_response: boolean;
  asked_probing_question: boolean;
  gave_direct_answer: boolean;
  acknowledged_emotion: boolean;
  notes: string;
}

export interface ObjectiveScore {
  objective: string;
  score: number;
  evidence: string[];
  summary: string;
}
