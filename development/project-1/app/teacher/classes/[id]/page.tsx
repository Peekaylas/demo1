import Link from 'next/link'
import { prisma } from '@/lib/prisma'

async function getClassDetails(id: string) {
    const cls = await prisma.class.findUnique({
        where: { id },
        include: {
            enrollments: {
                include: { student: true }
            }
        }
    })
    return cls
}

export default async function ClassDetailsPage(
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    const cls = await getClassDetails(id)

    if (!cls) return <div>Class not found</div>

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">{cls.name}</h1>
                    <p className="text-muted">{cls.stream} Stream</p>
                </div>
            </div>

            <div className="card overflow-hidden p-0">
                <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-3 font-medium text-gray-500">Student Name</th>
                            <th className="px-6 py-3 font-medium text-gray-500">Gender</th>
                            <th className="px-6 py-3 font-medium text-gray-500">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {cls.enrollments.map(enroll => (
                            <tr key={enroll.studentId} className="hover:bg-gray-50">
                                <td className="px-6 py-3 font-medium">{enroll.student.name}</td>
                                <td className="px-6 py-3 text-muted">{enroll.student.gender}</td>
                                <td className="px-6 py-3">
                                    <Link
                                        href={`/teacher/grades/new?studentId=${enroll.studentId}`}
                                        className="text-primary hover:underline font-medium"
                                    >
                                        + Record Grade
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {cls.enrollments.length === 0 && (
                    <div className="p-8 text-center text-muted">
                        No students enrolled in this class yet.
                    </div>
                )}
            </div>
        </div>
    )
}
