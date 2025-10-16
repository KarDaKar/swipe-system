import { NextApiRequest } from 'next';
import { NextResponse } from 'next/server';

export async function POST(req: NextApiRequest) {
  const parsedRequest = await req.json();

  const message = `
  <strong>🔔 Новая заявка!</strong>

  <strong>Имя:</strong> ${parsedRequest.name}
  <strong>Номер телефона:</strong> ${parsedRequest.phone}
  <strong>Телеграм:</strong> ${parsedRequest.telegram}
  <strong>Что пошло не так:</strong> ${parsedRequest.description}`;

  return NextResponse.json({ ok: true });
}
