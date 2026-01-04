import { useState } from 'react'
import { useStore } from '../store'
import { OPERATIONS } from '../data/operations'

export default function Sidebar() {
    const [searchQuery, setSearchQuery] = useState('')
    const activeOpId = useStore((state) => state.activeOp)
    const setActiveOp = useStore((state) => state.setActiveOp)

    // Filter operations based on search query
    const filteredOperations = OPERATIONS.filter(op => {
        const query = searchQuery.toLowerCase()
        return (
            op.name.toLowerCase().includes(query) ||
            op.opCode.toLowerCase().includes(query) ||
            op.id.includes(query)
        )
    })

    return (
        <aside className="w-80 shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col overflow-y-auto h-full transition-colors duration-300">
            {/* Search Header */}
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 sticky top-0 z-10 transition-colors">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Operasyon Listesi</h2>
                <div className="relative">
                    <span className="material-icons-round absolute left-2 top-2.5 text-slate-400 text-sm">search</span>
                    <input
                        className="w-full pl-8 pr-3 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-md focus:ring-1 focus:ring-primary focus:border-primary dark:text-white outline-none transition-colors shadow-sm"
                        placeholder="Operasyon ara..."
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            {/* Navigation List */}
            <nav className="flex-1 p-2 space-y-1">
                {/* Intro Link */}
                <button
                    onClick={() => setActiveOp('intro')}
                    className={`w-full group flex items-center gap-3 p-3 rounded-md transition-all text-left border-l-4 ${activeOpId === 'intro'
                        ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800 border-transparent hover:border-blue-500/30'
                        }`}
                >
                    <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                        <span className="material-icons-round">info</span>
                    </div>
                    <div>
                        <h3 className={`text-sm font-bold ${activeOpId === 'intro' ? 'text-blue-700 dark:text-blue-400' : 'text-slate-700 dark:text-slate-300'}`}>
                            PROJE ÖZETİ
                        </h3>
                        <p className="text-xs text-slate-400 dark:text-slate-500 font-mono">Genel Bilgi</p>
                    </div>
                </button>

                <div className="my-2 border-t border-slate-100 dark:border-slate-800 mx-2"></div>

                {filteredOperations.length === 0 ? (
                    <div className="p-4 text-center text-slate-400 text-sm">
                        Operasyon bulunamadı.
                    </div>
                ) : (
                    filteredOperations.map((op) => {
                        const isActive = activeOpId === op.id
                        // Special styling for Heat Treatment (Op 90)
                        const isCritical = op.id === '90'

                        return (
                            <button
                                key={op.id}
                                onClick={() => setActiveOp(op.id)}
                                className={`w-full group flex items-start gap-3 p-3 rounded-md transition-all text-left border-l-4 ${isActive
                                    ? isCritical
                                        ? 'bg-red-50 dark:bg-red-900/20 border-red-500'
                                        : 'bg-blue-50 dark:bg-blue-900/20 border-primary'
                                    : 'hover:bg-slate-50 dark:hover:bg-slate-800 border-transparent hover:border-primary/30'
                                    }`}
                            >
                                <div className="flex flex-col items-center min-w-[3rem]">
                                    <span className={`text-xs font-bold uppercase ${isActive ? (isCritical ? 'text-red-500 dark:text-red-400' : 'text-primary dark:text-blue-400') : 'text-slate-400 dark:text-slate-500'
                                        }`}>Op</span>
                                    <span className={`text-lg font-bold font-mono ${isActive ? (isCritical ? 'text-red-600 dark:text-red-400' : 'text-primary dark:text-blue-400') : 'text-slate-600 dark:text-slate-400'
                                        }`}>
                                        {op.opCode ? op.opCode.replace('OP ', '') : op.id}
                                    </span>
                                </div>

                                <div>
                                    <h3 className={`text-sm font-bold leading-tight ${isActive ? (isCritical ? 'text-red-700 dark:text-red-400' : 'text-slate-900 dark:text-white') : 'text-slate-700 dark:text-slate-300'
                                        }`}>
                                        {op.name}
                                    </h3>
                                    <p className={`text-xs mt-1 font-mono ${isActive ? (isCritical ? 'text-red-400 dark:text-red-300' : 'text-slate-500 dark:text-slate-400') : 'text-slate-400 dark:text-slate-500'
                                        }`}>
                                        {op.machine}
                                    </p>
                                </div>
                            </button>
                        )
                    })
                )}

            </nav>
        </aside >
    )
}
