import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { cookies } from 'next/headers'

const SESSION_COOKIE = 'school_sys_session'

export async function middleware(request: NextRequest) {
    const cookieStore = await cookies()
    const sessionCookie = cookieStore.get(SESSION_COOKIE)
    let session = null

    if (sessionCookie?.value) {
        try {
            session = JSON.parse(sessionCookie.value)
        } catch {
            // invalid session
        }
    }

    const { pathname } = request.nextUrl

    // 1. Protect Admin Routes
    if (pathname.startsWith('/admin')) {
        if (!session || session.role !== 'ADMIN') {
            return NextResponse.redirect(new URL('/login', request.url))
        }
    }

    // 2. Protect Teacher Routes
    if (pathname.startsWith('/teacher')) {
        if (!session || (session.role !== 'TEACHER' && session.role !== 'ADMIN')) {
            return NextResponse.redirect(new URL('/login', request.url))
        }
    }

    // 3. Prevent logged-in users from accessing Login page
    if (pathname === '/login' && session) {
        if (session.role === 'ADMIN') return NextResponse.redirect(new URL('/admin', request.url))
        if (session.role === 'TEACHER') return NextResponse.redirect(new URL('/teacher', request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/admin/:path*', '/teacher/:path*', '/login'],
}
