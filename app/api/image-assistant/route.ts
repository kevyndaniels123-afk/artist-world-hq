import { getVercelOidcToken } from '@vercel/oidc';

export const runtime = 'nodejs';
export const maxDuration = 60;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const prompt = String(body.prompt || '').trim().slice(0, 4000);
    if (!prompt) return Response.json({ error: 'Add an image description first.' }, { status: 400 });
    const token = await getVercelOidcToken();
    const response = await fetch('https://ai-gateway.vercel.sh/v1/images/generations', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'bfl/flux-3-image-klein', prompt, n: 1, size: '1024x1024' })
    });
    if (!response.ok) {
      const message = await response.text();
      console.error('AI image generation failed:', response.status, message);
      return Response.json({ error: 'Image generation failed. Check AI Gateway access and credits.' }, { status: 502 });
    }
    const result = await response.json();
    const encoded = result.data?.[0]?.b64_json;
    if (!encoded) return Response.json({ error: 'The image service returned no image.' }, { status: 502 });
    return Response.json({ image: 'data:image/png;base64,' + encoded });
  } catch (error) {
    console.error('AI image route error:', error);
    return Response.json({ error: 'The image assistant is temporarily unavailable.' }, { status: 503 });
  }
}
