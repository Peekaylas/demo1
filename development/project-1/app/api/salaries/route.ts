import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'
import { NextResponse } from 'next/server'

async function checkAdmin() {
    const session = await getSession()
    return session?.role === 'ADMIN'
}

export async function GET() {
    if (!await checkAdmin()) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })

    try {
        const salaries = await prisma.salary.findMany({
            include: { teacher: true },
            orderBy: { paymentDate: 'desc' }
        })
        return NextResponse.json({ salaries })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch salaries' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    if (!await checkAdmin()) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })

    try {
        const { teacherId, amount, month } = await request.json()
        const salary = await prisma.salary.create({
            data: {
                teacherId,
                amount: parseFloat(amount),
                month,
                status: 'PAID'
            }
        })
        return NextResponse.json({ salary })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to pay salary' }, { status: 500 })
    }
}
