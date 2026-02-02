'use client'

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
)

export default function PerformanceChart({ grades }: { grades: any[] }) {
    const data = {
        labels: grades.map(g => g.subject.name),
        datasets: [
            {
                label: 'Score',
                data: grades.map(g => g.score),
                backgroundColor: 'rgba(99, 102, 241, 0.5)',
                borderColor: 'rgb(99, 102, 241)',
                borderWidth: 1,
            },
        ],
    }

    const options = {
        responsive: true,
        plugins: {
            legend: { position: 'top' as const },
            title: { display: true, text: 'Academic Performance' },
        },
        scales: {
            y: { beginAtZero: true, max: 100 }
        }
    }

    return <Bar options={options} data={data} />
}
