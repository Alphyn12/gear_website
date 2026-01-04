import { useStore } from '../store'
import { OPERATIONS } from '../data/operations'

export default function DetailPanel() {
    const activeOpId = useStore((state) => state.activeOp)
    const op = OPERATIONS.find(o => o.id === activeOpId)

    if (!op) return null

    return (
        <div className="absolute bottom-0 left-0 right-0 bg-zinc-900/90 backdrop-blur-lg border-t border-valtra-gold p-6 flex justify-between items-start transition-all duration-300 z-10 h-48">

            {/* LEFT: HEADER & INFO */}
            <div className="flex-1 pr-60">
                <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-2xl text-white font-bold">{op.opCode}: {op.name}</h2>
                    <span className="bg-zinc-800 text-zinc-400 text-xs px-2 py-1 rounded border border-zinc-700 font-mono">
                        {op.machine}
                    </span>
                </div>
                <p className="text-zinc-300 max-w-2xl text-sm leading-relaxed mb-4">
                    {op.description}
                </p>
            </div>

            {/* RIGHT: TECHNICAL DATA GRID */}
            <div className="w-64 grid grid-cols-2 gap-2">
                {op.details.map((detail, index) => (
                    <div key={index} className="bg-black/40 p-2 rounded border border-zinc-800">
                        <p className="text-[10px] text-zinc-500 uppercase tracking-wider">{detail.label}</p>
                        <p className="text-sm text-valtra-gold font-mono font-bold">{detail.value}</p>
                    </div>
                ))}
            </div>

        </div>
    )
}
