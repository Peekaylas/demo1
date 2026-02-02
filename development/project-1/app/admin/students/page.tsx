import Link from 'next/link'
import { prisma } from '@/lib/prisma'

async function getStudents() {
    const students = await prisma.student.findMany({
        orderBy: { enrollmentDate: 'desc' }
    })
    return students
}

export default async function StudentsPage() {
    const students = await getStudents()

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Students</h1>
                <Link href="/admin/students/new" className="btn btn-primary">
                    + Enroll Student
                </Link>
            </div>

            <div className="card overflow-hidden p-0">
                <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-3 font-medium text-gray-500">Name</th>
                            <th className="px-6 py-3 font-medium text-gray-500">Gender</th>
                            <th className="px-6 py-3 font-medium text-gray-500">Parent Contact</th>
                            <th className="px-6 py-3 font-medium text-gray-500">Joined</th>
                            <th className="px-6 py-3 font-medium text-gray-500">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {students.map(student => (
                            <tr key={student.id} className="hover:bg-gray-50">
                                <td className="px-6 py-3 font-medium">{student.name}</td>
                                <td className="px-6 py-3 text-muted">{student.gender}</td>
                                <td className="px-6 py-3 text-muted">{student.parentContact || '-'}</td>
                                <td className="px-6 py-3 text-muted">
                                    {new Date(student.enrollmentDate).toLocaleDateString()}
                                </td>
                                <td className="px-6 py-3">
                                    <Link href={`/admin/students/${student.id}`} className="text-primary hover:underline">
                                        View
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {students.length === 0 && (
                    <div className="p-8 text-center text-muted">
                        No students enrolled yet.
                    </div>
                )}
            </div>
        </div>
    )
}
