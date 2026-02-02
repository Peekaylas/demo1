import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> } // Params is a Promise in Next.js 15+
) {
    const { id } = await params
    try {
        const student = await prisma.student.findUnique({
            where: { id },
            include: {
                enrollments: { include: { class: true } },
                grades: { include: { subject: true } },
                payments: true
            }
        })

        if (!student) {
            return NextResponse.json({ error: 'Student not found' }, { status: 404 })
        }

        return NextResponse.json({ student })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch student' }, { status: 500 })
    }
}

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    try {
        const body = await request.json()
        const {
            name,
            dateOfBirth,
            gender,
            address,
            parentName,
            parentContact,
            bloodType
        } = body

        const student = await prisma.student.update({
            where: { id },
            data: {
                name,
                dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
                gender,
                address,
                parentName,
                parentContact,
                bloodType
            },
        })

        return NextResponse.json({ student })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update student' }, { status: 500 })
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    try {
        await prisma.student.delete({
            where: { id },
        })
        return NextResponse.json({ success: true })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete student' }, { status: 500 })
    }
}
