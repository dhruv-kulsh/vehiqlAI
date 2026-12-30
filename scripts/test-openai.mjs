#!/usr/bin/env node
import OpenAI from "openai";

async function main() {
  const key = process.env.OPENAI_API_KEY;
  if (!key) {
    console.error("Please set OPENAI_API_KEY in the environment before running this script.");
    process.exit(1);
  }

  try {
    const client = new OpenAI({ apiKey: key });
    const result = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: "Say hello in one word." }],
    });

    console.log(result.choices[0]?.message.content ?? "OpenAI returned an empty response.");
  } catch (error) {
    console.error("Error while calling OpenAI:", error.message || error);
    process.exit(1);
  }
}

main();
