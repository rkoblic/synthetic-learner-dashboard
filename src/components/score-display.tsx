import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface ScoreDisplayProps {
  score: number;
  maxScore?: number;
  size?: "sm" | "lg";
}

export function ScoreDisplay({ score, maxScore = 5, size = "sm" }: ScoreDisplayProps) {
  const color =
    score >= 4
      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300"
      : score >= 3
        ? "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300"
        : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300";

  return (
    <Badge
      variant="secondary"
      className={cn(
        color,
        size === "lg" && "text-lg px-3 py-1"
      )}
    >
      {score}/{maxScore}
    </Badge>
  );
}
