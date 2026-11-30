import OpenAI from 'openai';
import { getVercelOidcToken } from '@vercel/oidc';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const artist = String(body.artist || '').slice(0, 120);
    const bio = String(body.bio || '').slice(0, 500);
    const era = String(body.era || '').slice(0, 160);
    const brief = String(body.brief || '').slice(0, 3000);
    const mode = String(body.mode || 'complete').slice(0, 40);
    if (!artist || !brief.trim()) {
      return Response.json({ error: 'Add an artist name and describe what you want to create.' }, { status: 400 });
    }

    const token = await getVercelOidcToken();
    const client = new OpenAI({ apiKey: token, baseURL: 'https://ai-gateway.vercel.sh/v1' });
    const response = await client.chat.completions.create({
      model: 'openai/gpt-4o-mini',
      temperature: 0.8,
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content: 'You are the ARTIST WORLD HQ creative director and production assistant. Create practical, artist-specific website and merchandise plans. Return only valid JSON with keys: concept (string), theme (string), pages (array of objects with name, headline, body), products (array of objects with name, category, price, description, color, collection, sizes array), imagePrompts (array of objects with title, prompt), nextSteps (array of strings). For a website request create 4-7 pages. For merchandise create 4-8 realistic products. For complete requests do both. Include image prompts for hero photography, page visuals, and merch artwork. Never claim an image has been generated or placed. Keep artist identity, era and visual direction consistent. Prices must be numeric strings without currency symbols. Keep all content safe and commercially usable.'
        },
        {
          role: 'user',
          content: JSON.stringify({ artist, bio, era, mode, brief, instruction: 'Build a complete, cohesive creative package that can be applied to the artist workspace.' })
        }
      ]
    });
    const raw = response.choices[0]?.message?.content || '{}';
    const plan = JSON.parse(raw);
    return Response.json({ plan });
  } catch (error) {
    console.error('Creative assistant error:', error);
    return Response.json({ error: 'The AI creative assistant could not complete this request. Check the Vercel AI Gateway connection and try again.' }, { status: 503 });
  }
}
