import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function GET() {
    try {
        const payments = await prisma.payment.findMany({
            include: { student: { select: { name: true } } },
            orderBy: { paymentDate: 'desc' }
        })
        return NextResponse.json({ payments })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch payments' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const { studentId, amount, type, reference, method } = await request.json()
        const payment = await prisma.payment.create({
            data: {
                studentId,
                amount: parseFloat(amount),
                type,
                reference,
                method
            }
        })
        return NextResponse.json({ payment })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to record payment' }, { status: 500 })
    }
}
