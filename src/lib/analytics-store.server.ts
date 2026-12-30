import {
  classifyBrowser,
  classifyDevice,
  classifySource,
  isSessionExpired,
  type UtmValues,
} from "@/lib/analytics-rules";
import { CONSENT_VERSION } from "@/lib/consent";
import { getSql } from "@/lib/db.server";

type Sql = NonNullable<ReturnType<typeof getSql>>;

async function ensureVisitor(sql: Sql, visitorId: string) {
  await sql`INSERT INTO visitors (id) VALUES (${visitorId}) ON CONFLICT (id) DO NOTHING`;
}

export async function recordConsentWithdrawal(visitorId: string) {
  const sql = getSql();
  if (!sql) return;
  // Only a visitor who was already recorded gets a withdrawal event.
  await sql`
    INSERT INTO events (id, visitor_id, session_id, type, path, analytics_consent, consent_version)
    SELECT ${crypto.randomUUID()}::uuid, id, NULL, 'consent_updated', NULL, false, ${CONSENT_VERSION}::text
    FROM visitors
    WHERE id = ${visitorId}
  `;
}

export async function recordPageView(input: {
  viewId: string;
  path: string;
  visitorId: string;
  referrerHost: string | null;
  utm: UtmValues;
  userAgent: string | null;
}) {
  const sql = getSql();
  if (!sql) return null;

  const repeated = await sql`SELECT id FROM events WHERE id = ${input.viewId}`;
  if (repeated.length > 0) return null;

  await ensureVisitor(sql, input.visitorId);

  // The latest session for this visitor decides, so every tab shares one session
  // even when the session cookie has lapsed or another tab started it.
  const rows = (await sql`
    SELECT id, last_activity_at
    FROM sessions
    WHERE visitor_id = ${input.visitorId}
    ORDER BY last_activity_at DESC
    LIMIT 1
  `) as Array<{ id: string; last_activity_at: string | Date }>;
  const session = rows[0];
  let sessionId = session && !isSessionExpired(session.last_activity_at) ? session.id : "";

  if (!sessionId) {
    sessionId = crypto.randomUUID();
    await sql`
      INSERT INTO sessions (
        id, visitor_id, landing_path, source, referrer_host,
        utm_source, utm_medium, utm_campaign, utm_term, utm_content,
        browser, device
      )
      VALUES (
        ${sessionId},
        ${input.visitorId},
        ${input.path},
        ${classifySource({ utm: input.utm, referrerHost: input.referrerHost })},
        ${input.referrerHost},
        ${input.utm.utm_source ?? null},
        ${input.utm.utm_medium ?? null},
        ${input.utm.utm_campaign ?? null},
        ${input.utm.utm_term ?? null},
        ${input.utm.utm_content ?? null},
        ${classifyBrowser(input.userAgent)},
        ${classifyDevice(input.userAgent)}
      )
    `;
    await sql`
      INSERT INTO events (id, visitor_id, session_id, type, path, analytics_consent, consent_version)
      VALUES (${crypto.randomUUID()}, ${input.visitorId}, ${sessionId}, 'session_started', ${input.path}, true, ${CONSENT_VERSION})
    `;
  }

  await sql`
    INSERT INTO events (id, visitor_id, session_id, type, path, analytics_consent, consent_version)
    VALUES (${input.viewId}, ${input.visitorId}, ${sessionId}, 'page_viewed', ${input.path}, true, ${CONSENT_VERSION})
    ON CONFLICT (id) DO NOTHING
  `;
  await sql`UPDATE sessions SET last_activity_at = now() WHERE id = ${sessionId}`;
  return { visitorId: input.visitorId, sessionId };
}

export async function touchActiveSession(visitorId: string, sessionId: string) {
  const sql = getSql();
  if (!sql) return false;

  const rows = (await sql`
    SELECT id, last_activity_at
    FROM sessions
    WHERE id = ${sessionId} AND visitor_id = ${visitorId}
  `) as Array<{ id: string; last_activity_at: string | Date }>;
  const session = rows[0];
  if (!session || isSessionExpired(session.last_activity_at)) return false;

  await sql`UPDATE sessions SET last_activity_at = now() WHERE id = ${sessionId}`;
  return true;
}
