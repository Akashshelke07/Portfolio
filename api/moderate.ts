// Vercel serverless function. Runs server-side only — the Groq key never
// reaches the browser. Configure GROQ_API_KEY in the Vercel project's
// Environment Variables (do NOT prefix it with VITE_, and do NOT put it in
// any file that gets committed to the repo).

export const config = { runtime: "nodejs" }

const SYSTEM_PROMPT = `You moderate messages submitted through a contact form on a software engineer's personal portfolio site.
Your only job is to classify the message as "allow" or "block".

Block a message only if it:
- Contains hate speech, slurs, threats, harassment, or sexual harassment.
- Is abusive, insulting, or degrading toward the site owner or any person.
- Is spam, an advertisement, or completely unrelated gibberish with no real point (not "point to point").

Allow a message if it:
- Is a genuine inquiry, feedback, compliment, or business/collaboration request.
- Is casual, friendly, or even flirty/complimentary in a lighthearted way — that is fine, do not block it.
- Is simply blunt, critical of the work (not the person), or informally written.

Respond with ONLY a compact JSON object, no prose: {"allow": true|false, "reason": "short internal reason"}`

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.status(405).json({ allow: true })
    return
  }

  try {
    const { message } = req.body ?? {}

    if (typeof message !== "string" || message.trim().length === 0) {
      res.status(400).json({ allow: false, reason: "Empty message." })
      return
    }

    const apiKey = process.env.GROQ_API_KEY
    if (!apiKey) {
      // Fail open so a missing key never blocks legitimate visitors from submitting.
      res.status(200).json({ allow: true })
      return
    }

    const groqResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        temperature: 0,
        max_tokens: 100,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: message.slice(0, 2000) },
        ],
      }),
    })

    if (!groqResponse.ok) {
      // Fail open on upstream errors rather than blocking real users.
      res.status(200).json({ allow: true })
      return
    }

    const data = await groqResponse.json()
    const content = data?.choices?.[0]?.message?.content ?? "{}"
    const parsed = JSON.parse(content)

    res.status(200).json({
      allow: parsed.allow !== false,
      reason: typeof parsed.reason === "string" ? parsed.reason : undefined,
    })
  } catch {
    // Fail open — never let a moderation hiccup block a real visitor.
    res.status(200).json({ allow: true })
  }
}
