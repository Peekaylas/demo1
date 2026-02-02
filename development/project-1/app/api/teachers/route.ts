import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'
import * as bcrypt from 'bcryptjs'
import { getSession } from '@/lib/session'

export async function POST(request: Request) {
    // 1. Check Admin Auth
    const session = await getSession()
    if (session?.role !== 'ADMIN') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    try {
        const body = await request.json()
        const {
            name,
            email,
            phone,
            subjectSpecialty,
            username,
            password, // Initial password
            salary
        } = body

        // 2. Hash Password
        const passwordHash = await bcrypt.hash(password, 10)

        // 3. Transaction: Create User -> Create Teacher -> Create Initial Salary (if provided)
        const result = await prisma.$transaction(async (tx) => {
            const user = await tx.user.create({
                data: {
                    username,
                    passwordHash,
                    role: 'TEACHER',
                }
            })

            const teacher = await tx.teacher.create({
                data: {
                    userId: user.id,
                    name,
                    email,
                    phone,
                    subjectSpecialty
                }
            })

            if (salary) {
                await tx.salary.create({
                    data: {
                        teacherId: teacher.id,
                        amount: parseFloat(salary),
                        month: new Date().toLocaleString('default', { month: 'long', year: 'numeric' }),
                        status: 'PENDING'
                    }
                })
            }

            return teacher
        })

        return NextResponse.json({ teacher: result })

    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: 'Failed to hire teacher' }, { status: 500 })
    }
}

export async function GET() {
    try {
        const teachers = await prisma.teacher.findMany({
            include: {
                user: { select: { username: true } },
                classes: true,
                _count: { select: { salaries: true } }
            }
        })
        return NextResponse.json({ teachers })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch teachers' }, { status: 500 })
    }
}
