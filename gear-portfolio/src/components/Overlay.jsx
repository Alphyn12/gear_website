import { Scroll } from '@react-three/drei'
import { useStore } from '../store'

const Section = ({ children, opacity = 1 }) => (
    <section
        style={{ opacity }}
        className="h-screen w-screen flex flex-col justify-center items-start p-10 md:p-20 pointer-events-none"
    >
        <div className="w-full md:w-1/2 glass-panel p-6 rounded-r-lg pointer-events-auto">
            {children}
        </div>
    </section>
)

export default function Overlay() {
    const setHighlightedFeature = useStore((state) => state.setHighlightedFeature)

    return (
        <Scroll html style={{ width: '100%' }}>
            {/* 1. HERO SECTION */}
            <Section>
                <h1 className="text-6xl font-bold font-mono text-white mb-4 tracking-tighter">VALTRA<br />303-102-10</h1>
                <h2 className="text-xl text-valtra-gold font-light border-b border-valtra-gold/30 pb-2 mb-4">
                    SAE 8620H Sementasyon Çeliğinden, Yüksek Performanslı Güç İletimine.
                </h2>
                <p className="text-sm text-gray-400 font-mono">
                    Bir Dişlinin Dijital Anatomisi
                </p>
            </Section>

            {/* 2. THE PROCESS: DOĞUŞ (Op. 10-30) */}
            <Section>
                <h2 className="text-4xl font-bold text-white mb-4">FAZ 1: DOĞUŞ & ŞEKİLLENDİRME</h2>
                <div className="space-y-4 font-mono text-sm">
                    <div className="border-l-2 border-red-500 pl-4 py-1">
                        <p className="text-red-400 font-bold text-lg">Op. 10 - 30: Sıcak Dövme</p>
                        <div className="grid grid-cols-2 gap-4 mt-2">
                            <div>
                                <p className="text-gray-400 text-xs">SICAKLIK</p>
                                <p className="text-white text-xl">1150°C</p>
                                <p className="text-gray-500 text-xs">İndüksiyon Isıtma</p>
                            </div>
                            <div>
                                <p className="text-gray-400 text-xs">KUVVET</p>
                                <p className="text-white text-xl">2500 TON</p>
                                <p className="text-gray-500 text-xs">Maxi Pres</p>
                            </div>
                        </div>
                    </div>

                    <p className="text-gray-300 italic text-xs leading-relaxed border-t border-gray-800 pt-2">
                        "Lif yapısının kesilmemesi için dövme yöntemi seçildi. Katmer (Lap) hatası riski MPI ile kontrol edildi."
                    </p>
                </div>
            </Section>

            {/* 3. PRECISION MACHINING (Op. 40-60) */}
            <Section>
                <h2 className="text-4xl font-bold text-white mb-4">FAZ 2: HASSAS İŞLEME</h2>
                <div className="space-y-6 font-mono">
                    {/* Hotspot Trigger 1 */}
                    <div
                        className="group cursor-pointer hover:bg-white/5 p-2 rounded transition-colors"
                        onMouseEnter={() => setHighlightedFeature('helical')}
                        onMouseLeave={() => setHighlightedFeature(null)}
                    >
                        <div className="flex items-center gap-2 mb-1">
                            <div className="w-2 h-2 bg-valtra-gold rounded-full animate-pulse" />
                            <h3 className="text-valtra-gold font-bold">Op. 40 Lorenz (Vargel)</h3>
                        </div>
                        <p className="text-xs text-gray-300 mb-2">
                            "Azdırma çakısı omuz yapısına çarpacağı için, bu bölge Lorenz pinyon çakısı ile işlendi."
                        </p>
                        <div className="flex gap-4 text-xs text-white bg-black/40 p-2 rounded">
                            <span>Z=19</span>
                            <span>Modül 2.75</span>
                            <span>25° Sol Helis</span>
                        </div>
                    </div>

                    {/* Hotspot Trigger 2 */}
                    <div
                        className="group cursor-pointer hover:bg-white/5 p-2 rounded transition-colors"
                        onMouseEnter={() => setHighlightedFeature('hobbing')}
                        onMouseLeave={() => setHighlightedFeature(null)}
                    >
                        <div className="flex items-center gap-2 mb-1">
                            <div className="w-2 h-2 bg-blue-500 rounded-full" />
                            <h3 className="text-blue-400 font-bold">Op. 20 Azdırma (Hobbing)</h3>
                        </div>
                        <p className="text-xs text-white">
                            Z=33, 30° Kavrama Açısı (Mukavemet için özel seçim)
                        </p>
                    </div>
                </div>
            </Section>

            {/* 4. HEAT TREATMENT (Op. 90) */}
            <Section>
                <h2 className="text-4xl font-bold text-white mb-4">FAZ 3: METALÜRJİK ZIRH</h2>
                <div className="relative font-mono text-sm space-y-4">
                    <div className="border-l-4 border-orange-600 pl-4">
                        <p className="text-orange-500 font-bold text-lg">Op. 90: Isıl İşlem</p>
                        <p className="text-white">Atmosfer Kontrollü Sementasyon</p>
                    </div>

                    <div className="space-y-4 mt-6">
                        <div className="flex justify-between items-center group cursor-help">
                            <span className="text-gray-400">Karbonizasyon (930°C)</span>
                            <span className="h-0.5 w-16 bg-gradient-to-r from-gray-700 to-red-600"></span>
                            <span className="text-red-500">Kritik</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-400">Difüzyon (860°C)</span>
                            <span className="h-0.5 w-16 bg-gray-700"></span>
                            <span className="text-gray-500">Proses</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-blue-300 font-bold">Yağda Soğutma (100°C)</span>
                            <span className="h-0.5 w-16 bg-blue-900"></span>
                            <span className="text-blue-300 animate-pulse">QUENCH</span>
                        </div>
                    </div>

                    <div className="bg-white/10 p-3 rounded mt-4 border border-white/20">
                        <p className="text-xs text-center text-white font-bold tracking-wider">
                            MARTENZİTİK DÖNÜŞÜM TAMAMLANDI
                        </p>
                        <div className="flex justify-around mt-2 text-center">
                            <div>
                                <p className="text-valtra-gold text-lg font-bold">61 HRC</p>
                                <p className="text-[10px] text-gray-400">Yüzey Sertliği</p>
                            </div>
                            <div>
                                <p className="text-white text-lg font-bold">0.78 mm</p>
                                <p className="text-[10px] text-gray-400">Sementasyon Derinliği</p>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>

            {/* 5. HARD TURNING & VALIDATION (Op. 110) */}
            <Section>
                <h2 className="text-4xl font-bold text-white mb-4">FAZ 4: HASSAS DOKUNUŞ & ONAY</h2>
                <div className="font-mono text-sm space-y-4">
                    <div
                        className="border-l-4 border-green-500 pl-4 mb-6 cursor-pointer hover:bg-white/5 p-2 rounded"
                        onMouseEnter={() => setHighlightedFeature('bore')}
                        onMouseLeave={() => setHighlightedFeature(null)}
                    >
                        <p className="text-green-400 font-bold text-lg">Op. 110: Sert Tornalama</p>
                        <p className="text-gray-300 text-xs mb-2">CBN (Kübik Bor Nitrür) Uç ile</p>
                        <div className="flex items-center gap-4">
                            <span className="text-white text-2xl font-bold">Ø40.025</span>
                            <span className="text-green-500 text-xs border border-green-500 px-2 py-0.5 rounded">25 Mikron Tolerans</span>
                        </div>
                        <p className="text-gray-400 text-xs italic mt-2">"Isıl işlem distorsiyonu giderildi. Taşlama kalitesinde yüzey."</p>
                    </div>

                    <h3 className="text-white font-bold border-b border-gray-700 pb-1 mb-2">KALİTE KONTROL (GMM)</h3>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                        <div
                            className="bg-black/40 p-2 rounded border border-gray-700 hover:border-red-500 transition-colors cursor-crosshair"
                            onMouseEnter={() => setHighlightedFeature('profile_error')}
                            onMouseLeave={() => setHighlightedFeature(null)}
                        >
                            <p className="text-gray-400">Profil Hatası (Fa)</p>
                            <p className="text-white font-bold">OK</p>
                        </div>
                        <div className="bg-black/40 p-2 rounded border-gray-700">
                            <p className="text-gray-400">Helis Hatası (FHB)</p>
                            <p className="text-white font-bold">OK</p>
                        </div>
                    </div>
                    <p className="text-[10px] text-gray-500 mt-2">
                        * Grafiklerin üzerine gelerek model üzerindeki karşılığını görebilirsiniz.
                    </p>
                </div>
            </Section>
        </Scroll>
    )
}
