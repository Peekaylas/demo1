import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'
import { redirect } from 'next/navigation'

async function getMyClasses() {
    const session = await getSession()
    if (!session) return [] // Middleware handles redirect, but safe fallback

    const teacher = await prisma.teacher.findUnique({
        where: { userId: session.userId },
        include: {
            classes: {
                include: { _count: { select: { enrollments: true } } }
            }
        }
    })

    return teacher?.classes || []
}

export default async function TeacherDashboard() {
    const classes = await getMyClasses()

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">My Classes</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {classes.map(cls => (
                    <div key={cls.id} className="card hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-lg font-bold">{cls.name}</h3>
                                <span className="text-sm font-medium text-gray-500">
                                    {cls.stream} Stream
                                </span>
                            </div>
                            <span className="text-2xl font-bold text-gray-300">
                                {cls._count.enrollments}
                            </span>
                        </div>

                        <div className="mt-4 flex justify-between items-center">
                            <span className="text-sm text-muted">Students Enrolled</span>
                            <Link href={`/teacher/classes/${cls.id}`} className="btn btn-primary text-xs">
                                Enter Grades
                            </Link>
                        </div>
                    </div>
                ))}

                {classes.length === 0 && (
                    <div className="col-span-full text-center py-12 text-muted bg-white rounded-xl border border-dashed">
                        You have not been assigned any classes yet.
                    </div>
                )}
            </div>
        </div>
    )
}
