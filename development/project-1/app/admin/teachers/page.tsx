import Link from 'next/link'
import { prisma } from '@/lib/prisma'

async function getTeachers() {
    const teachers = await prisma.teacher.findMany({
        orderBy: { name: 'asc' },
        include: {
            classes: true
        }
    })
    return teachers
}

export default async function TeachersPage() {
    const teachers = await getTeachers()

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Teachers</h1>
                <Link href="/admin/teachers/new" className="btn btn-primary">
                    + Hire Teacher
                </Link>
            </div>

            <div className="card overflow-hidden p-0">
                <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-3 font-medium text-gray-500">Name</th>
                            <th className="px-6 py-3 font-medium text-gray-500">Subject</th>
                            <th className="px-6 py-3 font-medium text-gray-500">Email</th>
                            <th className="px-6 py-3 font-medium text-gray-500">Classes</th>
                            <th className="px-6 py-3 font-medium text-gray-500">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {teachers.map(teacher => (
                            <tr key={teacher.id} className="hover:bg-gray-50">
                                <td className="px-6 py-3 font-medium">{teacher.name}</td>
                                <td className="px-6 py-3 text-muted">{teacher.subjectSpecialty || '-'}</td>
                                <td className="px-6 py-3 text-muted">{teacher.email || '-'}</td>
                                <td className="px-6 py-3 text-muted">
                                    <span className="bg-indigo-50 text-primary px-2 py-1 rounded-full text-xs font-bold">
                                        {teacher.classes.length}
                                    </span>
                                </td>
                                <td className="px-6 py-3">
                                    <Link href={`/admin/teachers/${teacher.id}`} className="text-primary hover:underline">
                                        View
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {teachers.length === 0 && (
                    <div className="p-8 text-center text-muted">
                        No teachers hired yet.
                    </div>
                )}
            </div>
        </div>
    )
}
