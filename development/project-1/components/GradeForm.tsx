'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

export default function GradeForm() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const studentId = searchParams.get('studentId')

    const [loading, setLoading] = useState(false)
    const [subjects, setSubjects] = useState<any[]>([])
    const [formData, setFormData] = useState({
        studentId: studentId || '',
        subjectId: '',
        score: '',
        term: 'Term 1'
    })

    useEffect(() => {
        fetch('/api/subjects')
            .then(res => res.json())
            .then(data => setSubjects(data.subjects || []))
    }, [])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        const res = await fetch('/api/grades', {
            method: 'POST',
            body: JSON.stringify({
                ...formData,
                score: parseFloat(formData.score)
            }),
            headers: { 'Content-Type': 'application/json' }
        })

        if (res.ok) {
            router.back() // Go back to student list
            router.refresh()
        } else {
            alert('Failed to record grade')
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-lg bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <div>
                <label className="block text-sm font-medium mb-1">Subject</label>
                <select
                    name="subjectId"
                    required
                    className="input"
                    value={formData.subjectId}
                    onChange={handleChange}
                >
                    <option value="">Select Subject...</option>
                    {subjects.map(sub => (
                        <option key={sub.id} value={sub.id}>{sub.name}</option>
                    ))}
                </select>
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Score</label>
                <input
                    name="score"
                    type="number"
                    required
                    className="input"
                    placeholder="0 - 100"
                    value={formData.score}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Term</label>
                <select name="term" className="input" value={formData.term} onChange={handleChange}>
                    <option value="Term 1">Term 1</option>
                    <option value="Term 2">Term 2</option>
                    <option value="Term 3">Term 3</option>
                </select>
            </div>

            <div className="flex justify-end pt-4">
                <button type="submit" disabled={loading} className="btn btn-primary">
                    {loading ? 'Recording...' : 'Save Grade'}
                </button>
            </div>
        </form>
    )
}
