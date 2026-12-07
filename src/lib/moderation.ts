// Client-side contact form guard: no backend, no API key — runs entirely in
// the browser since this site is static (GitHub Pages). Blocks abusive /
// hateful content and spam while allowing normal, blunt, or even flirty
// messages through.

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

// Spam-oriented patterns: promo/crypto/SEO link-drop spam, repeated
// characters, or a message that's mostly a link dump.
const SPAM_PATTERNS: RegExp[] = [
  /\bcrypto\b.*\binvest\b/,
  /\bmake money fast\b/,
  /\bclick here\b/,
  /\bfree (crypto|bitcoin|money)\b/,
  /\bviagra\b/,
  /\bcasino\b/,
  /\bseo (service|package)\b/,
  /\bguaranteed (profit|returns)\b/,
]

const URL_PATTERN = /(https?:\/\/|www\.)\S+/gi

function hasExcessiveRepeats(text: string): boolean {
  // Same non-whitespace character repeated 6+ times in a row (e.g. "aaaaaaaa"
  // or "!!!!!!!!") — whitespace is excluded so pasted/indented text with runs
  // of spaces isn't wrongly flagged as spam.
  return /([^\s])\1{5,}/.test(text)
}

function isMostlyCaps(text: string): boolean {
  const letters = text.replace(/[^a-zA-Z]/g, "")
  if (letters.length < 20) return false
  const caps = letters.replace(/[^A-Z]/g, "")
  return caps.length / letters.length > 0.7
}

export function moderateMessage(message: string, honeypot?: string): ModerationResult {
  // Honeypot: a hidden field real users never fill in. If it has a value,
  // it's almost certainly a bot.
  if (honeypot && honeypot.trim().length > 0) {
    return { allowed: false, reason: "honeypot" }
  }

  const trimmed = message.trim()
  const normalized = normalize(trimmed)

  for (const pattern of ABUSE_PATTERNS) {
    if (pattern.test(normalized)) {
      return { allowed: false, reason: "abusive" }
    }
  }

  for (const pattern of SPAM_PATTERNS) {
    if (pattern.test(normalized)) {
      return { allowed: false, reason: "spam-keyword" }
    }
  }

  const urlMatches = trimmed.match(URL_PATTERN) ?? []
  if (urlMatches.length >= 2) {
    return { allowed: false, reason: "link-spam" }
  }
  if (urlMatches.length === 1 && trimmed.replace(URL_PATTERN, "").trim().length < 15) {
    // One link and almost no real text around it — a link-drop, not a message.
    return { allowed: false, reason: "link-only" }
  }

  if (hasExcessiveRepeats(trimmed)) {
    return { allowed: false, reason: "repeated-characters" }
  }

  if (isMostlyCaps(trimmed)) {
    return { allowed: false, reason: "all-caps" }
  }

  return { allowed: true }
}

const RATE_LIMIT_KEY = "contact_form_submissions"
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000 // 10 minutes
const RATE_LIMIT_MAX = 3

/**
 * Simple client-side throttle so one visitor can't flood the inbox.
 * Not a security boundary (localStorage can be cleared), just a speed bump
 * against casual spam-mail abuse on a backend-less static site.
 */
export function isRateLimited(): boolean {
  try {
    const raw = localStorage.getItem(RATE_LIMIT_KEY)
    const timestamps: number[] = raw ? JSON.parse(raw) : []
    const now = Date.now()
    const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS)

    if (recent.length >= RATE_LIMIT_MAX) {
      return true
    }

    recent.push(now)
    localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(recent))
    return false
  } catch {
    // If localStorage is unavailable, never block a genuine visitor over it.
    return false
  }
}
