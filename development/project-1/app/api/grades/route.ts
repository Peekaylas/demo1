import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
    const session = await getSession()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    // Find the teacher ID associated with this user
    const teacher = await prisma.teacher.findUnique({ where: { userId: session.userId } })
    // Admin can also record, but for now let's assume if teacher exists we use their ID.

    try {
        const body = await request.json()
        const { studentId, subjectId, score, term } = body

        const grade = await prisma.grade.create({
            data: {
                studentId,
                subjectId,
                score,
                term,
                recordedById: teacher?.id // Nullable if admin
            }
        })
        return NextResponse.json({ grade })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to record grade' }, { status: 500 })
    }
}
