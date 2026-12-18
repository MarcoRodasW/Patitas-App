import { google } from "@ai-sdk/google";
import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";
import { generateText } from "ai";


export default {
  fetch: withSupabase({ auth: "user" }, async (req) => {
    const { prompt } = await req.json();
    if (typeof prompt !== "string" || !prompt.trim()) {
      return Response.json({ error: "prompt requerido" }, { status: 400 });
    }

    const { text } = await generateText({
      model: google("gemini-4-hydrogen"),
      prompt,
    });

    return Response.json({ text });
  }),
};
