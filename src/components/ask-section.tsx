"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import type { PortfolioUIMessage } from "@/lib/agent";
import { CV_ASK_PROMPTS, isCvAskId } from "@/lib/config";
import { collectTrace, estimateCost, estimateTokens } from "@/lib/trace";
import { AskConsole } from "./ask-console";
import { Dossier } from "./dossier";
import { Signposts } from "./signposts";
import { TracePanel } from "./trace-panel";
import styles from "./ask-section.module.css";

/**
 * Guardrail responses come back as JSON `{ type: "notice", message }` with a
 * non-2xx status. Surface that copy verbatim instead of a raw stream error, so
 * the console can show a calm notice (spec §5).
 */
const noticeAwareFetch: typeof fetch = async (input, init) => {
  const response = await fetch(input, init);
  if (response.ok) return response;

  let message =
    "The agent isn't reachable right now. Everything else on this page still works.";
  try {
    const body = (await response.clone().json()) as { message?: string };
    if (typeof body.message === "string" && body.message)
      message = body.message;
  } catch {
    // Non-JSON error body — keep the generic copy.
  }

  throw new Error(message);
};

export function AskSection({
  agentAvailable,
  chatModelLabel,
}: {
  agentAvailable: boolean;
  /* Server-provided: see TracePanel's `modelLabel`. */
  chatModelLabel: string;
}) {
  const [question, setQuestion] = useState<string | null>(null);
  const [offlineNotice, setOfflineNotice] = useState<string | null>(null);
  const answerRef = useRef<HTMLDivElement>(null);

  /* Every prompt button on the page funnels through `ask`, and the answer
     streams into one card. Bring that card into view (not the input: the
     visitor asked for an answer, not a text box) — but only when its top is
     off-screen, so the chips beside it on desktop don't jolt the page.
     Focus follows for keyboard users, whose clicked button has just gone
     disabled. Reduced motion jumps instead of gliding. */
  const revealAnswer = useCallback(() => {
    requestAnimationFrame(() => {
      const card = answerRef.current;
      if (!card) return;
      const top = card.getBoundingClientRect().top;
      const header =
        parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--header-h",
          ),
        ) || 0;
      const inView = top >= header && top < window.innerHeight * 0.6;
      if (!inView) {
        const reduce = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        card.scrollIntoView({
          behavior: reduce ? "auto" : "smooth",
          block: "start",
        });
      }
      card.focus({ preventScroll: true });
    });
  }, []);

  const transport = useMemo(
    () =>
      new DefaultChatTransport<PortfolioUIMessage>({
        api: "/api/chat",
        fetch: noticeAwareFetch,
      }),
    [],
  );

  const { messages, sendMessage, status, error, clearError } =
    useChat<PortfolioUIMessage>({
      transport,
      // Throttle re-renders so a fast stream doesn't thrash the DOM.
      experimental_throttle: 50,
    });

  const streaming = status === "submitted" || status === "streaming";

  const assistantMessage = useMemo(() => {
    for (let i = messages.length - 1; i >= 0; i--) {
      const message = messages[i];
      if (message?.role === "assistant") return message;
    }
    return null;
  }, [messages]);

  const steps = useMemo(
    () => (assistantMessage ? collectTrace(assistantMessage) : []),
    [assistantMessage],
  );

  const tokens = useMemo(
    () => (assistantMessage ? estimateTokens(assistantMessage) : 0),
    [assistantMessage],
  );

  const traceStatus = streaming
    ? steps.length > 0
      ? "running"
      : "starting"
    : assistantMessage
      ? "done"
      : "idle";

  const ask = useCallback(
    (text: string) => {
      if (!agentAvailable) {
        setQuestion(text);
        setOfflineNotice(
          "The live agent is offline in this deployment — no API key is configured. Everything below is the same ground it would cover, and it's all real.",
        );
        revealAnswer();
        return;
      }
      clearError();
      setOfflineNotice(null);
      setQuestion(text);
      void sendMessage({ text });
      revealAnswer();
    },
    [agentAvailable, clearError, sendMessage, revealAnswer],
  );

  /* "Ask the agent about this" links on /cv land here as /?ask=<id>#ask.
     Only allow-listed ids are honoured (CV_ASK_PROMPTS): free text from a URL
     would let anyone put words in the agent's mouth on this site. The ref
     stops React strict mode's double effect from sending it twice. */
  const askedFromLink = useRef(false);
  useEffect(() => {
    if (askedFromLink.current) return;
    askedFromLink.current = true;
    const id = new URLSearchParams(window.location.search).get("ask");
    if (isCvAskId(id)) ask(CV_ASK_PROMPTS[id]);
  }, [ask]);

  const pitch = useCallback(
    (role: string, company: string) => {
      const label = company ? `${role} at ${company}` : role;
      ask(`Pitch Chris for this role: ${label}`);
    },
    [ask],
  );

  const notice = error ? error.message : offlineNotice;
  const hasAsked = question !== null;

  return (
    <section id="ask" className={`blk ${styles.section}`}>
      <div className="wrap">
        <p className="secEyebrow">Try it</p>
        <h2 className="sectionTitle">Ask me anything.</h2>
        <p className="lead">
          It&rsquo;s a small agent I built. It answers from what I&rsquo;ve
          written about my work and shows where each answer came from. If
          something isn&rsquo;t covered, it says so.
        </p>

        <div className={styles.grid}>
          <div className={styles.card}>
            <AskConsole
              onAsk={ask}
              onPitch={pitch}
              busy={streaming}
              disabled={false}
            />
          </div>

          <div
            ref={answerRef}
            tabIndex={-1}
            aria-label="Answer"
            className={`${styles.card} ${styles.answerCard}`}
          >
            {hasAsked ? (
              <>
                <Dossier
                  question={question}
                  message={assistantMessage}
                  streaming={streaming}
                  notice={notice}
                />
                {!notice && (
                  <TracePanel
                    steps={steps}
                    status={traceStatus}
                    tokens={tokens}
                    cost={estimateCost(tokens)}
                    live={streaming}
                    modelLabel={chatModelLabel}
                  />
                )}
              </>
            ) : (
              <p className={styles.placeholder}>
                Ask a question on the left, or try one of the examples above —
                I&rsquo;ll answer for real, using what I&rsquo;ve actually
                written about my work.
              </p>
            )}
            <p className={styles.footnote}>
              Grounded in my actual notes — if something isn&rsquo;t covered,
              I&rsquo;d rather say so than guess.
            </p>
          </div>
        </div>

        {/* Inside the section rather than a sibling of it: the rows pre-fill
            the console above, so they need the same `ask` callback. */}
        <Signposts
          onAsk={ask}
          onReveal={revealAnswer}
          activeQuery={question}
          disabled={!agentAvailable || streaming}
        />
      </div>
    </section>
  );
}
