import type { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  const body = await request.formData();
  const image = body.get('image');

  if (!image) {
    return new Response(JSON.stringify({ error: 'No image provided' }), { status: 400 });
  }

  // forward to python backend
  const pythonRes = await fetch('http://localhost:5000/predict', {
    method: 'POST',
    body: body as any, // forward original form data
  });

  const data = await pythonRes.json();

  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json' },
  });
}
