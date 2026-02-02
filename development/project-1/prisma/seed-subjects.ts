import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    const subjects = ['Mathematics', 'English', 'Science', 'History', 'Geography']

    for (const name of subjects) {
        await prisma.subject.upsert({
            where: { name },
            update: {},
            create: { name }
        })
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
