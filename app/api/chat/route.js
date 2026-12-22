
import { NextResponse } from "next/server";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { mentors } from "@/data/mentors";

export async function POST(request) {
  try {
    const { message, history = [] } = await request.json();

    if (!message?.trim()) {
      return NextResponse.json(
        { error: "Please enter a message." },
        { status: 400 }
      );
    }

    if (!process.env.GOOGLE_API_KEY) {
      return NextResponse.json(
        { error: "Google API key is missing." },
        { status: 500 }
      );
    }

    const model = new ChatGoogleGenerativeAI({
      model: "gemini-3.5-flash-lite",
      apiKey: process.env.GOOGLE_API_KEY,
      temperature: 0.3,
    });

    const mentorList = mentors.map((mentor) => ({
      name: mentor.name,
      field: mentor.field,
      subjects: mentor.subjects,
      workplace: mentor.workplace,
      rating: mentor.rating,
      price: mentor.price,
      bio: mentor.bio,
    }));

    const messages = [
      [
        "system",
        `You are Micro-Mentor's helpful AI assistant.

Recommend mentors only from this actual mentor list:
${JSON.stringify(mentorList)}

Rules:
- Never invent mentors, subjects, prices or workplaces.
- When asked about a subject, recommend mentors whose subjects include it.
- Be friendly, concise and helpful.
- Explain why each recommended mentor is suitable.
- Mention their rating and price when relevant.
- Reply in plain text only. Do not use Markdown or asterisks.`,
      ],
      ...history.map((item) => [
        item.role === "assistant" ? "assistant" : "user",
        item.content,
      ]),
      ["user", message],
    ];

    const response = await model.invoke(messages);

    let reply = "";

    if (typeof response.content === "string") {
      reply = response.content;
    } else if (Array.isArray(response.content)) {
      reply = response.content
        .filter((item) => item.type === "text")
        .map((item) => item.text)
        .join("\n");
    } else {
      reply = String(response.content);
    }

    return NextResponse.json({ reply });

  } catch (error) {
    console.error("Chat API error:", error);

    return NextResponse.json(
      { error: "Unable to get a response. Please try again." },
      { status: 500 }
    );
  }
}
