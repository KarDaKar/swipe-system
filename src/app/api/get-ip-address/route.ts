import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // Получаем IP
  const ip =
    request.headers.get('x-forwarded-for') || request.ip || 'Unknown IP';

  // Получаем User-Agent
  const userAgent = request.headers.get('user-agent') || 'Unknown User-Agent';

  // Комбинируем для простого ID (можно хешировать)
  const deviceSignature = `${ip}-${userAgent}`;

  return NextResponse.json({
    ip,
    userAgent,
    deviceSignature,
  });
}
