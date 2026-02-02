import PaymentForm from '@/components/PaymentForm'

export default async function PaymentPage(
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Record Payment</h1>
            <PaymentForm studentId={id} />
        </div>
    )
}
