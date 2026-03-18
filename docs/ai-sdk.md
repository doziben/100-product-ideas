# AI SDK + AI Gateway Setup (SvelteKit)

A minimal guide for streaming AI with the Vercel AI SDK and AI Gateway in a SvelteKit app.

## Dependencies

```json
{
  "ai": "^5.0.116",
  "@ai-sdk/svelte": "^3.0.115"
}
```

## 1. Gateway (Server)

Uses `createGateway` from the AI SDK to route models through a single API (e.g. OpenRouter). One API key, many models.

```ts
// src/lib/ai/gateway.ts
import { createGateway } from "ai";
import { AI_GATEWAY_API_KEY } from "$env/static/private";

const gateway = createGateway({
  apiKey: AI_GATEWAY_API_KEY,
});

// gateway(modelId) returns a model you pass to streamText, generateObject, etc.
export default gateway;
```

## 2. Server: Streaming with Tools

Use `streamText` and return `toUIMessageStreamResponse()` so the client can consume the stream.

```ts
// src/routes/api/chat/+server.ts
import {
  streamText,
  convertToModelMessages,
  type UIMessage,
  stepCountIs,
} from "ai";
import type { RequestHandler } from "./$types";
import gateway from "$lib/ai/gateway";
import { tool } from "ai";
import { z } from "zod";

export const POST: RequestHandler = async ({ request }) => {
  const { messages, contentId } = await request.json();

  const result = streamText({
    model: gateway("google/gemini-3-flash"),
    tools: {
      addItem: tool({
        description: "Add an item",
        inputSchema: z.object({ title: z.string(), description: z.string() }),
        execute: async (input) => input,
      }),
    },
    stopWhen: stepCountIs(10),
    system: "You are a helpful assistant.",
    messages: messages
      ? convertToModelMessages(messages)
      : [{ role: "user", content: `Generate for content ${contentId}` }],
  });

  return result.toUIMessageStreamResponse();
};
```

## 3. Client: Chat + DefaultChatTransport

Use `Chat` from `@ai-sdk/svelte` and `DefaultChatTransport` to talk to your API.

```svelte
<script>
  import { Chat } from '@ai-sdk/svelte';
  import { DefaultChatTransport } from 'ai';

  let items = $state([]);

  const chat = new Chat({
    transport: new DefaultChatTransport({
      api: '/api/chat',
      prepareSendMessagesRequest: async ({ body }) => ({
        body: { ...(body || {}), contentId: myContentId }
      })
    }),
    onToolCall: async ({ toolCall }) => {
      if (toolCall.toolName === 'addItem' && 'input' in toolCall && toolCall.input) {
        items = [...items, toolCall.input];
      }
    },
    onFinish: ({ message }) => { /* ... */ },
    onError: (err) => { /* ... */ }
  });

  const isLoading = $derived(chat.status === 'streaming' || chat.status === 'submitted');
</script>

<button onclick={() => chat.sendMessage({ text: 'Generate' })} disabled={isLoading}>
  {#if isLoading}Generating...{:else}Generate{/if}
</button>
```

## 4. Flow

1. **Client**: `chat.sendMessage({ text: '...' })` → POST to your API with messages + extra body.
2. **Server**: `streamText()` streams tokens and tool calls over SSE.
3. **Response**: `toUIMessageStreamResponse()` returns the stream in the format the client expects.
4. **Client**: `onToolCall` fires as tools stream in; `chat.messages` updates as text streams.

## 5. Env

```env
AI_GATEWAY_API_KEY=sk-or-v1-...
```

Example providers: OpenRouter, Vercel AI Gateway, etc. Model IDs are provider-specific (e.g. `google/gemini-3-flash`, `anthropic/claude-haiku-4.5`).
