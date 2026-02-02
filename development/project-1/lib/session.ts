import { cookies } from 'next/headers'

const SESSION_COOKIE = 'school_sys_session'

export async function createSession(userId: string, role: string) {
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days
    const sessionData = JSON.stringify({ userId, role, expiresAt })

    const cookieStore = await cookies()
    cookieStore.set(SESSION_COOKIE, sessionData, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        expires: expiresAt,
        sameSite: 'lax',
        path: '/',
    })
}

export async function getSession() {
    const cookieStore = await cookies()
    const session = cookieStore.get(SESSION_COOKIE)

    if (!session?.value) return null

    try {
        const data = JSON.parse(session.value)
        if (new Date(data.expiresAt) < new Date()) {
            return null
        }
        return data as { userId: string; role: string; expiresAt: string }
    } catch {
        return null
    }
}

export async function deleteSession() {
    const cookieStore = await cookies()
    cookieStore.delete(SESSION_COOKIE)
}
