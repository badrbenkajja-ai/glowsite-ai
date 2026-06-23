import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { buildPrompt } from "@/lib/prompt";
import { SalonInput, GeneratedOutput } from "@/lib/types";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const body: SalonInput = await req.json();

    if (!body.name || !body.city || !body.services?.length || !body.style) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }

    const prompt = buildPrompt(body);

    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 2048,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const textContent = message.content.find((c) => c.type === "text");
    if (!textContent || textContent.type !== "text") {
      return NextResponse.json({ error: "No text response from AI." }, { status: 500 });
    }

    let output: GeneratedOutput;
    try {
      const raw = textContent.text.trim();
      const jsonStr = raw.startsWith("```")
        ? raw.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "")
        : raw;
      output = JSON.parse(jsonStr);
    } catch {
      return NextResponse.json({ error: "Failed to parse AI response." }, { status: 500 });
    }

    return NextResponse.json(output);
  } catch (err) {
    console.error("[/api/generate]", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
