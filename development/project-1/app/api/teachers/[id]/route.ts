import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    try {
        const teacher = await prisma.teacher.findUnique({
            where: { id },
            include: {
                classes: true,
                salaries: { orderBy: { paymentDate: 'desc' } }
            }
        })

        if (!teacher) return NextResponse.json({ error: 'Teacher not found' }, { status: 404 })

        return NextResponse.json({ teacher })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch teacher' }, { status: 500 })
    }
}

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    try {
        const body = await request.json()
        const { name, email, phone, subjectSpecialty } = body

        const teacher = await prisma.teacher.update({
            where: { id },
            data: { name, email, phone, subjectSpecialty }
        })
        return NextResponse.json({ teacher })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update teacher' }, { status: 500 })
    }
}
