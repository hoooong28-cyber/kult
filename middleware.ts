import { NextRequest, NextResponse } from 'next/server';

// The entry links are public and depend on this one whitelisted parameter only.
export function middleware(request: NextRequest) {
  const values = request.nextUrl.searchParams.getAll('purpose');
  const purpose = values[0];
  if (values.length !== 1 || !['date', 'friends', 'solo'].includes(purpose)) {
    return NextResponse.next();
  }
  const destination = request.nextUrl.clone();
  destination.pathname = '/choose/' + purpose;
  destination.search = '';
  // Keep bookmarks (and the browser address bar) unchanged.
  return NextResponse.rewrite(destination);
}

export const config = { matcher: '/' };
