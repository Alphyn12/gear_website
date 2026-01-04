import Header from './Header'
import Sidebar from './Sidebar'

export default function DashboardLayout({ children }) {
    return (
        <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 font-sans transition-colors duration-300">
            <Header />

            <div className="flex flex-1 overflow-hidden h-[calc(100vh-4rem)]">
                <Sidebar />

                <main className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 p-6 md:p-8 lg:p-12 transition-colors duration-300">
                    {children}
                </main>
            </div>
        </div>
    )
}
