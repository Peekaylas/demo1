import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function GET() {
    try {
        const subjects = await prisma.subject.findMany({ orderBy: { name: 'asc' } })
        return NextResponse.json({ subjects })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch subjects' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const { name, code } = await request.json()
        const subject = await prisma.subject.create({
            data: { name, code }
        })
        return NextResponse.json({ subject })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create subject' }, { status: 500 })
    }
}
