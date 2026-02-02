import { prisma } from '@/lib/prisma'
import { createSession } from '@/lib/session'
import { NextResponse } from 'next/server'
import * as bcrypt from 'bcryptjs'

export async function POST(request: Request) {
    try {
        const { username, password } = await request.json()

        const user = await prisma.user.findUnique({
            where: { username },
        })

        if (!user || !user.passwordHash) {
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
        }

        const passwordsMatch = await bcrypt.compare(password, user.passwordHash)

        if (!passwordsMatch) {
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
        }

        await createSession(user.id, user.role)

        return NextResponse.json({ success: true, role: user.role })
    } catch (error) {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
