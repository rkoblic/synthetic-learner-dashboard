import { cn } from "@/lib/utils";

interface MessageBubbleProps {
  role: "learner" | "tutor";
  name: string;
  turn: number;
  content: string;
  intent?: string;
}

export function MessageBubble({ role, name, turn, content, intent }: MessageBubbleProps) {
  const isLearner = role === "learner";

  return (
    <div className={cn("flex", isLearner ? "justify-start" : "justify-end")}>
      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-4 py-3 space-y-1",
          isLearner
            ? "bg-indigo-50 text-indigo-950 dark:bg-indigo-950 dark:text-indigo-100"
            : "bg-emerald-50 text-emerald-950 dark:bg-emerald-950 dark:text-emerald-100"
        )}
      >
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold">{name}</span>
          <span className="text-xs opacity-50">Turn {turn}</span>
        </div>
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{content}</p>
        {intent && (
          <p className="text-xs opacity-50 italic mt-1 border-t border-current/10 pt-1">
            Intent: {intent}
          </p>
        )}
      </div>
    </div>
  );
}
