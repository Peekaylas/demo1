'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Sidebar({ role }: { role: 'ADMIN' | 'TEACHER' }) {
    const pathname = usePathname()

    const links = role === 'ADMIN' ? [
        { href: '/admin', label: 'Overview' },
        { href: '/admin/students', label: 'Students' },
        { href: '/admin/teachers', label: 'Teachers' },
        { href: '/admin/classes', label: 'Grades / CBC' },
        { href: '/admin/finance', label: 'Finance' },
    ] : [
        { href: '/teacher', label: 'My Grades' },
        { href: '/teacher/students', label: 'Students' },
        { href: '/teacher/grades', label: 'Assessments' },
    ]

    return (
        <div className="w-64 h-screen fixed left-0 top-0 flex flex-col border-r border-white/20 bg-white/60 backdrop-blur-xl shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-50">
            <div className="p-6 border-b border-white/20">
                <h2 className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                    SchoolSys
                </h2>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {links.map((link) => {
                    const isActive = pathname === link.href
                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${isActive
                                ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30 translate-x-1'
                                : 'text-slate-600 hover:bg-white/50 hover:text-indigo-600 hover:translate-x-1'
                                }`}
                        >
                            {link.label}
                        </Link>
                    )
                })}
            </nav>

            <div className="p-4 border-t border-white/20">
                <button
                    onClick={async () => {
                        await fetch('/api/auth/logout', { method: 'POST' })
                        window.location.href = '/login'
                    }}
                    className="w-full text-left px-4 py-3 text-sm font-semibold text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                >
                    Sign Out
                </button>
            </div>
        </div>
    )
}
