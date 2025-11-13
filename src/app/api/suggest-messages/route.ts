import { streamText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";
import { NextResponse } from "next/server";
import type { ModelMessage } from "ai";

export const runtime = "edge";

const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const prompt =
      "Create a list of three open-ended and engaging questions formatted as a single string. Each question should be separated by '||'. These questions are for an anonymous social messaging platform, like Qooh.me, and should be suitable for a diverse audience. Avoid personal or sensitive topics, focusing instead on universal themes that encourage friendly interaction.";

    // model handle using the provider
    const model = openai("gpt-3.5-turbo");

    // chat-style messages
  const messages: ModelMessage[] = [
      {
        role: "user", // now typed as the allowed union
        content: [{ type: "text", text: prompt }],
      },
    ];

    // use ai-sdk streaming helper (returns StreamTextResult)
   const stream = await streamText({
  model,
  messages,
  max_tokens: 200,
} as any);

    // correct streaming response helper
    return stream.toTextStreamResponse();

  } catch (error: any) {
    console.error("chat error:", error);
    return NextResponse.json(
      { error: error?.message ?? "Unknown error" },
      { status: error?.status ?? 500 }
    );
  }
}
