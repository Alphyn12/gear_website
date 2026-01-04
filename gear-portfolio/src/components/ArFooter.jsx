import QRCode from "react-qr-code";

export default function ArFooter() {
    // Projeyi yayınladığında (Vercel vb.) burası gerçek URL olacak.
    // Şimdilik test için localhost veya yerel IP'ni kullanabilirsin ama
    // en sağlıklısı "window.location.href" kullanarak dinamik bırakmaktır.
    const currentUrl = window.location.href;

    return (
        <div className="fixed top-4 right-4 z-50 flex items-start gap-4 pointer-events-auto flex-row-reverse">

            {/* QR Kod Kutusu */}
            <div className="bg-white p-2 rounded-lg shadow-[0_0_20px_rgba(255,153,0,0.3)] group hover:scale-105 transition-transform duration-300">
                <div className="w-24 h-24">
                    <QRCode
                        value={currentUrl}
                        size={256}
                        style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                        viewBox={`0 0 256 256`}
                    />
                </div>
                <p className="text-black text-[10px] font-mono text-center mt-1 font-bold">
                    AR İLE İNCELE
                </p>
            </div>

            {/* Görünmez Model-Viewer (AR Motoru) */}
            {/* Bu bileşen, mobil cihazda açıldığında AR butonunu tetikler */}
            <model-viewer
                src="/models/finished.glb"
                ios-src="/models/finished.usdz"
                ar
                ar-modes="webxr scene-viewer quick-look"
                camera-controls
                tone-mapping="neutral"
                poster="poster.webp"
                shadow-intensity="1"
                style={{ display: 'none' }} // Masaüstünde gizli, mobilde tetiklenebilir
                id="ar-model"
            >
            </model-viewer>

            {/* Bilgi Baloncuğu */}
            <div className="bg-black/80 backdrop-blur text-white p-3 rounded-lg border-l-2 border-valtra-gold max-w-xs hidden md:block">
                <p className="text-xs font-mono text-gray-300">
                    <span className="text-valtra-gold font-bold">MOBİL DENEYİM:</span><br />
                    Bu QR kodu telefonunuzla taratarak Valtra dişlisini
                    <span className="text-white font-bold"> Artırılmış Gerçeklik (AR)</span>
                    ile masanızın üzerinde görüntüleyebilirsiniz.
                </p>
            </div>
        </div>
    );
}
