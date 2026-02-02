export default function AdminDashboard() {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card">
                    <h3 className="text-sm font-medium text-muted">Total Students</h3>
                    <p className="text-3xl font-bold mt-2">Loading...</p>
                </div>
                <div className="card">
                    <h3 className="text-sm font-medium text-muted">Total Teachers</h3>
                    <p className="text-3xl font-bold mt-2">Loading...</p>
                </div>
                <div className="card">
                    <h3 className="text-sm font-medium text-muted">Monthly Revenue</h3>
                    <p className="text-3xl font-bold mt-2 text-success">Loading...</p>
                </div>
            </div>

            <div className="card h-96 flex items-center justify-center border-dashed">
                <p className="text-muted">Analytics Graph Placeholder</p>
            </div>
        </div>
    )
}
