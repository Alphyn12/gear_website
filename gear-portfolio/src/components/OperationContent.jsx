import { useEffect } from "react"
import { useStore } from "../store"
import { OPERATIONS } from "../data/operations"
import ArFooter from "./ArFooter"
import ImageCarousel from "./ImageCarousel"
import ProjectIntro from "./ProjectIntro"

export default function OperationContent() {
    // Get ID from store
    const activeOpId = useStore((state) => state.activeOp)

    // Show Intro if ID is 'intro'
    if (activeOpId === 'intro') {
        return <ProjectIntro />
    }

    // Find the operation object
    const activeOp = OPERATIONS.find(op => op.id === activeOpId) || OPERATIONS[0]

    if (!activeOp) {
        return <div className="p-10 text-center text-red-500">Operasyon bulunamadı.</div>
    }

    return (
        <div className="flex-1 bg-white dark:bg-slate-900 relative flex flex-col min-h-0 overflow-y-auto transition-colors duration-300">
            {/* Scrollable Content Container */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8 p-8 max-w-7xl mx-auto w-full">

                {/* LEFT & CENTER COLUMNS (2/3) - Technical Documentation */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Header: Title & Machine Info */}
                    <div className="border-b border-slate-200 dark:border-slate-800 pb-6 transition-colors">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded shadow-sm">
                                {activeOp.opCode}
                            </span>
                            <span className="text-slate-400 dark:text-slate-500 text-sm font-mono">
                                {activeOp.id.padStart(3, '0')}
                            </span>
                        </div>
                        <h2 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight mb-2 transition-colors">
                            {activeOp.name}
                        </h2>
                        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm transition-colors">
                            <span className="material-icons-round text-base">precision_manufacturing</span>
                            <span className="font-medium">{activeOp.machine}</span>
                        </div>
                    </div>

                    {/* Main Description (Prose) */}
                    <div className="prose prose-slate dark:prose-invert prose-sm max-w-none transition-colors">
                        {/* We use whitespace-pre-line to respect newlines in the description string */}
                        <div className="whitespace-pre-line text-slate-600 dark:text-slate-300 leading-relaxed transition-colors">
                            {activeOp.description}
                        </div>
                    </div>

                    {/* Additional Notes or Warning Box if needed  */}

                </div>

                {/* RIGHT COLUMN (1/3) - Gallery */}
                <div className="lg:col-span-1 space-y-6 sticky top-6">
                    {/* Interactive Gallery */}
                    <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden shadow-md transition-colors duration-300">
                        <div className="bg-slate-50 dark:bg-slate-900 px-4 py-3 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center transition-colors">
                            <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Operasyon Görselleri</h4>
                            <span className="material-icons-round text-slate-400 dark:text-slate-500 text-sm">photo_library</span>
                        </div>

                        <div className="p-2">
                            <ImageCarousel images={activeOp.gallery || (activeOp.image ? [activeOp.image] : [])} />
                        </div>
                    </div>

                    {/* Info Card */}

                </div>

            </div>



            {/* Global AR Footer still active */}
            <ArFooter />

        </div>
    )
}
