import { buildPortfolioSystemPrompt } from "@/lib/portfolio-context";

interface IncomingMessage {
  role?: string;
  content?: string;
}

interface ChatRequestBody {
  messages?: IncomingMessage[];
}

const MAX_MESSAGES = 12;
const MAX_CONTENT_LENGTH = 1200;

function sanitizeMessages(raw: unknown): { role: "user" | "assistant"; content: string }[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (item): item is IncomingMessage =>
        Boolean(item) && typeof item === "object"
    )
    .map((item) => ({
      role: item.role === "assistant" ? ("assistant" as const) : ("user" as const),
      content: typeof item.content === "string" ? item.content.trim().slice(0, MAX_CONTENT_LENGTH) : "",
    }))
    .filter((item) => item.content.length > 0)
    .slice(-MAX_MESSAGES);
}

function createTextStreamFromSSE(
  upstreamBody: ReadableStream<Uint8Array>,
  extractText: (json: Record<string, unknown>) => string
): ReadableStream<Uint8Array> {
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = "";

  return new ReadableStream<Uint8Array>({
    async start(controller) {
      const reader = upstreamBody.getReader();
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split(/\r?\n/);
          buffer = lines.pop() || "";

          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith("data:")) continue;
            const payload = trimmed.slice(5).trim();
            if (!payload || payload === "[DONE]") continue;
            try {
              const parsed = JSON.parse(payload) as Record<string, unknown>;
              const chunk = extractText(parsed);
              if (chunk) {
                controller.enqueue(encoder.encode(chunk));
              }
            } catch {
              // Ignore partial or non-JSON keepalive SSE frames
            }
          }
        }
      } catch (err) {
        controller.error(err);
      } finally {
        reader.releaseLock();
        controller.close();
      }
    },
  });
}

async function streamGeminiResponse(
  apiKey: string,
  systemPrompt: string,
  messages: { role: "user" | "assistant"; content: string }[]
) {
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:streamGenerateContent?alt=sse&key=${encodeURIComponent(apiKey)}`;

  const contents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: systemPrompt }] },
      contents,
      generationConfig: {
        temperature: 0.35,
        maxOutputTokens: 700,
      },
    }),
  });

  if (!res.ok || !res.body) {
    const errText = await res.text().catch(() => "Unknown upstream error");
    console.error("Gemini API error:", res.status, errText);
    return Response.json(
      {
        ok: false,
        error: "The AI service returned an error. Please try again in a moment.",
      },
      { status: 502 }
    );
  }

  const stream = createTextStreamFromSSE(res.body, (json) => {
    const candidates = json.candidates as
      | Array<{ content?: { parts?: Array<{ text?: string }> } }>
      | undefined;
    const parts = candidates?.[0]?.content?.parts;
    if (!Array.isArray(parts)) return "";
    return parts.map((p) => (typeof p.text === "string" ? p.text : "")).join("");
  });

  return new Response(stream, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

async function streamOpenAICompatibleResponse(
  apiKey: string,
  systemPrompt: string,
  messages: { role: "user" | "assistant"; content: string }[]
) {
  const baseUrl = (process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(
    /\/+$/,
    ""
  );
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

  const res = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      stream: true,
      temperature: 0.35,
      max_tokens: 700,
      messages: [{ role: "system", content: systemPrompt }, ...messages],
    }),
  });

  if (!res.ok || !res.body) {
    const errText = await res.text().catch(() => "Unknown upstream error");
    console.error("OpenAI-compatible API error:", res.status, errText);
    return Response.json(
      {
        ok: false,
        error: "The AI service returned an error. Please try again in a moment.",
      },
      { status: 502 }
    );
  }

  const stream = createTextStreamFromSSE(res.body, (json) => {
    const choices = json.choices as
      | Array<{ delta?: { content?: string } }>
      | undefined;
    const delta = choices?.[0]?.delta?.content;
    return typeof delta === "string" ? delta : "";
  });

  return new Response(stream, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export async function POST(request: Request) {
  let body: ChatRequestBody;
  try {
    body = (await request.json()) as ChatRequestBody;
  } catch {
    return Response.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const messages = sanitizeMessages(body.messages);
  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return Response.json(
      { ok: false, error: "Please enter a question to ask Adhil's AI assistant." },
      { status: 400 }
    );
  }

  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  const openaiKey = process.env.OPENAI_API_KEY?.trim();

  if (!geminiKey && !openaiKey) {
    return Response.json(
      {
        ok: false,
        configured: false,
        error:
          "Ask Adhil requires a server-side LLM API key (set GEMINI_API_KEY or OPENAI_API_KEY in .env.local or Vercel environment variables). No hardcoded responses are returned.",
      },
      { status: 503 }
    );
  }

  const systemPrompt = buildPortfolioSystemPrompt();

  try {
    if (geminiKey) {
      return await streamGeminiResponse(geminiKey, systemPrompt, messages);
    }
    return await streamOpenAICompatibleResponse(openaiKey!, systemPrompt, messages);
  } catch (err) {
    console.error("Ask Adhil chat error:", err);
    return Response.json(
      {
        ok: false,
        error: "Unable to reach the AI assistant right now. Please try again later.",
      },
      { status: 502 }
    );
  }
}
