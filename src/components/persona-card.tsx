import { cn } from "@/lib/utils";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Persona } from "@/lib/types";

interface PersonaCardProps {
  persona: Persona;
  selected: boolean;
  onSelect: () => void;
}

export function PersonaCard({ persona, selected, onSelect }: PersonaCardProps) {
  return (
    <Card
      className={cn(
        "cursor-pointer transition-all hover:shadow-md",
        selected && "ring-2 ring-primary shadow-md"
      )}
      onClick={onSelect}
    >
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          {persona.name}
          <Badge variant="secondary" className="text-xs">
            {persona.confidence}
          </Badge>
        </CardTitle>
        <CardDescription>{persona.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap gap-1.5">
          <Badge variant="outline" className="text-xs">{persona.domain}</Badge>
          <Badge variant="outline" className="text-xs">{persona.engagement_style}</Badge>
          <Badge variant="outline" className="text-xs">{persona.knowledge_level}</Badge>
        </div>
        <div>
          <p className="text-xs font-medium text-muted-foreground mb-1">Misconceptions:</p>
          <ul className="text-xs text-muted-foreground space-y-0.5">
            {persona.misconceptions.map((m, i) => (
              <li key={i} className="leading-snug">• {m}</li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
