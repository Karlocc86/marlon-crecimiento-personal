import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email } = req.body as { email?: string };

  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Invalid email' });
  }

  const apiKey = process.env.MAILCHIMP_API_KEY;
  const listId = process.env.MAILCHIMP_LIST_ID;
  const server = process.env.MAILCHIMP_SERVER_PREFIX;

  if (!apiKey || !listId || !server) {
    return res.status(500).json({ error: 'Mailchimp not configured' });
  }

  const url = `https://${server}.api.mailchimp.com/3.0/lists/${listId}/members`;

  const mcRes = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${Buffer.from(`anystring:${apiKey}`).toString('base64')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email_address: email,
      status: 'subscribed',
    }),
  });

  if (mcRes.status === 400) {
    const body = await mcRes.json() as { title?: string };
    if (body.title === 'Member Exists') {
      return res.status(200).json({ ok: true, already: true });
    }
    return res.status(400).json({ error: body.title ?? 'Bad request' });
  }

  if (!mcRes.ok) {
    return res.status(500).json({ error: 'Mailchimp error' });
  }

  return res.status(200).json({ ok: true });
}
