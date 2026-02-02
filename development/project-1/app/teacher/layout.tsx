import Sidebar from '@/components/Sidebar'

export default function TeacherLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar role="TEACHER" />
            <main className="flex-1 ml-64 p-8">
                {children}
            </main>
        </div>
    )
}
