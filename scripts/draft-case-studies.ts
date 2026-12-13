// Drafts concise case studies for portfolio projects with the OpenAI API
// and merges them into src/lib/case-studies.json.
// Run: bun run draft:case-studies                  -> every project
//      bun run draft:case-studies -- movie-bot sky -> only those slugs
import { projects } from "../src/lib/projects";

const file = "src/lib/case-studies.json";
const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  console.error("OPENAI_API_KEY is required");
  process.exit(1);
}

let out: Record<string, unknown> = {};
try {
  out = await Bun.file(file).json();
} catch {
  out = {};
}

const wanted = process.argv.slice(2);
const targets = wanted.length ? projects.filter((p) => wanted.includes(p.slug)) : projects;

if (!targets.length) {
  console.error(`No project matches the slugs given: ${wanted.join(", ")}`);
  process.exit(1);
}

for (const p of targets) {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      authorization: `Bearer ${apiKey}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.CASE_STUDY_MODEL ?? "gpt-4.1-mini",
      messages: [
        {
          role: "system",
          content:
            "You write concise, professional software-engineering case studies for a portfolio. Use only the facts given; never invent metrics, users or numbers. Write in first person, plain confident English.",
        },
        { role: "user", content: JSON.stringify(p) },
      ],
      response_format: { type: "json_object" },
    }),
  });
  if (!response.ok) {
    throw new Error(`Case-study API request failed (${response.status}): ${await response.text()}`);
  }
  const payload = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const text = payload.choices?.[0]?.message?.content;
  if (!text) throw new Error(`No case-study draft returned for ${p.slug}`);
  out[p.slug] = JSON.parse(text);
  console.log("drafted", p.slug);
}

await Bun.write(file, JSON.stringify(out, null, 2) + "\n");
