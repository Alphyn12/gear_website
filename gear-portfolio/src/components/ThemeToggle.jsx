import { useStore } from '../store'

export default function ThemeToggle() {
    const theme = useStore((state) => state.theme)
    const toggleTheme = useStore((state) => state.toggleTheme)

    return (
        <button
            onClick={toggleTheme}
            className="p-2 rounded-full transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400"
            aria-label="Toggle Theme"
        >
            {theme === 'dark' ? (
                <span className="material-icons-round text-yellow-500 animate-in spin-in-180 duration-500">light_mode</span>
            ) : (
                <span className="material-icons-round text-slate-600 animate-in spin-in-180 duration-500">dark_mode</span>
            )}
        </button>
    )
}
