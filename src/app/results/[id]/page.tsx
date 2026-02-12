"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ReportPanel } from "@/components/report-panel";
import { fetchResult } from "@/lib/api";
import type { EvaluationDetail } from "@/lib/types";

export default function ResultDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [result, setResult] = useState<EvaluationDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchResult(id)
      .then((r) => {
        setResult(r);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="space-y-4">
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 dark:border-red-800 dark:bg-red-950">
          <p className="text-sm text-red-700 dark:text-red-300">
            {error || "Evaluation not found"}
          </p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/results">Back to Results</Link>
        </Button>
      </div>
    );
  }

  const date = new Date(result.created_at);
  const dateStr = date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/results" className="hover:underline">
          Results
        </Link>
        <span>/</span>
        <span>{result.persona_name}</span>
      </div>

      <p className="text-sm text-muted-foreground">{dateStr}</p>

      <Separator />

      <ReportPanel report={result.report} showConversation />
    </div>
  );
}
