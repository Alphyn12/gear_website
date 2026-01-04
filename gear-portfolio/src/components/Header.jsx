import ThemeToggle from './ThemeToggle'

export default function Header() {
    return (
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 shrink-0 sticky top-0 z-20 transition-colors duration-300">
            <div className="flex items-center gap-3">
                {/* Placeholder Icon or Logo */}
                <div className="text-primary dark:text-blue-500">
                    <svg xmlns="http://www.w3.org/2000/svg" height="32" viewBox="0 -960 960 960" width="32" fill="currentColor">
                        <path d="M440-183v-274L200-596v274l240 139Zm80 0 240-139v-274L520-457v274Zm-80 92L160-252q-19-11-29.5-29T120-321v-318q0-22 10.5-40t29.5-29l280-161q19-11 40-11t40 11l280 161q19 11 29.5 29t10.5 40v318q0 22-10.5 40T800-252L520-91q-19 11-40 11t-40-11Zm200-528 229-132-229-132-229 132 229 132Z" />
                    </svg>
                </div>
                <div>
                    <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white transition-colors">VALTRA GEAR BOX</h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-mono transition-colors">TOPLAM OPERASYON FORMU</p>
                </div>
            </div>

            <div>
                <ThemeToggle />
            </div>
        </header>
    )
}
