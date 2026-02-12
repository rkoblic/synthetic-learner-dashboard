import { Checkbox } from "@/components/ui/checkbox";
import type { Objective } from "@/lib/types";

interface ObjectiveCheckboxProps {
  objective: Objective;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

export function ObjectiveCheckbox({
  objective,
  checked,
  onCheckedChange,
}: ObjectiveCheckboxProps) {
  return (
    <label className="flex items-start gap-3 rounded-lg border p-4 cursor-pointer transition-colors hover:bg-muted/50">
      <Checkbox
        checked={checked}
        onCheckedChange={onCheckedChange}
        className="mt-0.5"
      />
      <div className="space-y-1">
        <p className="text-sm font-medium leading-none">{objective.name}</p>
        <p className="text-xs text-muted-foreground">{objective.description}</p>
      </div>
    </label>
  );
}
