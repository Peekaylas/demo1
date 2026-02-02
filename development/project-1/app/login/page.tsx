import LoginForm from '@/components/LoginForm'

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-blue-50">
            <div className="card w-full max-w-md p-8">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-primary mb-2">School System</h1>
                    <p className="text-muted">Sign in to manage your school</p>
                </div>
                <LoginForm />
            </div>
        </div>
    )
}
