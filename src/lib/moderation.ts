// Client-side contact form guard: no backend, no API key — runs entirely in
// the browser since this site is static (GitHub Pages). Blocks abusive /
// hateful content toward the site owner while allowing normal, blunt, or
// even flirty messages through.

interface ModerationResult {
  allowed: boolean
  reason?: string
}

// Leetspeak / separator normalization so "f.u.c.k", "fu¢k", "a-b-u-s-e" etc.
// still match the base word list.
function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/0/g, "o")
    .replace(/1/g, "i")
    .replace(/3/g, "e")
    .replace(/4/g, "a")
    .replace(/5/g, "s")
    .replace(/7/g, "t")
    .replace(/@/g, "a")
    .replace(/\$/g, "s")
    .replace(/[^a-z\s]/g, "")
    .replace(/\s+/g, " ")
}

// Slurs, hate speech, and direct personal abuse/threats. Deliberately does
// NOT include mild swearing, blunt criticism, or flirty language — those are
// allowed per the site owner's instructions.
const ABUSE_PATTERNS: RegExp[] = [
  /\bf+u+c*k+ *(you|u|off)\b/,
  /\bk+i+l+l+ *(you|u|yourself|urself)\b/,
  /\bd+i+e+ *(you|u)\b/,
  /\bs+t+u+p+i+d+ *(idiot|moron|loser)\b/,
  /\bi+d+i+o+t+\b/,
  /\bm+o+r+o+n+\b/,
  /\bw+o+r+t+h+l+e+s+s+\b/,
  /\bl+o+s+e+r+\b/,
  /\bb+a+s+t+a+r+d+\b/,
  /\bb+i+t+c+h+\b/,
  /\ba+s+s+h+o+l+e+\b/,
  /\bs+c+a+m+m+e+r+\b/,
  /\bf+r+a+u+d+\b/,
  /\bh+a+t+e+ *you\b/,
  /\br+a+c+i+s+t+\b/,
  /\bn+a+z+i+\b/,
]

export function moderateMessage(message: string, honeypot?: string): ModerationResult {
  // Honeypot: a hidden field real users never fill in. If it has a value,
  // it's almost certainly a bot.
  if (honeypot && honeypot.trim().length > 0) {
    return { allowed: false, reason: "honeypot" }
  }

  const normalized = normalize(message.trim())

  for (const pattern of ABUSE_PATTERNS) {
    if (pattern.test(normalized)) {
      return { allowed: false, reason: "abusive" }
    }
  }

  return { allowed: true }
}
