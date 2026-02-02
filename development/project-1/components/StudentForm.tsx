'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function StudentForm() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        dateOfBirth: '',
        gender: 'MALE',
        address: '',
        parentName: '',
        parentContact: '',
        bloodType: ''
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        const res = await fetch('/api/students', {
            method: 'POST',
            body: JSON.stringify(formData),
            headers: { 'Content-Type': 'application/json' }
        })

        if (res.ok) {
            router.push('/admin/students')
            router.refresh()
        } else {
            alert('Failed to enroll student')
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium mb-1">Full Name</label>
                    <input
                        name="name"
                        required
                        className="input"
                        value={formData.name}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Date of Birth</label>
                    <input
                        name="dateOfBirth"
                        type="date"
                        required
                        className="input"
                        value={formData.dateOfBirth}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Gender</label>
                    <select name="gender" className="input" value={formData.gender} onChange={handleChange}>
                        <option value="MALE">Male</option>
                        <option value="FEMALE">Female</option>
                        <option value="OTHER">Other</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Blood Type</label>
                    <input
                        name="bloodType"
                        className="input"
                        placeholder="e.g. O+"
                        value={formData.bloodType}
                        onChange={handleChange}
                    />
                </div>

                <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-1">Home Address / Location</label>
                    <input
                        name="address"
                        className="input"
                        placeholder="Street, City, Area"
                        value={formData.address}
                        onChange={handleChange}
                    />
                </div>

                <div className="md:col-span-2 border-t pt-4 mt-2">
                    <h3 className="text-sm font-bold text-gray-900 mb-4">Guardian Information</h3>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Parent/Guardian Name</label>
                    <input
                        name="parentName"
                        className="input"
                        value={formData.parentName}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Contact Phone</label>
                    <input
                        name="parentContact"
                        className="input"
                        placeholder="+123..."
                        value={formData.parentContact}
                        onChange={handleChange}
                    />
                </div>
            </div>

            <div className="flex justify-end pt-4">
                <button type="submit" disabled={loading} className="btn btn-primary">
                    {loading ? 'Enrolling...' : 'Enroll Student'}
                </button>
            </div>
        </form>
    )
}
