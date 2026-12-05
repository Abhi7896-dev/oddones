// Supabase Edge Function: notify-interest
// Deploy with: supabase functions deploy notify-interest
// Set secrets:
//   supabase secrets set RESEND_API_KEY=re_xxx OWNER_EMAIL=you@example.com

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { type = 'interest', payload = {} } = await req.json();
    const resendKey = Deno.env.get('RESEND_API_KEY');
    const ownerEmail = Deno.env.get('OWNER_EMAIL');

    if (!resendKey || !ownerEmail) {
      return new Response(
        JSON.stringify({ ok: true, skipped: 'RESEND_API_KEY or OWNER_EMAIL not set' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const subject =
      type === 'order'
        ? `ODD ON≡ New COD Order: ${payload.order_ref || ''}`
        : type === 'support'
        ? `ODD ON≡ Support Message: ${payload.topic || ''}`
        : `ODD ON≡ New Interest: ${payload.product_name || payload.category || 'Drop 001'}`;

    const html = `
      <div style="font-family: sans-serif; line-height: 1.6; color: #111;">
        <h2>${subject}</h2>
        <pre style="background: #f5f4ef; padding: 16px; border: 1px solid #ddd;">${JSON.stringify(payload, null, 2)}</pre>
      </div>
    `;

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'ODD ONE <onboarding@resend.dev>',
        to: [ownerEmail],
        subject,
        html,
      }),
    });

    const data = await res.json();
    return new Response(JSON.stringify({ ok: res.ok, data }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: String(err) }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
