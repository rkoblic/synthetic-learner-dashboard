"use client";

import { useState, useCallback, useRef } from "react";
import type { EvaluateRequest, SSEEvent } from "./types";
import { API_URL } from "./api";

export function useEvaluationStream() {
  const [events, setEvents] = useState<SSEEvent[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const start = useCallback(async (request: EvaluateRequest) => {
    setEvents([]);
    setError(null);
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch(`${API_URL}/evaluate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
        signal: controller.signal,
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.detail || "Evaluation request failed");
      }

      const reader = response.body!.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        // Split on double newline (SSE message boundary)
        const messages = buffer.split("\n\n");
        // Keep the last incomplete chunk in the buffer
        buffer = messages.pop() || "";

        for (const msg of messages) {
          if (!msg.trim()) continue;

          let eventType = "message";
          let data = "";

          for (const line of msg.split("\n")) {
            if (line.startsWith("event: ")) {
              eventType = line.slice(7);
            } else if (line.startsWith("data: ")) {
              data = line.slice(6);
            }
          }

          if (data) {
            try {
              const parsed: SSEEvent = {
                type: eventType,
                data: JSON.parse(data),
              };
              setEvents((prev) => [...prev, parsed]);
            } catch {
              // Skip malformed JSON
            }
          }
        }
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        // User cancelled — not an error
      } else {
        setError(err instanceof Error ? err.message : "Stream failed");
      }
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  }, []);

  const stop = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  return { events, isStreaming, error, start, stop };
}
