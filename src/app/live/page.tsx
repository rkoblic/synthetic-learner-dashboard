"use client";

import { useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MessageBubble } from "@/components/message-bubble";
import { ObservationNote } from "@/components/observation-note";
import { ReportPanel } from "@/components/report-panel";
import { useEvaluationStream } from "@/lib/use-evaluation-stream";
import type {
  EvalStartedData,
  AgentThinkingData,
  LearnerMessageData,
  TutorResponseData,
  ObservationData,
  StrategyUpdateData,
  ResultData,
  ErrorData,
} from "@/lib/types";

function LiveContent() {
  const searchParams = useSearchParams();
  const { events, isStreaming, error, start } = useEvaluationStream();
  const scrollRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    const persona = searchParams.get("persona");
    const objectives = searchParams.get("objectives")?.split(",").filter(Boolean);
    const maxTurns = parseInt(searchParams.get("max_turns") || "8", 10);

    if (!persona || !objectives?.length) return;

    start({ persona, objectives, max_turns: maxTurns });
  }, [searchParams, start]);

  // Auto-scroll on new events
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [events]);

  const resultEvent = events.find((e) => e.type === "result");
  const resultData = resultEvent?.data as unknown as ResultData | undefined;

  // Derive current turn from events
  const lastTurnEvent = [...events]
    .reverse()
    .find((e) => e.type === "learner_message" || e.type === "tutor_response");
  const currentTurn = lastTurnEvent
    ? (lastTurnEvent.data as { turn: number }).turn
    : 0;
  const maxTurns = lastTurnEvent
    ? (lastTurnEvent.data as { max_turns: number }).max_turns
    : parseInt(searchParams.get("max_turns") || "8", 10);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Live Evaluation</h1>
          <p className="text-sm text-muted-foreground">
            {searchParams.get("persona")} — Turn {currentTurn}/{maxTurns}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {isStreaming && (
            <Badge variant="secondary" className="gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Streaming
            </Badge>
          )}
          {!isStreaming && resultData && (
            <Badge variant="secondary">Complete</Badge>
          )}
          {error && (
            <Badge variant="destructive">Error</Badge>
          )}
        </div>
      </div>

      <Separator />

      {/* Event stream */}
      <div
        ref={scrollRef}
        className="space-y-3 overflow-y-auto max-h-[60vh] pr-2"
      >
        {events.map((event, i) => {
          switch (event.type) {
            case "eval_started": {
              const d = event.data as unknown as EvalStartedData;
              return (
                <div key={i} className="text-center text-xs text-muted-foreground py-2">
                  Evaluation started — {d.persona} — {d.objectives.join(", ")}
                </div>
              );
            }

            case "agent_thinking": {
              const d = event.data as unknown as AgentThinkingData;
              return (
                <div key={i} className="text-center">
                  <p className="text-xs text-muted-foreground italic max-w-lg mx-auto">
                    {d.text}
                  </p>
                </div>
              );
            }

            case "learner_message": {
              const d = event.data as unknown as LearnerMessageData;
              return (
                <MessageBubble
                  key={i}
                  role="learner"
                  name={d.persona}
                  turn={d.turn}
                  content={d.message}
                  intent={d.intent}
                />
              );
            }

            case "tutor_response": {
              const d = event.data as unknown as TutorResponseData;
              return (
                <MessageBubble
                  key={i}
                  role="tutor"
                  name="Tutor"
                  turn={d.turn}
                  content={d.message}
                />
              );
            }

            case "observation": {
              const d = event.data as unknown as ObservationData;
              return <ObservationNote key={i} observation={d} />;
            }

            case "strategy_update": {
              const d = event.data as unknown as StrategyUpdateData;
              return (
                <div key={i} className="mx-auto max-w-[90%] rounded-lg border-2 border-amber-400 bg-amber-50/50 px-4 py-3 dark:bg-amber-950/50">
                  <p className="text-xs font-semibold text-amber-700 dark:text-amber-300 mb-1">
                    Strategy Pivot
                  </p>
                  <p className="text-xs text-amber-900 dark:text-amber-100">
                    <span className="font-medium">Assessment:</span> {d.current_assessment}
                  </p>
                  <p className="text-xs text-amber-900 dark:text-amber-100 mt-1">
                    <span className="font-medium">Next:</span> {d.next_strategy}
                  </p>
                </div>
              );
            }

            case "eval_complete":
            case "max_turns_reached":
              return (
                <div key={i} className="text-center text-xs text-muted-foreground py-2">
                  {event.type === "eval_complete"
                    ? "Evaluation complete — generating report..."
                    : "Max turns reached — forcing conclusion..."}
                </div>
              );

            case "error": {
              const d = event.data as unknown as ErrorData;
              return (
                <div key={i} className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 dark:border-red-800 dark:bg-red-950">
                  <p className="text-sm font-medium text-red-700 dark:text-red-300">Error</p>
                  <p className="text-xs text-red-600 dark:text-red-400">{d.error}</p>
                </div>
              );
            }

            case "result":
              return null; // Rendered separately below

            default:
              return null;
          }
        })}

        {isStreaming && (
          <div className="flex justify-center py-4">
            <div className="flex gap-1">
              <span className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:0ms]" />
              <span className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:150ms]" />
              <span className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:300ms]" />
            </div>
          </div>
        )}
      </div>

      {/* Final report */}
      {resultData && (
        <>
          <Separator />
          <ReportPanel
            report={resultData.report}
            resultId={resultData.id}
          />
        </>
      )}

      {/* Error display */}
      {error && !events.some((e) => e.type === "error") && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 dark:border-red-800 dark:bg-red-950">
          <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
        </div>
      )}
    </div>
  );
}

export default function LivePage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[60vh]">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      }
    >
      <LiveContent />
    </Suspense>
  );
}
