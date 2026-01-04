import { useStore } from '../store'
import { OPERATIONS } from '../data/operations'
import QRCode from "react-qr-code";

export default function ProjectIntro() {
    const setActiveOp = useStore((state) => state.setActiveOp)

    const handleStart = () => {
        // Start with the first real operation
        setActiveOp(OPERATIONS[0]?.id || '10')
    }

    return (
        <div className="flex-1 bg-white dark:bg-slate-900 relative flex flex-col min-h-0 overflow-y-auto transition-colors duration-300">
            {/* Hero Section - Adaptive Light/Dark */}
            <div className="relative bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white py-24 px-4 text-center overflow-hidden shrink-0 transition-colors duration-300">

                {/* Modern Background Effects - Adaptive */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100/50 via-slate-50 to-slate-50 dark:from-blue-900/40 dark:via-slate-900 dark:to-slate-900 pointer-events-none" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 dark:opacity-20 brightness-100 contrast-150 pointer-events-none mix-blend-overlay"></div>

                {/* Accents */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-500/10 dark:bg-blue-500/20 blur-[120px] rounded-full pointer-events-none mix-blend-multiply dark:mix-blend-screen opacity-50" />

                {/* Abstract Gear Element */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] dark:opacity-[0.03] pointer-events-none animate-[spin_60s_linear_infinite]">
                    <svg width="1000" height="1000" viewBox="0 0 24 24" fill="currentColor" className="text-slate-900 dark:text-white">
                        <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" />
                        <path fillRule="evenodd" clipRule="evenodd" d="M20.25 12C20.25 16.5563 16.5563 20.25 12 20.25C7.44365 20.25 3.75 16.5563 3.75 12C3.75 7.44365 7.44365 3.75 12 3.75C16.5563 3.75 20.25 7.44365 20.25 12ZM21.75 12C21.75 17.3848 17.3848 21.75 12 21.75C6.61522 21.75 2.25 17.3848 2.25 12C2.25 6.61522 6.61522 2.25 12 2.25C17.3848 2.25 21.75 6.61522 21.75 12Z" />
                    </svg>
                </div>

                <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">

                    {/* Glass Icon Container */}
                    <div className="mb-8 relative group">
                        <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-10 dark:opacity-20 group-hover:opacity-30 transition-opacity duration-500 rounded-full"></div>
                        <div className="w-20 h-20 bg-white/50 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-2xl flex items-center justify-center shadow-xl dark:shadow-2xl relative transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-blue-600 dark:text-blue-400 group-hover:text-blue-500 dark:group-hover:text-blue-300 transition-colors">
                                <circle cx="12" cy="12" r="3"></circle>
                                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                            </svg>
                        </div>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight font-sans drop-shadow-sm mb-6">
                        <span className="text-transparent bg-clip-text bg-gradient-to-b from-slate-900 to-slate-600 dark:from-white dark:to-slate-400">
                            BİR VİTES DİŞLİ ÇARKININ
                        </span>
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 dark:from-blue-400 dark:via-blue-500 dark:to-indigo-500 filter drop-shadow-[0_0_15px_rgba(59,130,246,0.2)] dark:drop-shadow-[0_0_25px_rgba(59,130,246,0.3)]">
                            İMALAT SÜRECİ
                        </span>
                    </h1>

                    <div className="flex items-center gap-3 px-4 py-2 bg-slate-100/50 dark:bg-white/5 backdrop-blur-sm border border-slate-200 dark:border-white/10 rounded-full text-slate-600 dark:text-slate-300 text-sm md:text-base font-medium tracking-wide">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        Valtra 303-102-10
                    </div>
                </div>
                {/* Gradient Fade to Bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-50 dark:from-slate-950 to-transparent pointer-events-none z-20"></div>
            </div>

            {/* Detailed Content Section */}
            <div className="bg-slate-50 dark:bg-slate-950 flex-1 p-6 md:p-12 transition-colors">
                {/* AR Experience Section (Floating - Blended) */}
                <div className="max-w-5xl mx-auto mb-8 mt-4">
                    <div className="relative overflow-hidden rounded-3xl p-6 md:p-10 transition-all duration-300">

                        {/* Soft Glow Backgrounds - Adjusted for Light Mode */}
                        <div className="absolute inset-0 bg-gradient-to-b from-blue-100/40 to-white/0 dark:from-blue-900/10 dark:to-transparent opacity-100 pointer-events-none"></div>
                        <div className="absolute -left-10 top-0 w-64 h-64 bg-blue-200/30 dark:bg-blue-500/10 blur-[80px] rounded-full pointer-events-none mix-blend-multiply dark:mix-blend-screen"></div>
                        <div className="absolute -right-10 bottom-0 w-64 h-64 bg-indigo-200/30 dark:bg-indigo-500/10 blur-[80px] rounded-full pointer-events-none mix-blend-multiply dark:mix-blend-screen"></div>

                        <div className="relative flex flex-col md:flex-row items-center gap-10 md:gap-16 z-10">

                            {/* QR Code - High Contrast for Light Mode */}
                            <div className="flex-shrink-0 relative group perspective-1000">
                                <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-full scale-110 opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>
                                <div className="relative bg-white dark:bg-slate-900/60 backdrop-blur-xl p-4 rounded-2xl border border-slate-200 dark:border-white/10 shadow-xl dark:shadow-[0_8px_32px_rgba(0,0,0,0.05)] group-hover:transform group-hover:rotate-y-6 group-hover:rotate-x-6 transition-transform duration-500">
                                    <QRCode
                                        value={typeof window !== 'undefined' ? window.location.href : ''}
                                        size={130}
                                        style={{ height: "auto", maxWidth: "100%", width: "130px" }}
                                        viewBox={`0 0 256 256`}
                                        className="rounded-lg opacity-100 dark:opacity-90 mix-blend-multiply dark:mix-blend-normal"
                                    />
                                    <div className="mt-3 flex items-center justify-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-500 animate-pulse"></span>
                                        <span className="text-[10px] font-bold tracking-[0.2em] text-slate-700 dark:text-slate-400 uppercase font-sans">SCAN AR</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex-1 text-center md:text-left space-y-5">
                                <div className="space-y-3">
                                    <div className="flex items-center justify-center md:justify-start gap-3 flex-wrap">
                                        <div className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-[10px] font-bold uppercase tracking-wider border border-blue-100 dark:border-blue-900/30">
                                            🚀 AR Deneyimi
                                        </div>
                                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/50 shadow-sm dark:shadow-none">
                                            <span className="text-[9px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wide flex items-center gap-2">
                                                <span className="flex -space-x-1">
                                                    <span className="material-icons-round text-sm">android</span>
                                                    <span className="material-icons-round text-sm">apple</span>
                                                </span>
                                                Uyumlu
                                            </span>
                                        </div>
                                    </div>

                                    <h3 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-none drop-shadow-sm">
                                        Masada <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">Canlandırın</span>
                                    </h3>

                                    <p className="text-slate-600 dark:text-slate-300 text-base md:text-lg leading-relaxed max-w-lg mx-auto md:mx-0 font-medium">
                                        Telefonunuzla taratın, Valtra dişlisinin dijital ikizini gerçek dünyada anında inceleyin.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="max-w-5xl mx-auto bg-white dark:bg-slate-900 p-8 md:p-12 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 transition-colors">


                    <div className="prose prose-lg prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 transition-colors">
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6 border-b border-slate-200 dark:border-slate-700 pb-2 transition-colors">
                            Proje Özeti
                        </h2>

                        <p className="text-justify leading-relaxed">
                            Bu çalışmanın uygulama sahasını oluşturan ve üretim metodolojisi detaylıca irdelenen makine elemanı; "VALTRA GEAR BOX" transmisyon sisteminin kritik bir bileşeni olan, literatürde geometrik karmaşıklığı nedeniyle "bileşik dişli" (compound gear) olarak sınıflandırılan <strong className="text-blue-600">303 102 10</strong> parça numaralı 1. Vites Dişlisidir. Tasarım parametreleri incelendiğinde, söz konusu parçanın tek bir gövde üzerinde hem eksenel yükleri ve gürültüyü minimize eden helisel dişli yapısını hem de vites geçiş dinamiklerini yöneten düz (spur) veya senkronize dişli geometrisini barındırdığı görülmektedir. Parça malzemesi olarak, diş kökü yorulma mukavemetini ve darbe tokluğunu garanti altına almak amacıyla endüstriyel standartlarda yüksek performanslı sementasyon çeliği olarak kabul edilen <strong>SAE 8620 H</strong> seçilmiştir. Bu malzeme tercihi, operasyon föyünde belirtilen ısıl işlem prosesi sonrasında diş yüzeylerinde yüksek aşınma direnci (58-62 HRC) sağlarken, çekirdek yapısının sünek kalarak dinamik şokları sönümlemesine olanak tanıyan metalürjik bir altyapı sunmaktadır.
                        </p>

                        <p className="text-justify leading-relaxed mt-4">
                            Parçanın "Toplam Operasyon Formu" üzerinden izlenen imalat akışı (Op. 10 - Op. 150), ham malzemenin nihai ürüne dönüşümünde "yumuşak talaşlı imalat", "ısıl işlem" ve "sert işlem" olmak üzere üç ana fazda kurgulanmıştır. İlk fazda, Op. 10 ve Op. 13 kodlu CNC torna operasyonları ile dövme taslağının referans yüzeyleri ve faturaları oluşturulmaktadır. Müteakiben, parçanın bileşik yapısı gereği iki farklı diş açma teknolojisi devreye girmektedir: Op. 20'de "Azdırma Tezgahı" (Hobbing) kullanılarak senkronize diş profilleri jenerasyon yöntemiyle açılırken, Op. 40'ta geometrik kısıtlamalar veya omuz yapısı nedeniyle azdırma çakısının yanaşamadığı bölgedeki ana dişler, "Lorenz" olarak bilinen Vargel (Gear Shaping) yöntemiyle işlenmektedir. Bu aşamada uygulanan Op. 60 Raspalama (Shaving) işlemi, ısıl işlem öncesi diş yüzey pürüzlülüğünü mikron mertebesine indirerek ve diş profilini modifiye ederek, sertleştirme sonrası oluşacak distorsiyon paylarını minimize etmeyi hedefler.
                        </p>

                        <p className="text-justify leading-relaxed mt-4">
                            Sürecin en kritik dönüşüm noktası, Op. 90 Isıl İşlem (Fırın) aşamasıdır. Burada parça, karbonca zengin atmosferde sementasyon işlemine tabi tutularak yüzey sertliği kazandırılır. Isıl işlem sonrası oluşan tufal ve oksit tabakası Op. 100 Kumlama ile temizlendikten sonra, sertleştirme kaynaklı kaçınılmaz geometrik bozulmalar (distorsiyon), Op. 110'da gerçekleştirilen "İç Çap ve Konik Çap Sert Tornalama" işlemiyle elimine edilir; bu adım, dişlinin şaft üzerindeki salgısını (run-out) doğrudan belirlediği için montaj kalitesi açısından hayati öneme sahiptir. Kalite güvence süreci ise, Op. 135 Red-Line testi ile dişli gürültü ve temas karakteristiğinin kontrol edilmesi ve nihai boyutsal ölçümlerle tamamlanarak parçanın montaja sevk edilmesiyle son bulur.
                        </p>
                    </div>

                    <div className="pt-10 flex justify-center">
                        <button
                            onClick={handleStart}
                            className="group relative inline-flex items-center justify-center px-8 py-3 font-bold text-white transition-all duration-200 bg-blue-600 font-lg rounded-full hover:bg-blue-700 hover:scale-105 hover:shadow-lg focus:outline-none ring-offset-2 focus:ring-2 ring-blue-500"
                        >
                            <span className="mr-2">Süreci İncele</span>
                            <span className="material-icons-round group-hover:translate-x-1 transition-transform">arrow_forward</span>
                        </button>
                    </div>

                </div>

                <footer className="text-center mt-12 mb-6 text-slate-400 text-sm">
                    &copy; 2024 Valtra Gear Box Project
                </footer>
            </div>
        </div>
    )
}
