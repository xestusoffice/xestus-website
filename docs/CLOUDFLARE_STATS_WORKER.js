/**
 * XESTUS Live Stats & Realtime Visitor API (Cloudflare Worker + Free Cloudflare D1)
 * -------------------------------------------------------------------------------
 * Tracks:
 *   1. Realtime Active Users (last 5 minutes sliding window)
 *   2. Today's Views & Unique Sessions (IST date: UTC+05:30)
 *   3. All-Time Total Views & Unique Sessions
 *
 * Free Tier Limits: 100,000 Worker requests/day & 100,000 D1 writes/day (FREE).
 * Zero PII / Zero Raw IPs stored. Cookie-free privacy-first counter.
 *
 * SETUP IN CLOUDFLARE DASHBOARD:
 *   Step 1: Storage & Databases -> D1 SQL Database -> Create database named: xestus_stats_db
 *   Step 2: Open xestus_stats_db -> Console -> Run the 2 SQL statements below:
 *
 *     CREATE TABLE IF NOT EXISTS stats_daily (
 *       day TEXT PRIMARY KEY,
 *       views INTEGER NOT NULL DEFAULT 0,
 *       uniques INTEGER NOT NULL DEFAULT 0
 *     );
 *     CREATE TABLE IF NOT EXISTS stats_active (
 *       sid TEXT PRIMARY KEY,
 *       day TEXT NOT NULL,
 *       last_seen INTEGER NOT NULL
 *     );
 *     CREATE TABLE IF NOT EXISTS stats_followers (
 *       fid TEXT PRIMARY KEY,
 *       created_at INTEGER NOT NULL
 *     );
 *
 *   Step 3: Workers & Pages -> Create Worker (name: xestus-stats) -> Paste this entire file -> Deploy.
 *   Step 4: Worker Settings -> Bindings -> Add -> D1 database -> Variable name: DB -> Select xestus_stats_db -> Save.
 */

const ALLOWED_ORIGINS = [
  'https://xestus.in',
  'https://www.xestus.in',
  'http://localhost',
  'http://127.0.0.1'
];

function getCorsHeaders(origin) {
  const allow = ALLOWED_ORIGINS.some(o => origin && origin.startsWith(o)) ? origin : 'https://xestus.in';
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
    'Content-Type': 'application/json; charset=utf-8'
  };
}

function getIstDay(nowMs) {
  const ist = new Date(nowMs + 19800000); // UTC + 5h30m
  return ist.toISOString().slice(0, 10);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const cors = getCorsHeaders(origin);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }

    if (!env.DB) {
      return new Response(JSON.stringify({ status: 'error', message: 'D1 binding DB not configured' }), { status: 500, headers: cors });
    }

    const nowSec = Math.floor(Date.now() / 1000);
    const today = getIstDay(Date.now());
    const cutoffSec = nowSec - 300; // 5-minute active window

    if (request.method === 'POST') {
      try {
        const body = await request.json().catch(() => ({}));
        const action = String(body.action || '').trim();
        const fid = String(body.fid || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48);

        if (action === 'follow' && fid) {
          try {
            await env.DB.prepare(
              'INSERT OR IGNORE INTO stats_followers (fid, created_at) VALUES (?, ?)'
            ).bind(fid, nowSec).run();
          } catch (_) {}
        } else if (action === 'unfollow' && fid) {
          try {
            await env.DB.prepare(
              'DELETE FROM stats_followers WHERE fid = ?'
            ).bind(fid).run();
          } catch (_) {}
        }

        const sid = String(body.sid || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48);
        if (sid && action !== 'follow' && action !== 'unfollow') {
          // Check if this browser session was already counted today
          const existing = await env.DB.prepare('SELECT day FROM stats_active WHERE sid = ?').bind(sid).first();
          const isNewToday = !existing || existing.day !== today;

          await env.DB.prepare(
            'INSERT INTO stats_active (sid, day, last_seen) VALUES (?, ?, ?) ON CONFLICT(sid) DO UPDATE SET day = excluded.day, last_seen = excluded.last_seen'
          ).bind(sid, today, nowSec).run();

          await env.DB.prepare(
            'INSERT INTO stats_daily (day, views, uniques) VALUES (?, 1, ?) ON CONFLICT(day) DO UPDATE SET views = views + 1, uniques = uniques + ?'
          ).bind(today, isNewToday ? 1 : 0, isNewToday ? 1 : 0).run();
        }
      } catch (_) {}
    }

    // Read aggregate totals (with optional periodic cleanup of sessions > 48h old)
    if (Math.random() < 0.05) {
      await env.DB.prepare('DELETE FROM stats_active WHERE last_seen < ?').bind(nowSec - 172800).run();
    }

    const [activeRow, todayRow, totalRow] = await Promise.all([
      env.DB.prepare('SELECT COUNT(*) AS c FROM stats_active WHERE last_seen >= ?').bind(cutoffSec).first(),
      env.DB.prepare('SELECT views, uniques FROM stats_daily WHERE day = ?').bind(today).first(),
      env.DB.prepare('SELECT COALESCE(SUM(views), 0) AS views, COALESCE(SUM(uniques), 0) AS uniques FROM stats_daily').first()
    ]);

    let followersCount = null;
    try {
      const fRow = await env.DB.prepare('SELECT COUNT(*) AS c FROM stats_followers').first();
      if (fRow && typeof fRow.c === 'number') followersCount = Number(fRow.c);
    } catch (_) {
      followersCount = null;
    }

    return new Response(JSON.stringify({
      status: 'ok',
      updatedAt: new Date().toISOString(),
      todayDate: today,
      realtimeOnline: Number(activeRow?.c || 0),
      today: {
        views: Number(todayRow?.views || 0),
        users: Number(todayRow?.uniques || 0)
      },
      total: {
        views: Number(totalRow?.views || 0),
        users: Number(totalRow?.uniques || 0)
      },
      followers: followersCount
    }), {
      status: 200,
      headers: {
        ...cors,
        'Cache-Control': 'public, max-age=15'
      }
    });
  }
};
