'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function TeacherForm() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subjectSpecialty: '',
        username: '',
        password: '',
        salary: ''
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        const res = await fetch('/api/teachers', {
            method: 'POST',
            body: JSON.stringify(formData),
            headers: { 'Content-Type': 'application/json' }
        })

        if (res.ok) {
            router.push('/admin/teachers')
            router.refresh()
        } else {
            alert('Failed to hire teacher')
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                    <h3 className="text-sm font-bold text-gray-900 mb-2">Personal Details</h3>
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Full Name</label>
                    <input name="name" required className="input" value={formData.name} onChange={handleChange} />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Email</label>
                    <input name="email" type="email" required className="input" value={formData.email} onChange={handleChange} />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Phone</label>
                    <input name="phone" className="input" value={formData.phone} onChange={handleChange} />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Subject Specialty</label>
                    <input name="subjectSpecialty" className="input" value={formData.subjectSpecialty} onChange={handleChange} />
                </div>

                <div className="md:col-span-2 border-t pt-4 mt-2">
                    <h3 className="text-sm font-bold text-gray-900 mb-2">Account Credentials</h3>
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Username</label>
                    <input name="username" required className="input" value={formData.username} onChange={handleChange} />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Initial Password</label>
                    <input name="password" type="password" required className="input" value={formData.password} onChange={handleChange} />
                </div>

                <div className="md:col-span-2 border-t pt-4 mt-2">
                    <h3 className="text-sm font-bold text-gray-900 mb-2">Initial Contract</h3>
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Starting Salary</label>
                    <input name="salary" type="number" className="input" placeholder="0.00" value={formData.salary} onChange={handleChange} />
                </div>
            </div>

            <div className="flex justify-end pt-4">
                <button type="submit" disabled={loading} className="btn btn-primary">
                    {loading ? 'Processing...' : 'Hire Teacher'}
                </button>
            </div>
        </form>
    )
}
