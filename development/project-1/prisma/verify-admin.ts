import { PrismaClient } from '@prisma/client'
import * as bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
    const admin = await prisma.user.findUnique({
        where: { username: 'admin' }
    })

    console.log('Current Admin User:', admin)

    if (!admin) {
        console.log('Admin not found. Creating...')
        const passwordHash = await bcrypt.hash('admin123', 10)
        await prisma.user.create({
            data: {
                username: 'admin',
                passwordHash,
                role: 'ADMIN'
            }
        })
        console.log('Admin created.')
    } else {
        // Verify password functionality
        const match = await bcrypt.compare('admin123', admin.passwordHash)
        console.log('Password Match for "admin123":', match)

        if (!match) {
            console.log('Password mismatch. Resetting...')
            const passwordHash = await bcrypt.hash('admin123', 10)
            await prisma.user.update({
                where: { username: 'admin' },
                data: { passwordHash }
            })
            console.log('Password reset to "admin123".')
        }
    }
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
