import Link from 'next/link'
import { prisma } from '@/lib/prisma'

async function getClasses() {
    const classes = await prisma.class.findMany({
        orderBy: { name: 'asc' },
        include: {
            teacher: true,
            _count: { select: { enrollments: true } }
        }
    })
    return classes
}

export default async function ClassesPage() {
    const classes = await getClasses()

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Classes & Streams</h1>
                <Link href="/admin/classes/new" className="btn btn-primary">
                    + Create Class
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {classes.map(cls => (
                    <div key={cls.id} className="card hover:shadow-lg transition-shadow">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-lg font-bold">{cls.name}</h3>
                                <span className="text-sm font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
                                    {cls.stream} Stream
                                </span>
                            </div>
                            <span className="text-2xl font-bold text-gray-300">
                                {cls._count.enrollments}
                            </span>
                        </div>

                        <div className="border-t border-gray-100 pt-4 mt-2">
                            <p className="text-sm text-muted">Class Teacher</p>
                            <p className="font-medium">{cls.teacher?.name || 'Unassigned'}</p>
                        </div>

                        <div className="mt-4 flex justify-end">
                            <Link href={`/admin/classes/${cls.id}`} className="text-sm text-primary hover:underline">
                                Manage Students →
                            </Link>
                        </div>
                    </div>
                ))}

                {classes.length === 0 && (
                    <div className="col-span-full text-center py-12 text-muted bg-white rounded-xl border border-dashed">
                        No classes defined yet.
                    </div>
                )}
            </div>
        </div>
    )
}
