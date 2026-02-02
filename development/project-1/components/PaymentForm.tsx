'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

export default function PaymentForm({ studentId }: { studentId: string }) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        amount: '',
        type: 'TUITION',
        method: 'MPESA',
        reference: ''
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        const res = await fetch('/api/payments', {
            method: 'POST',
            body: JSON.stringify({
                studentId,
                amount: parseFloat(formData.amount),
                type: formData.type,
                method: formData.method,
                reference: formData.reference
            }),
            headers: { 'Content-Type': 'application/json' }
        })

        if (res.ok) {
            router.back()
            router.refresh()
        } else {
            alert('Failed to record payment')
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="card space-y-6 max-w-lg">
            <h3 className="text-lg font-bold from-primary-gradient bg-clip-text text-transparent bg-gradient-to-r">Record New Payment</h3>

            <div>
                <label className="block text-sm font-medium mb-1">Amount (KES)</label>
                <div className="relative">
                    <span className="absolute left-3 top-3 text-gray-500 font-bold">KSh</span>
                    <input
                        name="amount"
                        type="number"
                        required
                        className="input pl-12"
                        placeholder="0.00"
                        value={formData.amount}
                        onChange={handleChange}
                    />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium mb-1">Payment Type</label>
                    <select name="type" className="input" value={formData.type} onChange={handleChange}>
                        <option value="TUITION">Tuition</option>
                        <option value="UNIFORM">Uniform</option>
                        <option value="ACTIVITY">Activity Fee</option>
                        <option value="OTHER">Other</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Method</label>
                    <select name="method" className="input" value={formData.method} onChange={handleChange}>
                        <option value="MPESA">M-Pesa</option>
                        <option value="BANK">Bank Transfer (Equity/KCB)</option>
                        <option value="CASH">Cash</option>
                        <option value="CHEQUE">Cheque</option>
                    </select>
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">
                    {formData.method === 'MPESA' ? 'M-Pesa Transaction Code' : 'Reference / Receipt No'}
                </label>
                <input
                    name="reference"
                    className="input"
                    placeholder={formData.method === 'MPESA' ? 'e.g. QK...123' : 'Transaction Ref'}
                    value={formData.reference}
                    onChange={handleChange}
                />
            </div>

            <div className="flex justify-end pt-4">
                <button type="submit" disabled={loading} className="btn btn-primary w-full">
                    {loading ? 'Processing...' : 'Record Payment'}
                </button>
            </div>
        </form>
    )
}
