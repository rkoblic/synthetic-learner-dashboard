import type {
  Persona,
  Objective,
  EvaluationSummary,
  EvaluationDetail,
} from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function fetchPersonas(): Promise<Persona[]> {
  const res = await fetch(`${API_URL}/personas`);
  if (!res.ok) throw new Error("Failed to fetch personas");
  return res.json();
}

export async function fetchObjectives(): Promise<Objective[]> {
  const res = await fetch(`${API_URL}/objectives`);
  if (!res.ok) throw new Error("Failed to fetch objectives");
  return res.json();
}

export async function fetchResults(): Promise<EvaluationSummary[]> {
  const res = await fetch(`${API_URL}/results`);
  if (!res.ok) throw new Error("Failed to fetch results");
  return res.json();
}

export async function fetchResult(id: string): Promise<EvaluationDetail> {
  const res = await fetch(`${API_URL}/results/${id}`);
  if (!res.ok) throw new Error("Evaluation not found");
  return res.json();
}

export { API_URL };
