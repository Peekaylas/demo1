'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function ClassForm() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [teachers, setTeachers] = useState<any[]>([])
    const [formData, setFormData] = useState({
        name: '',
        stream: '',
        teacherId: ''
    })

    useEffect(() => {
        fetch('/api/teachers')
            .then(res => res.json())
            .then(data => setTeachers(data.teachers || []))
    }, [])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        const res = await fetch('/api/classes', {
            method: 'POST',
            body: JSON.stringify(formData),
            headers: { 'Content-Type': 'application/json' }
        })

        if (res.ok) {
            router.push('/admin/classes')
            router.refresh()
        } else {
            alert('Failed to create class')
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-xl bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <div>
                <label className="block text-sm font-medium mb-1">Class Name</label>
                <input
                    name="name"
                    placeholder="e.g. Grade 10"
                    required
                    className="input"
                    value={formData.name}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Stream</label>
                <input
                    name="stream"
                    placeholder="e.g. North"
                    required
                    className="input"
                    value={formData.stream}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Class Teacher</label>
                <select
                    name="teacherId"
                    className="input"
                    value={formData.teacherId}
                    onChange={handleChange}
                >
                    <option value="">Select a Teacher...</option>
                    {teachers.map(teacher => (
                        <option key={teacher.id} value={teacher.id}>
                            {teacher.name} ({teacher.subjectSpecialty})
                        </option>
                    ))}
                </select>
                <p className="text-xs text-muted mt-1">Optional. Can be assigned later.</p>
            </div>

            <div className="flex justify-end pt-4">
                <button type="submit" disabled={loading} className="btn btn-primary">
                    {loading ? 'Creating...' : 'Create Class'}
                </button>
            </div>
        </form>
    )
}
