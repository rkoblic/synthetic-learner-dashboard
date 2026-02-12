"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ScoreDisplay } from "@/components/score-display";
import { MessageBubble } from "@/components/message-bubble";
import type { EvaluationReport, ObjectiveScore } from "@/lib/types";

interface ReportPanelProps {
  report: EvaluationReport;
  resultId?: string;
  showConversation?: boolean;
}

function ScoreCard({ score }: { score: ObjectiveScore }) {
  const [expanded, setExpanded] = useState(false);
  const objectiveName = score.objective.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-base">
          {objectiveName}
          <ScoreDisplay score={score.score} size="lg" />
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground leading-relaxed">{score.summary}</p>
        {score.evidence.length > 0 && (
          <>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setExpanded(!expanded)}
              className="text-xs"
            >
              {expanded ? "Hide" : "Show"} evidence ({score.evidence.length})
            </Button>
            {expanded && (
              <ul className="space-y-1.5 text-xs text-muted-foreground">
                {score.evidence.map((e, i) => (
                  <li key={i} className="leading-snug">• {e}</li>
                ))}
              </ul>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}

export function ReportPanel({ report, resultId, showConversation = false }: ReportPanelProps) {
  const avgScore = report.scores.length > 0
    ? Math.round((report.scores.reduce((sum, s) => sum + s.score, 0) / report.scores.length) * 10) / 10
    : 0;

  const personaName = report.persona_used.split("—")[0].trim();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Evaluation Report</h2>
          <p className="text-sm text-muted-foreground">
            {personaName} — {report.total_turns} turns — {report.stopped_reason}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <ScoreDisplay score={avgScore} size="lg" />
          {resultId && (
            <Button variant="outline" size="sm" asChild>
              <Link href={`/results/${resultId}`}>View Full Report</Link>
            </Button>
          )}
        </div>
      </div>

      {/* Overall Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Overall Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed">{report.overall_summary}</p>
        </CardContent>
      </Card>

      {/* Scores */}
      {report.scores.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold mb-3">Scores</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {report.scores.map((s) => (
              <ScoreCard key={s.objective} score={s} />
            ))}
          </div>
        </div>
      )}

      {/* Recommendations */}
      {report.recommendations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
              {report.recommendations.map((rec, i) => (
                <li key={i} className="leading-relaxed">{rec}</li>
              ))}
            </ol>
          </CardContent>
        </Card>
      )}

      {/* Conversation replay */}
      {showConversation && report.conversation.length > 0 && (
        <>
          <Separator />
          <div>
            <h3 className="text-sm font-semibold mb-3">Conversation Log</h3>
            <div className="space-y-3">
              {report.conversation.map((msg, i) => (
                <MessageBubble
                  key={i}
                  role={msg.role as "learner" | "tutor"}
                  name={msg.role === "learner" ? personaName : "Tutor"}
                  turn={msg.turn_number}
                  content={msg.content}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
