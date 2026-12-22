import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'iea-persona',
    timestamp: new Date().toISOString(),
  });
}
