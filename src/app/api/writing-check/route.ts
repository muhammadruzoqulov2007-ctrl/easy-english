import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { text, taskType } = await req.json();

    if (!text || text.length < 50) {
      return NextResponse.json({ error: "Text too short" }, { status: 400 });
    }

    const prompt = `You are an expert IELTS examiner. Analyze this IELTS Writing ${taskType === "task1" ? "Task 1" : "Task 2"} essay and provide feedback in JSON format.

Essay:
${text}

Return ONLY a valid JSON object with this exact structure (no markdown, no explanation):
{
  "bandScore": "6.5",
  "overallComment": "Brief overall comment in Uzbek (2-3 sentences)",
  "criteria": [
    {"name": "Task Achievement", "score": "6.0", "feedback": "Brief feedback in Uzbek"},
    {"name": "Coherence & Cohesion", "score": "7.0", "feedback": "Brief feedback in Uzbek"},
    {"name": "Lexical Resource", "score": "6.5", "feedback": "Brief feedback in Uzbek"},
    {"name": "Grammatical Range & Accuracy", "score": "6.0", "feedback": "Brief feedback in Uzbek"}
  ],
  "errors": [
    {"error": "Description of error in Uzbek", "suggestion": "How to fix it in Uzbek"},
    {"error": "Another error", "suggestion": "Fix suggestion"}
  ]
}`;

    const message = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 1024,
      messages: [{ role: "user", content: prompt }],
    });

    const content = message.content[0];
    if (content.type !== "text") throw new Error("Unexpected response");

    const result = JSON.parse(content.text);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Writing check error:", error);
    return NextResponse.json({ error: "Analysis failed" }, { status: 500 });
  }
}
