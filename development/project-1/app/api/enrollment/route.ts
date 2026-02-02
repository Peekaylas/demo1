import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { studentId, classId, academicYear } = body

        const enrollment = await prisma.enrollment.create({
            data: {
                studentId,
                classId,
                academicYear
            },
            include: { class: true, student: true }
        })
        return NextResponse.json({ enrollment })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to enroll student' }, { status: 500 })
    }
}
