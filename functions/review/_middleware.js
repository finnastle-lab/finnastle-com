// HTTP Basic Auth for everything under /review/.
//
// Runs at the edge, so a crawler or an unauthenticated visitor gets a 401 and
// no HTML at all. This is the layer that actually protects the content; the
// branded gate inside the page is for the standalone file, which is emailed
// around and never passes through here.
//
// The password is a shared review credential, not a secret worth guarding:
// anyone given the link is given the password with it. Rotate it by editing
// REVIEW_PASSWORD, or move to Cloudflare Access if this ever needs real
// per-person auth and an audit trail.

const REVIEW_PASSWORD = 'bb';

const NOINDEX = 'noindex, nofollow, noarchive';

// Constant-time-ish compare. The password is low-value, but there is no reason
// to leak its length through an early return.
function matches(given, expected) {
  const a = new TextEncoder().encode(given);
  const b = new TextEncoder().encode(expected);
  let diff = a.length ^ b.length;
  const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i++) diff |= (a[i] ?? 0) ^ (b[i] ?? 0);
  return diff === 0;
}

function challenge() {
  return new Response(
    'This review link is private. Enter the password you were given.\n',
    {
      status: 401,
      headers: {
        'WWW-Authenticate': 'Basic realm="Beyond Bank review", charset="UTF-8"',
        'X-Robots-Tag': NOINDEX,
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    },
  );
}

export const onRequest = async ({ request, next }) => {
  const header = request.headers.get('Authorization') || '';
  if (!header.startsWith('Basic ')) return challenge();

  let decoded;
  try {
    decoded = atob(header.slice(6));
  } catch {
    return challenge();
  }

  // Any username. Only the password is checked.
  const password = decoded.slice(decoded.indexOf(':') + 1);
  if (!matches(password, REVIEW_PASSWORD)) return challenge();

  const upstream = await next();
  const response = new Response(upstream.body, upstream);
  response.headers.set('X-Robots-Tag', NOINDEX);
  // Not HttpOnly on purpose: the in-page gate reads this to skip asking twice.
  // It carries no secret, only the fact that the edge already said yes.
  response.headers.append(
    'Set-Cookie',
    'bb_review=1; Path=/review; Max-Age=43200; SameSite=Lax; Secure',
  );
  return response;
};
