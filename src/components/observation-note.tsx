import { Badge } from "@/components/ui/badge";
import type { ObservationData } from "@/lib/types";

interface ObservationNoteProps {
  observation: ObservationData;
}

export function ObservationNote({ observation }: ObservationNoteProps) {
  const indicators = [
    { label: "Scaffolding", active: observation.detected_scaffolding },
    { label: "Misconception", active: observation.detected_misconception_response },
    { label: "Probing Q", active: observation.asked_probing_question },
    { label: "Direct Answer", active: observation.gave_direct_answer },
    { label: "Emotion", active: observation.acknowledged_emotion },
  ];

  return (
    <div className="mx-auto max-w-[90%] rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 dark:border-amber-800 dark:bg-amber-950">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs font-semibold text-amber-700 dark:text-amber-300">
          Agent Observation — Turn {observation.turn}
        </span>
      </div>
      <p className="text-xs text-amber-900 leading-relaxed dark:text-amber-100">
        {observation.notes}
      </p>
      <div className="flex flex-wrap gap-1 mt-2">
        {indicators.map(({ label, active }) => (
          <Badge
            key={label}
            variant={active ? "default" : "outline"}
            className="text-[10px] py-0"
          >
            {active ? "+" : "-"} {label}
          </Badge>
        ))}
      </div>
    </div>
  );
}
