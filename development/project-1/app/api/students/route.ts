import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function GET() {
    try {
        const students = await prisma.student.findMany({
            orderBy: { name: 'asc' },
            include: {
                enrollments: {
                    include: { class: true }
                }
            }
        })
        return NextResponse.json({ students })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch students' }, { status: 500 })
    }
}

export async function POST(request: Request) {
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

        const student = await prisma.student.create({
            data: {
                name,
                dateOfBirth: new Date(dateOfBirth),
                gender,
                address,
                parentName,
                parentContact,
                bloodType
            },
        })

        return NextResponse.json({ student })
    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: 'Failed to create student' }, { status: 500 })
    }
}
