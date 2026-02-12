"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { PersonaCard } from "@/components/persona-card";
import { ObjectiveCheckbox } from "@/components/objective-checkbox";
import { fetchPersonas, fetchObjectives } from "@/lib/api";
import type { Persona, Objective } from "@/lib/types";

export default function LaunchPage() {
  const router = useRouter();
  const [personas, setPersonas] = useState<Persona[]>([]);
  const [objectives, setObjectives] = useState<Objective[]>([]);
  const [selectedPersona, setSelectedPersona] = useState<string | null>(null);
  const [selectedObjectives, setSelectedObjectives] = useState<Set<string>>(new Set());
  const [maxTurns, setMaxTurns] = useState(8);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchPersonas(), fetchObjectives()]).then(
      ([p, o]) => {
        setPersonas(p);
        setObjectives(o);
        setLoading(false);
      }
    );
  }, []);

  const toggleObjective = (id: string, checked: boolean) => {
    setSelectedObjectives((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  const canRun = selectedPersona && selectedObjectives.size > 0;

  const handleRun = () => {
    if (!canRun) return;
    const params = new URLSearchParams({
      persona: selectedPersona,
      objectives: Array.from(selectedObjectives).join(","),
      max_turns: maxTurns.toString(),
    });
    router.push(`/live?${params.toString()}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Launch Evaluation</h1>
        <p className="text-muted-foreground mt-1">
          Choose a learner persona, select what to test, and run the evaluation.
        </p>
      </div>

      {/* Personas */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Select Persona</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {personas.map((p) => (
            <PersonaCard
              key={p.name}
              persona={p}
              selected={selectedPersona === p.name}
              onSelect={() => setSelectedPersona(p.name)}
            />
          ))}
        </div>
      </section>

      <Separator />

      {/* Objectives */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Select Objectives</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {objectives.map((o) => (
            <ObjectiveCheckbox
              key={o.id}
              objective={o}
              checked={selectedObjectives.has(o.id)}
              onCheckedChange={(checked) => toggleObjective(o.id, checked as boolean)}
            />
          ))}
        </div>
      </section>

      <Separator />

      {/* Max Turns */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Max Turns</h2>
        <div className="flex items-center gap-4 max-w-md">
          <Slider
            value={[maxTurns]}
            onValueChange={([v]) => setMaxTurns(v)}
            min={4}
            max={16}
            step={1}
            className="flex-1"
          />
          <span className="text-sm font-mono w-8 text-center">{maxTurns}</span>
        </div>
        <p className="text-xs text-muted-foreground">
          More turns allow deeper evaluation but cost more API calls.
        </p>
      </section>

      <Separator />

      {/* Run Button */}
      <Button
        size="lg"
        className="w-full text-base"
        disabled={!canRun}
        onClick={handleRun}
      >
        Run Evaluation
      </Button>
    </div>
  );
}
