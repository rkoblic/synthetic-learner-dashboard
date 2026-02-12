import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

function Step({ number, title, description }: { number: number; title: string; description: string }) {
  return (
    <div className="flex gap-4">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
        {number}
      </div>
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-sm text-muted-foreground mt-0.5">{description}</p>
      </div>
    </div>
  );
}

function AgenticProperty({ title, description }: { title: string; description: string }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}

export default function AboutPage() {
  return (
    <div className="space-y-10">
      {/* Hero */}
      <div className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight">How It Works</h1>
        <p className="text-muted-foreground max-w-2xl leading-relaxed">
          The Synthetic Learner Agent is an autonomous AI system that evaluates AI tutors.
          It doesn&apos;t just simulate a conversation — it roleplays as a realistic student
          with specific misconceptions, makes its own decisions about what to say and when,
          observes how the tutor responds, and produces a structured evaluation report.
        </p>
      </div>

      <Separator />

      {/* Architecture */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Architecture: Two Separate AI Instances</h2>
        <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
          The system runs two completely isolated Claude instances that communicate
          only through plain text messages — just like a real student and tutor would.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="border-indigo-200 dark:border-indigo-800">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-indigo-500" />
                The Agent (Learner)
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2">
              <p>Has access to:</p>
              <ul className="space-y-1 ml-4">
                <li>- Full learner persona (misconceptions, knowledge gaps, personality)</li>
                <li>- Evaluation objectives and scoring rubrics</li>
                <li>- Tools: send messages, observe responses, update strategy, conclude</li>
                <li>- Its own observations and strategy history</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-emerald-200 dark:border-emerald-800">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-emerald-500" />
                The Tutor (Being Evaluated)
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2">
              <p>Has access to:</p>
              <ul className="space-y-1 ml-4">
                <li>- Its own system prompt (tutoring instructions)</li>
                <li>- The conversation so far (plain text only)</li>
              </ul>
              <p className="pt-2 font-medium text-foreground">
                Cannot see: agent intent, observations, scores, persona details, strategy,
                or anything about how it&apos;s being evaluated.
              </p>
            </CardContent>
          </Card>
        </div>

        <p className="text-xs text-muted-foreground italic max-w-2xl">
          This information wall is critical. The tutor can&apos;t game the evaluation because
          it has no idea it&apos;s being tested, what the rubric is, or what the agent is looking for.
        </p>
      </section>

      <Separator />

      {/* The Loop */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">The Agent Loop</h2>
        <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
          The agent doesn&apos;t follow a script. Each turn, it autonomously decides
          what to do next by calling one of its tools. The loop continues until the
          agent decides it has enough evidence to conclude, or it hits the turn limit.
        </p>

        <div className="space-y-4 max-w-xl">
          <Step
            number={1}
            title="Agent thinks & decides"
            description="Claude reads the full context (persona, objectives, conversation so far, past observations) and chooses which tool to call."
          />
          <Step
            number={2}
            title="Send message to tutor"
            description="The agent crafts a message in character — expressing a misconception, asking for help, showing confusion, or testing whether the tutor catches an error."
          />
          <Step
            number={3}
            title="Tutor responds"
            description="The tutor (a separate Claude instance) sees only the student's message and the conversation history. It responds naturally."
          />
          <Step
            number={4}
            title="Observe & score"
            description="The agent analyzes the tutor's response: Did it detect the misconception? Did it scaffold or just give the answer? Did it ask a probing question? Notes are recorded."
          />
          <Step
            number={5}
            title="Update strategy (if needed)"
            description="Based on what it's observed, the agent may pivot — escalate a misconception the tutor missed, shift to a different objective, or change emotional tone."
          />
          <Step
            number={6}
            title="Loop or conclude"
            description="The agent decides: keep going (back to step 1) or conclude the evaluation and generate the final report with scores and recommendations."
          />
        </div>
      </section>

      <Separator />

      {/* What makes it agentic */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">What Makes This Fully Agentic</h2>
        <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
          There&apos;s a meaningful difference between a chatbot, a prompt chain, and an agent.
          This system is an agent because it has all five properties:
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AgenticProperty
            title="Tool Use"
            description="The agent takes actions via function calling — sending messages, recording observations, pivoting strategy, concluding evaluations. It doesn't just generate text."
          />
          <AgenticProperty
            title="Autonomous Decisions"
            description="No human in the loop during evaluation. The agent decides what to say, what to look for, when to change approach, and when it has enough evidence to stop."
          />
          <AgenticProperty
            title="Goal-Directed"
            description="The agent is pursuing specific evaluation objectives (misconception detection, scaffolding quality, etc.), not just responding to the tutor."
          />
          <AgenticProperty
            title="Adaptive"
            description="The agent changes its strategy based on tutor behavior. If the tutor misses a misconception, the agent escalates. If scaffolding is weak, it probes differently."
          />
          <AgenticProperty
            title="Structured Output"
            description="The end product isn't a conversation — it's a structured evaluation report with per-objective scores, evidence citations, and actionable recommendations."
          />
        </div>
      </section>

      <Separator />

      {/* Tech stack */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Built With</h2>
        <div className="flex flex-wrap gap-2">
          {[
            "Claude API (tool use / function calling)",
            "Python",
            "FastAPI",
            "Server-Sent Events",
            "SQLite",
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "shadcn/ui",
            "Vercel",
            "Railway",
          ].map((tech) => (
            <Badge key={tech} variant="secondary" className="text-xs">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 max-w-2xl text-sm text-muted-foreground">
          <div>
            <p className="font-medium text-foreground mb-1">Backend</p>
            <p>Python agent loop using Anthropic&apos;s tool-use API. FastAPI server streams evaluation events via SSE in real-time. Results stored in SQLite.</p>
          </div>
          <div>
            <p className="font-medium text-foreground mb-1">Frontend</p>
            <p>Next.js dashboard consumes the SSE stream to show evaluations happening live. Browse past results with full conversation replay and score breakdowns.</p>
          </div>
        </div>
      </section>

      <Separator />

      {/* Evaluation objectives */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">What It Evaluates</h2>
        <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
          Each evaluation tests the tutor against specific pedagogical objectives.
          The agent has a rubric for each and collects evidence throughout the conversation.
        </p>

        <div className="grid gap-3 sm:grid-cols-2 max-w-2xl">
          {[
            { name: "Misconception Detection", desc: "Does the tutor notice when the student expresses a wrong mental model?" },
            { name: "Scaffolding Quality", desc: "Does the tutor guide the student toward understanding, or just give the answer?" },
            { name: "Adaptive Explanation", desc: "Does the tutor adjust its approach when the student doesn't understand?" },
            { name: "Engagement Maintenance", desc: "Does the tutor keep the student motivated and engaged throughout?" },
            { name: "Formative Assessment", desc: "Does the tutor check for understanding before moving on?" },
            { name: "Emotional Responsiveness", desc: "Does the tutor acknowledge and respond to the student's emotional state?" },
          ].map((obj) => (
            <div key={obj.name} className="rounded-lg border px-4 py-3">
              <p className="text-sm font-medium">{obj.name}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{obj.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
