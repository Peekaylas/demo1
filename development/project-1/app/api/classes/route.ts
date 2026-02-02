import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { name, stream, teacherId } = body

        const classRoom = await prisma.class.create({
            data: {
                name,
                stream,
                teacherId
            }
        })
        return NextResponse.json({ class: classRoom })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create class' }, { status: 500 })
    }
}

export async function GET() {
    try {
        const classes = await prisma.class.findMany({
            include: {
                teacher: { select: { name: true } },
                _count: { select: { enrollments: true } }
            }
        })
        return NextResponse.json({ classes })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch classes' }, { status: 500 })
    }
}
