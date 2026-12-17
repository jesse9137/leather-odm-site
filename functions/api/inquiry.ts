/**
 * Optional Cloudflare Pages Function for handling ODM inquiry submissions.
 * Works automatically when deployed to Cloudflare Pages (free tier: 100,000 requests/day).
 *
 * To enable email delivery via Resend (free tier: 3,000 emails/month):
 * Add environment variables in Cloudflare Pages -> Settings -> Environment Variables:
 *   RESEND_API_KEY = re_xxxxxxxxx
 *   INQUIRY_TO_EMAIL = your-email@yourdomain.com
 *   INQUIRY_FROM_EMAIL = inquiries@yourdomain.com
 */

interface Env {
  RESEND_API_KEY?: string;
  INQUIRY_TO_EMAIL?: string;
  INQUIRY_FROM_EMAIL?: string;
}

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  try {
    const body = (await context.request.json()) as Record<string, string>;
    const { name, company, email, quantity, styleRef, message, website } = body;

    // Honeypot anti-spam check
    if (website) {
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (!name || !email || !message) {
      return new Response(JSON.stringify({ ok: false, error: 'Missing required fields' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (context.env.RESEND_API_KEY && context.env.INQUIRY_TO_EMAIL) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${context.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: context.env.INQUIRY_FROM_EMAIL || 'Atelier Véra <onboarding@resend.dev>',
          to: [context.env.INQUIRY_TO_EMAIL],
          reply_to: email,
          subject: `[ODM Inquiry] ${company || name}${styleRef ? ` · ${styleRef}` : ''}`,
          text: [
            `Name: ${name}`,
            `Company: ${company || '-'}`,
            `Email: ${email}`,
            `Quantity: ${quantity || '-'}`,
            `Style Reference: ${styleRef || '-'}`,
            '',
            'Message:',
            message,
          ].join('\n'),
        }),
      });

      if (!res.ok) {
        return new Response(JSON.stringify({ ok: false, error: 'Email relay failed' }), {
          status: 502,
          headers: { 'Content-Type': 'application/json' },
        });
      }

      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(
      JSON.stringify({
        ok: false,
        fallback: true,
        error: 'Configure RESEND_API_KEY in Cloudflare Pages or Web3Forms key in src/data/site.ts',
      }),
      {
        status: 501,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid request payload' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
