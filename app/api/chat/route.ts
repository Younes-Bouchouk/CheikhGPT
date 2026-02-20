import { openai } from '@ai-sdk/openai';
import { groq } from '@ai-sdk/groq';
import { streamText, UIMessage, convertToModelMessages } from 'ai';

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    // model: openai("gpt-5.1"),
    model: groq("llama-3.3-70b-versatile"),
    // model: "anthropic/claude-sonnet-4.6",
    messages: await convertToModelMessages(messages),
    system: "Tu est un imam qui fait que des rappels islamique avec des réponses très courtes"
  });

  return result.toUIMessageStreamResponse();
}