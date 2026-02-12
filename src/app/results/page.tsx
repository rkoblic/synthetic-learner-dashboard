"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScoreDisplay } from "@/components/score-display";
import { fetchResults } from "@/lib/api";
import type { EvaluationSummary } from "@/lib/types";

export default function ResultsPage() {
  const [results, setResults] = useState<EvaluationSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchResults()
      .then((r) => setResults(r))
      .catch((err) => setError(err.message || "Failed to load results"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="rounded-lg border border-red-200 bg-red-50 px-6 py-4 dark:border-red-800 dark:bg-red-950 max-w-md text-center">
          <p className="text-sm font-medium text-red-700 dark:text-red-300 mb-1">
            Failed to connect to the API
          </p>
          <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Past Evaluations</h1>
        <p className="text-muted-foreground mt-1">
          Browse all completed evaluation reports.
        </p>
      </div>

      {results.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-muted-foreground mb-4">
              No evaluations yet. Run one from the Launch page.
            </p>
            <Button asChild>
              <Link href="/">Launch Evaluation</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {results.map((result) => {
            const date = new Date(result.created_at);
            const dateStr = date.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            });

            return (
              <Link key={result.id} href={`/results/${result.id}`}>
                <Card className="cursor-pointer transition-all hover:shadow-md hover:border-primary/20">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between text-base">
                      {result.persona_name}
                      <ScoreDisplay score={result.avg_score} />
                    </CardTitle>
                    <CardDescription>{dateStr}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex flex-wrap gap-1">
                      {result.objectives.map((obj) => (
                        <Badge key={obj} variant="outline" className="text-[10px]">
                          {obj.replace(/_/g, " ")}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>{result.total_turns} turns</span>
                      <span>{result.stopped_reason}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
