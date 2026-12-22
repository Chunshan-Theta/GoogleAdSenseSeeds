import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { getStats, listSubmissions } from '@/lib/db';

export async function GET(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const search = req.nextUrl.searchParams.get('search') || '';
  const typeId = req.nextUrl.searchParams.get('typeId') || 'ALL';
  const submissions = listSubmissions({ search, typeId });
  const stats = getStats();
  return NextResponse.json({ submissions, stats });
}
