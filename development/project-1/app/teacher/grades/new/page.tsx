import GradeForm from '@/components/GradeForm'
import { Suspense } from 'react'

export default function NewGradePage() {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Record Grade</h1>
            <Suspense fallback={<div>Loading...</div>}>
                <GradeForm />
            </Suspense>
        </div>
    )
}
