// SoundCloud needs a client secret, so the code-for-token swap happens here.
// Set SOUNDCLOUD_CLIENT_ID and SOUNDCLOUD_CLIENT_SECRET in Vercel's environment variables.
module.exports = async (req, res) => {
  const id = process.env.SOUNDCLOUD_CLIENT_ID, secret = process.env.SOUNDCLOUD_CLIENT_SECRET;
  res.setHeader('Cache-Control', 'no-store');
  if (!id || !secret) return res.status(200).json({ clientId: '' });
  if (req.method === 'GET') return res.status(200).json({ clientId: id });
  if (req.method !== 'POST') return res.status(405).end();
  const { code, verifier, redirect } = req.body || {};
  if (![code, verifier, redirect].every(v => typeof v === 'string' && v.length < 2000)) return res.status(400).json({ error: 'bad request' });
  const r = await fetch('https://secure.soundcloud.com/oauth/token', {
    method: 'POST',
    headers: { accept: 'application/json; charset=utf-8' },
    body: new URLSearchParams({ grant_type: 'authorization_code', client_id: id, client_secret: secret, redirect_uri: redirect, code_verifier: verifier, code }),
  });
  if (!r.ok) return res.status(502).json({ error: 'sign-in failed' });
  const { access_token } = await r.json();
  return res.status(200).json({ access_token });
};
