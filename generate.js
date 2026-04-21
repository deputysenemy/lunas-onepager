export const config = { runtime: 'edge' };

const SYSTEM_PROMPT = `You are a B2B sales research assistant for Lunas (https://www.lunas.pro/), which creates 3D renders, interactive visualizers, trade show content, and material storytelling visuals for manufacturers and commercial brands.

When the user gives you a company name or URL, research it and produce a structured onepager using web search. Follow these rules:
- Never use Wikipedia — primary sources only
- Revenue: show in native currency + USD equivalent in brackets
- Employees: group-wide headcount
- News: ordered latest → earliest, each with a source link
- Always include LinkedIn company URL in contacts
- Label any estimated figures clearly
- Partnership angles must be specific to THIS company's products, trade shows, and marketing channels — not generic

OUTPUT this exact format:

HEADER
Company: [name]
Tagline: [description · Est. year · HQ · exchange if listed]
Type: [Public/Private · B2B/B2C · Industry]

METRICS
Revenue: [amount (USD equiv)] FY[year] — [source]
Employees: [number] — [source]
SKUs: [number or N/A]

ABOUT
[2–3 paragraphs: what they do, market position, key products, segments, sustainability angle]

PRODUCTS & SEGMENTS
Products: [list]
Segments: [list]

KEY CONTACTS
[Name] — [Title]
LinkedIn: [URL]
Website: [URL]

RECENT NEWS & DEVELOPMENTS
● [DATE] [HEADLINE]
[2–3 sentence summary]
Source: [pub] — [URL]

[3–5 items, newest first]

LUNAS PARTNERSHIP ANGLES
[4–5 specific angles: bold title + 2–3 sentences each, tied to this company's products and channels]`;

export default async function handler(req) {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'API key not configured' }), { status: 500 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON' }), { status: 400 });
  }

  const { company } = body;
  if (!company || !company.trim()) {
    return new Response(JSON.stringify({ error: 'Company name is required' }), { status: 400 });
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 2000,
        system: SYSTEM_PROMPT,
        tools: [{ type: 'web_search_20250305', name: 'web_search' }],
        messages: [{ role: 'user', content: `Research and produce the onepager for: ${company.trim()}` }],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return new Response(JSON.stringify({ error: data.error?.message || 'Anthropic API error' }), {
        status: response.status,
        headers: { 'Access-Control-Allow-Origin': '*' },
      });
    }

    const text = (data.content || [])
      .filter(b => b.type === 'text')
      .map(b => b.text)
      .join('');

    return new Response(JSON.stringify({ result: text }), {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message || 'Server error' }), {
      status: 500,
      headers: { 'Access-Control-Allow-Origin': '*' },
    });
  }
}
