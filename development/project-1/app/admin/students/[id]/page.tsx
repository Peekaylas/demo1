import { prisma } from '@/lib/prisma'
import PerformanceChart from '@/components/PerformanceChart'
import Link from 'next/link'

async function getStudent(id: string) {
    return await prisma.student.findUnique({
        where: { id },
        include: {
            grades: { include: { subject: true } },
            enrollments: { include: { class: true } },
            payments: { orderBy: { paymentDate: 'desc' } }
        }
    })
}

export default async function StudentDetailPage(
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    const student = await getStudent(id)

    if (!student) return <div>Student not found</div>

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">{student.name}</h1>
                <span className="text-sm bg-gray-100 px-3 py-1 rounded-full text-gray-600">
                    {student.gender}
                </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="card">
                    <h3 className="font-bold border-b pb-2 mb-4">Personal Info</h3>
                    <div className="space-y-2 text-sm">
                        <p><span className="text-muted">DoB:</span> {new Date(student.dateOfBirth).toLocaleDateString()}</p>
                        <p><span className="text-muted">Blood Type:</span> {student.bloodType || 'N/A'}</p>
                        <p><span className="text-muted">Address:</span> {student.address || 'N/A'}</p>
                        <p><span className="text-muted">Parent:</span> {student.parentName}</p>
                        <p><span className="text-muted">Contact:</span> {student.parentContact}</p>
                    </div>
                </div>

                <div className="card">
                    <h3 className="font-bold border-b pb-2 mb-4">Performance</h3>
                    {student.grades.length > 0 ? (
                        <PerformanceChart grades={student.grades} />
                    ) : (
                        <p className="text-muted text-center py-4">No grades recorded yet.</p>
                    )}
                </div>
            </div>

            <div className="card">
                <div className="flex justify-between items-center border-b pb-2 mb-4">
                    <h3 className="font-bold">Payment History</h3>
                    <Link href={`/admin/students/${id}/payment`} className="btn btn-primary text-xs py-1 px-3 no-underline">
                        + Record Payment
                    </Link>
                </div>
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr className="text-muted">
                            <th className="pb-2">Date</th>
                            <th className="pb-2">Type</th>
                            <th className="pb-2">Amount</th>
                            <th className="pb-2">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {student.payments.map(pay => (
                            <tr key={pay.id} className="border-t border-gray-50">
                                <td className="py-2">{new Date(pay.paymentDate).toLocaleDateString()}</td>
                                <td className="py-2 uppercase text-xs font-bold">{pay.type}</td>
                                <td className="py-2">${pay.amount.toFixed(2)}</td>
                                <td className="py-2">
                                    <span className={`text-xs px-2 py-0.5 rounded ${pay.status === 'COMPLETED' ? 'bg-green-100 text-green-700' : 'bg-yellow-100'
                                        }`}>
                                        {pay.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                        {student.payments.length === 0 && (
                            <tr><td colSpan={4} className="text-center py-2 text-muted">No payments found</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
