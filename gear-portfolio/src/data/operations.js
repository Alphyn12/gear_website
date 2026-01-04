export const OPERATIONS = [
    {
        id: '1',
        opCode: 'OP 01',
        name: 'SICAK DÖVME PROSESİ',
        machine: 'MAXI PRES',
        image: '/images/forging.png', // Main thumbnail
        gallery: [
            '/images/forging_photos/forging_01.png', '/images/forging_photos/forging_02.png', '/images/forging_photos/forging_03.png',
            '/images/forging_photos/forging_04.png', '/images/forging_photos/forging_05.png', '/images/forging_photos/forging_06.png',
            '/images/forging_photos/forging_07.png', '/images/forging_photos/forging_08.png', '/images/forging_photos/forging_09.png',
            '/images/forging_photos/forging_10.png', '/images/forging_photos/forging_11.png', '/images/forging_photos/forging_12.png',
            '/images/forging_photos/forging_13.png', '/images/forging_photos/forging_14.png', '/images/forging_photos/forging_15.jpg',
            '/images/forging_photos/forging_16.jpg', '/images/forging_photos/forging_17.jpg', '/images/forging_photos/forging_18.jpg',
            '/images/forging_photos/forging_19.jpg', '/images/forging_photos/forging_20.jpg', '/images/forging_photos/forging_21.jpg',
            '/images/forging_photos/forging_22.jpg', '/images/forging_photos/forging_23.jpg', '/images/forging_photos/forging_24.jpg',
            '/images/forging_photos/forging_25.jpg', '/images/forging_photos/forging_26.jpg', '/images/forging_photos/forging_27.jpg'
        ],
        description: `1.	DÖVME PROSESİ

Sıcak dövme, metalik malzemelerin mikroyapısal olarak yeniden kristalleşme sıcaklığının üzerine ısıtılarak, örs ve çekiç arasında veya rijit bir kalıp boşluğu içerisinde, yüksek basma kuvvetleri etkisiyle plastik deformasyona uğratılması işlemidir. Bu imalat yöntemi, talaşlı imalatın aksine malzeme liflerinin kesilmemesini, aksine parça geometrisine uygun olarak yönlenmesini sağlar. Bu durum, nihai ürünün mekanik mukavemetini, tokluğunu ve dinamik yüklere karşı yorulma direncini maksimize eder. Çalışma kapsamında incelenen 303 102 10 parça numaralı dişli taslağı, bir güç aktarma organı elemanı olarak yüksek tork altında çalışacağından, Balkan Çelik Dövme Sanayii tesislerinde "Kapalı Kalıpta Sıcak Dövme" (Impression-Die Forging) yöntemiyle imal edilmektedir.

1.1	Kalıp Tasarımı ve İmalat Metodolojisi

Sıcak dövme prosesinin başarısı ve ekonomikliği, metal akışını doğru yönlendiren ve yüksek basınçlara dayanabilen bir kalıp mühendisliğine bağlıdır. Kalıp tasarımı; nihai parça geometrisine ısıl büzülme (çekme) payları, çapak payı ve talaşlı imalat işleme paylarının eklenmesiyle başlar. Ancak tasarımın en kritik parametreleri, dövülen parçanın kalıptan deforme olmadan çıkmasını sağlayan yan yüzey eğimleri (Draft açıları) ve metalin köşelere dolarken yırtılmasını veya katlanmasını engelleyen köşe radyüsleridir.

1.1.1	Kalıp Montaj Mimarisi: Geçirmeli Kalıp Sistemleri

Sıcak dövme operasyonlarında, kalıp boşluğunda oluşan anlık iç basınçlar 1000 MPa seviyelerini aşabilmektedir. Tek parça (monoblok) çelikten imal edilen kalıplar, bu muazzam radyal gerilmelere maruz kaldığında, oluşan çekme gerilmeleri (tensile stress) nedeniyle erken çatlama veya "patlama" riski taşır. Bu riski elimine etmek ve kalıp maliyetlerini optimize etmek amacıyla, tesiste "Geçirmeli Kalıp" sistemi uygulanmaktadır.

Bu sistem temel olarak iki ana bileşenden oluşur:
1.	Çekirdek : Parçanın formunu taşıyan, yüksek sıcaklığa ve aşınmaya dayanıklı nitelikli sıcak iş takım çeliğinden imal edilen iç parça.
2.	Ana Kalıp / Hamil : Çekirdeği çevreleyen, genellikle daha tok ve ekonomik çelikten yapılan dış gövde.

İşletme sahasındaki uygulamada, bu iki bileşen birbirine mekanik bağlantı elemanları ile değil, ısıl genleşme ve sıkı geçme (interference fit) prensibiyle monte edilir. Ana kalıp (hamil) fırınlarda ısıtılarak genleşmesi sağlanır; ardından oda sıcaklığındaki "Çekirdek" kalıp, genleşmiş olan yuvasına yerleştirilir. Ana kalıp soğuyup büzülmeye çalıştığında, içerideki çekirdeği muazzam bir kuvvetle sıkarak üzerinde kalıcı bir "Ön Gerilme" oluşturur. Dövme işlemi sırasında parça kalıbı dışarıya doğru patlatmaya çalışırken, ana kalıbın uyguladığı bu büzülme baskısı bu kuvveti nötrler ve kalıbın ömrünü uzatır. Ayrıca çekirdek aşındığında, pres yardımıyla sadece iç kısım değiştirilerek ana gövde tekrar kullanılabilir, bu da sürdürülebilirlik sağlar.

1.1.2	Dalma Erozyon (EDM) ve Kalıp Doğrulama

Karmaşık geometrilere sahip dişli taslaklarının kalıp boşluklarını (negatif form) oluşturmak için Dalma Erozyon (Die Sinking EDM) yöntemi kullanılmaktadır. Bu süreçte, nihai parçanın formuna sahip "pozitif" modeller, yüksek elektriksel iletkenliği ve ısıl şok dayanımı nedeniyle Grafit malzemeden imal edilir. Grafit elektrotlar, sertleştirilmiş kalıp çeliğini mikron hassasiyetinde aşındırarak işler.

İmalatı tamamlanan kalıpların boyutsal doğruluğu, seri üretime geçilmeden önce Kükürt Dökümü yöntemiyle test edilir. Düşük erime sıcaklığına (115-120°C) sahip kükürt eriyiği kalıba dökülür; soğuma sırasındaki büzülme oranının ihmal edilebilir düzeyde olması sayesinde, donan kükürt numune kalıp boşluğunun birebir kopyasını verir.

1.2	Malzeme Karakterizasyonu ve Hazırlık

Üretimi gerçekleştirilen 303 102 10 numaralı parça için hammadde olarak SAE 8620H (DIN normunda 20NiCrMo2) sementasyon çeliği kullanılmaktadır. Bu malzeme, düşük karbon içeriği sayesinde merkezde yüksek tokluk sağlarken, yüzey sertleştirme işlemlerine uygunluğu ile dişli imalatında standarttır. Üretim süreci OP. 10 Testere Kesim operasyonu ile başlar. Uzun çubuklar halindeki hammadde, kütle korunum yasası gereği; parça hacmi, çapak hacmi ve tufal kaybı toplamına eşit olacak şekilde hassas boylarda kesilerek "takoz" (billet) haline getirilir.

1.3	Isıtma Rejimi ve Termal Kontrol

Plastik deformasyon kabiliyetinin artırılması ve akma gerilmesinin düşürülmesi için parçalar OP. 20 Isıtma operasyonuna tabi tutulur. Bu aşamada, konvansiyonel fırınlara kıyasla daha hızlı ve homojen ısınma sağlayan, böylece yüzeyde tufal (oksit) oluşumunu minimize eden İndüksiyonlu Isıtma Sistemleri tercih edilmektedir. 303 102 10 parça numaralı dişli taslağı için optimum dövme sıcaklığı 1150°C olarak belirlenmiştir. Sıcaklığın bu değerin üzerine çıkması tane büyümesine (grain growth), altında kalması ise kalıp doldurma problemlerine yol açabilir.

1.4	Triboloji ve Kalıp Yağlama Mekanizması

Dövme prosesinin en kritik yardımcı unsuru, 1100-1200°C sıcaklığındaki iş parçası ile yüzey sıcaklığı 200-300°C civarında olan kalıp arasındaki etkileşimi yöneten yağlama sistemidir. İşletmede, %10-20 oranında katı grafit içeren su bazlı kalıp yağlayıcıları kullanılmaktadır. Bu karışım,  hava destekli tabancalarla kalıp yüzeyine püskürtülür.
Sıcak kalıba temas eden yağlayıcıdaki su fazı hızla buharlaşarak kalıptan ısı çeker ve termal yorulmayı azaltır. Geriye kalan grafit filmi ise metal ile kalıp arasında bariyer oluşturarak sürtünme katsayısını düşürür. Bu sayede metalin kalıp boşluklarına, özellikle diş formunun derin bölgelerine rahat akışı sağlanır. Yağlayıcının homojenliği, pres yanındaki sürekli karıştırıcılı varillerde sağlanmaktadır.

1.5	Plastik Şekillendirme ve Katmer Hatası Analizi

Isıtılan ve yağlaması yapılan takoz, OP. 30 Dövme operasyonu için 2500 Ton kapasiteli Maxi Pres (Huta Zygmunt vb.) tezgahına alınır. Pres koçunun inmesiyle birlikte, alt ve üst kalıp blokları (ÖN markalı bloklar) kapanır ve malzeme yüksek basınç altında kalıp boşluğunu doldurur. Bu esnada, kalıp boşluğundan fazla olan malzeme dışarı taşarak "Çapak"  oluşturur. Çapak, kalıp ağzında sıkışarak içerideki hidrostatik basıncı artırır ve metalin en ince detaylara dolmasını sağlar.

Bu aşamada karşılaşılan en kritik hata "Katmer" (Lap/Fold) oluşumudur. Katmer; metalin kalıp içerisinde akarken, bir yüzeyin diğer bir yüzey üzerine katlanması ancak bu iki yüzeyin birbirine kaynamaması durumudur. Genellikle hatalı ön şekillendirme veya kalıp tasarımındaki yetersiz köşe radyüsleri nedeniyle oluşan türbülanslı akış sonucunda meydana gelir . Katmerler, malzeme içinde bir çatlak gibi davranarak yorulma ömrünü önemli şekilde düşürdüğünden, görsel kontrolün ötesinde manyetik testlerle tespit edilmelidir.

1.6	Çapak Alma

Dövme işlemi tamamlanan parça, henüz sıcaklığını korurken OP. 40 Çapak Alma operasyonuna sevk edilir. Bu işlem, genellikle ana dövme presinin yanında bulunan 250 Tonluk Eksantrik Preslerde gerçekleştirilir. Parçanın dış profiline uygun "dişi" bir kesme kalıbı ve parçayı iten "erkek" bir zımba kullanılarak, dövme sırasında oluşan çapak şeridi parçadan mekanik olarak ayrılır.

1.7	Dövme Sonrası Isıl İşlem: İzotermik Tavlama

Dövme işlemi sonrasında parça, heterojen bir soğuma geçmişine ve yüksek iç gerilmelere sahiptir. SAE 8620H malzemesinin sonraki talaşlı imalat operasyonlarında (diş açma vb.) optimum işlenebilirlik sunması için mikroyapısının düzenlenmesi gerekir. Bu parça özelinde, standart normalizasyon yerine "İzotermik Tavlama" yöntemi uygulanmaktadır.

İzotermik tavlamada parça, fırın içerisinde tekrar ostenitleme sıcaklığına (950°C ± 10°C) ısıtılır. Ardından, perlitik dönüşümün en verimli olduğu sıcaklık aralığına (600-700°C) kontrollü ve hızlı bir şekilde soğutularak bu sıcaklıkta bekletilir. Bu "sabit sıcaklıkta bekleme", tüm ostenit fazının homojen ve kaba perlitik yapıya dönüşmesini sağlar. Normalize işleminde (havada soğutma) parça kesit kalınlıklarına göre farklı sertlikler oluşabilirken; izotermik tavlama, parçanın tamamında eşdeğer sertlik ve yüksek işlenebilirlik  sağlayarak kesici takım ömrünü maksimize eder .

1.8	Yüzey Hazırlama ve Tahribatsız Muayene

Üretim sürecinin en kritik kalite kontrol adımı ise OP. 60 Manyetik Parçacık Testi (MPI) aşamasıdır. Özellikle değinilen katmer hatalarının ve ısıl işlem çatlaklarının tespiti için parça manyetik alana maruz bırakılır. Parça geometrisine uygun olarak hem dairesel hem de boyuna (doğrusal) akım uygulanarak manyetik akı kaçakları aranır. UV ışık altında yapılan incelemede, hatalı bölgelerde toplanan manyetik tozlar parlayarak kusurların %100 tespit edilmesini sağlar.

Isıl işlemden çıkan parçaların yüzeyinde oluşan sert demir oksit (tufal) tabakası, OP. 70 Kumlama işlemiyle temizlenir. Çelik bilyelerin yüksek hızla püskürtülmesiyle yapılan bu işlem, parçaya temiz bir yüzey kazandırır.`,
        details: [
            { label: 'Sıcaklık', value: '1150°C' },
            { label: 'Kuvvet', value: '2500 Ton' },
            { label: 'Yöntem', value: 'Kapalı Kalıp' }
        ],
        visualState: 'forged',
        camPos: [2, 0, 5]
    },
    {
        id: '5',
        opCode: 'OP 05',
        name: 'MALZEMEYİ KONTROL ET',
        machine: 'K.KONTROL',
        image: '/images/quality_control.png', // Added Image
        gallery: ['/images/quality_control.png'],
        description: `Üretim akış şemasının ilk adımı olan ve operasyon formunda Op. No: 05 kodu ile tanımlanan "Malzeme Kontrol Et" talimatı; basit bir görsel muayenenin ötesinde, tedarik edilen hammadde ile nihai ürünün beklenen mekanik performansı arasındaki korelasyonu garanti altına alan, metalürjik ve metrolojik doğrulamaların bütünüdür. Valtra şanzıman dişlisi için spesifiye edilen SAE 8620H (veya DIN normundaki karşılığı 20NiCrMo2) malzemesi, düşük karbonlu, nikel-krom-molibden alaşımlı bir sementasyon çeliğidir. Bu aşamada yapılan ilk kontrol, tedarikçi tarafından sağlanan "EN 10204 3.1 Malzeme Sertifikası"nın analiz edilerek, malzemenin kimyasal kompozisyonunun (C: %0.18-0.23, Mn: %0.70-0.90, Ni: %0.40-0.70 vb.) standart toleranslar dahilinde olduğunun teyit edilmesidir. Özellikle malzeme kodundaki "H" ibaresi (Hardenability), çeliğin "sertleşebilirlik bandının" garanti edildiğini simgeler; bu nedenle giriş kalite kontrolünde Jominy Uçtan Su Verme (Jominy End Quench) test raporlarının incelenmesi, Op. 90'daki ısıl işlem sonucunda hedeflenen yüzey ve çekirdek sertliğine ulaşılabilmesi için hayati öneme sahiptir.

Kimyasal doğrulamaya ek olarak, malzemenin mikroyapısal bütünlüğü ve "dövme akış çizgileri" incelenir. Dişli taslağı genellikle sıcak dövme yöntemiyle üretildiğinden, metalin lif yapısının diş geometrisine uygun olarak yönlenmesi, diş kökü yorulma direncini artıran en kritik faktördür. Laboratuvar ortamında numune üzerinde yapılan metalografik incelemelerde, malzemenin tane boyutu (Grain Size - genellikle ASTM No. 5-8 arası istenir) ve inklüzyon temizliği (ASTM E45 standardına göre sülfür, oksit, silikat kalıntıları) kontrol edilir. Metal matrisindeki aşırı segregasyonlar veya metal dışı kalıntılar, yüksek çevrimli yorulma ömrünü dramatik şekilde düşüreceği için bu aşamada tespit edilip elimine edilmelidir. Ayrıca, hammadde sertliğinin (genellikle 180-220 HB Brinell aralığında) kontrolü, sonraki tornalama ve azdırma operasyonlarında takım ömrünü ve kesme stabilitesini optimize etmek, "sıvama" veya aşırı takım aşınması risklerini önlemek adına zorunludur.

Son olarak, bu operasyon adımında taslağın geometrik uygunluğu (boyutsal kontrol) ve yüzey kusurları analiz edilir. Dövme işleminden kaynaklanabilecek katmerler, çatlaklar veya tufal batmaları, manyetik parçacık testi (MPI) veya görsel muayene yöntemleriyle taranır. Operasyon sayfasında belirtilen "Valtra Gear Box" standartlarına uygun olarak, dövme taslağının işleme paylarının Op. 10 ve sonrasındaki operasyonlar için yeterli olup olmadığı kumpas ve mastarlar ile doğrulanır. Bu aşamadaki titiz bir eleme süreci, hatalı bir malzemenin üretim hattına girerek katma değer eklenmiş halde hurdaya ayrılmasını önleyerek, "kalitesizlik maliyetini" kaynağında engeller.`,
        details: [
            { label: 'Revizyon', value: '-' },
            { label: 'Kontrol', value: 'Spektral' }
        ],
        visualState: 'forged',
        camPos: [0, 0, 6]
    },
    {
        id: '10',
        opCode: 'OP 10',
        name: 'TORNA 1. TARAF',
        machine: 'CNC TORNA',
        image: '/images/turning.png', // Added image here too
        gallery: ['/images/turning.png'],
        description: `Üretim sürecinin ilk talaşlı imalat adımı olan ve CNC Torna tezgahında gerçekleştirilen Op. 10, dövme taslağının nihai parça geometrisine dönüştürülmesindeki en kritik referans oluşturma aşamasıdır. Operasyon sayfasındaki talimatlar ve teknik resim verileri incelendiğinde, bu aşamanın temel amacının; ham dövme parçayı "dayama" yüzeyinden referans alıp dış çapından sıkarak, parçanın bir yüzündeki alın yüzeyini, dış çap faturalarını ve iç çap havuzunu mikron mertebesindeki hassasiyetle işlemek olduğu görülmektedir. Operasyon, özellikle Ø 39.72 - Ø 39.68 mm aralığındaki kritik toleransın sağlanması ve ⊥ 0.050 diklik toleransının garanti edilmesi üzerine kurgulanmıştır; zira bu yüzeyler, sonraki operasyonlarda parçanın bağlanacağı "datum" (referans) noktaları olacaktır.

Kesme rejimi ve takım teknolojisi açısından süreç analiz edildiğinde, operasyonun beş farklı kesici takım ile optimize edilmiş bir döngüde tamamlandığı görülmektedir. Kaba talaş kaldırma işlemi, yüksek mukavemetli Q5CNMG120408MW9125 kodlu karbür uç ile 275 m/dak kesme hızında ve 0.287 mm/dev ilerleme ile gerçekleştirilerek dövme kabuğu hızla uzaklaştırılırken; hassas profil işleme ve finiş operasyonu için daha sivri uç radyusuna sahip Q5DNMG150604-61GC uç, 300 m/dak gibi yüksek bir kesme hızına çıkarılarak yüzey pürüzlülüğünün teknik resimde istenen Ra 1.6 seviyesinde kalması sağlanır. İç çap tornalama işlemlerinde ise titreşimi sönümlemek adına Q5CCMT09T304JEGM uçlu baralar kullanılarak 1300 dev/dak'lık bir iş mili hızı tercih edilmiştir ki bu, merkezkaç kuvvetinin etkisiyle talaş tahliyesini kolaylaştıran stratejik bir parametredir.

Operasyonun en hassas kısmı, parçanın boyun bölgesindeki gerilim yığılmalarını önlemek ve montaj rahatlığı sağlamak amacıyla yapılan kanal açma ve pah kırma işlemleridir. Teknik verilerde Q5GIP5.00E-0.80 IC354 koduyla tanımlanan kanal ucu, diğer takımların aksine 350 dev/dak ve 95 m/dak gibi oldukça düşük bir kesme hızında çalıştırılmaktadır. Bu düşük hızın metalürjik nedeni, geniş temas yüzeyine sahip kanal uçlarında (5.00 mm genişlik) oluşabilecek "tırlama" vibrasyonunu engellemek ve kanal tabanındaki R0.8 radyusunun geometrik bütünlüğünü korumaktır. Kalite kontrol sürecinde ise operatör, operasyon resminde belirtilen mikrometreleri kullanarak Ø 65.0 ve Ø 50.5 çaplarını doğrulamakla yükümlüdür.`,
        details: [
            { label: 'Revizyon', value: 'D' },
            { label: 'Makina No', value: '1267' },
            { label: 'Not', value: 'Ön yüzey ve dış çap kaba tornalama.' }
        ],
        visualState: 'forged',
        camPos: [2, 2, 5]
    },
    {
        id: '13',
        opCode: 'OP 13',
        name: 'TORNA 2. TARAF',
        image: '/images/turning.png',
        gallery: ['/images/turning.png'],
        machine: 'CNC TORNA',
        description: `Imalat akışının bir sonraki evresi olan ve Op. No: 13 koduyla tanımlanan bu operasyon; Op. 10’da referans yüzeyleri işlenmiş olan yarı mamulün, "yumuşak ayak" teknolojisi kullanılarak ters çevrilip bağlandığı ve nihai geometrik formun tamamlandığı kritik bir tornalama sürecidir. Operasyon resminde belirtilen "Dayama" ve "Sıkma" okları incelendiğinde, parçanın Op. 10'da işlenen Ø 50.5 veya Ø 65.0 çaplarından merkezlenerek eksenel salgının minimize edildiği anlaşılmaktadır. Bu operasyonun temel mühendislik amacı; dişli taslağının arka yüzeyindeki kütle fazlalıklarını boşaltmak, H Detayı ile gösterilen karmaşık omuz geometrisini oluşturmak ve ⊥ 0.050 diklik toleransı ile ∥ 0.060 paralellik toleranslarını sağlayarak parçayı diş açma operasyonuna (Op. 20) kusursuz bir eş merkezlilikle hazırlamaktır.

Talaş kaldırma mekaniği açısından süreç analiz edildiğinde; işlem, listede belirtilen Q5CNMG120408MW9125 kodlu kaba tornalama ucuyla başlar. Bu takım, 1150 dev/dak iş mili hızı ve 0.287 mm/dev ilerleme ile çalışarak, teknik resimde belirtilen Ø 87.90 - 87.68 mm dış çap toleransına ve 46.1 / 45.8 mm toplam boy ölçüsüne ulaşılmasını sağlar. Kaba işlemin yarattığı deformasyon sertleşmesi tabakasını kaldırmak ve teknik resimde talep edilen 3.2 ve kritik yüzeylerde 1.6 yüzey pürüzlülüğünü elde etmek için ise Q5DNMG150604-61GC kodlu finiş ucu devreye girer. Bu uç, 55° elmas geometrisi sayesinde, özellikle 11° ve 60° gibi dar erişimli bölgelere penetre olabilirken, 300 m/dak kesme hızıyla talaş yığılması oluşumunu engeller.

Operasyonun en sofistike bölümü, teknik resimde "H DETAYI" olarak büyütülerek gösterilen ve dişli gövdesinin mukavemetini etkilemeden ağırlık azaltmayı veya yağlama kanalı oluşturmayı hedefleyen profildir. Bu bölgede, 62°, 58° açılar ve R0.4, R0.8 gibi dar radyuslar bulunmaktadır. Bu geometrinin işlenmesi sırasında takım ile parça arasında oluşabilecek titreşimleri sönümlemek ve 0.3x45° pahları ezilmeden çıkarabilmek için kesme parametreleri optimize edilmiştir. Kalite kontrol prosedüründe, operatörün HE-132/13 kodlu mastarı kullanarak Ø75-100 mm aralığındaki çapları ve ODC-021 kodlu mastar/cihaz ile profil detaylarını %100 kontrol etmesi zorunludur. Ayrıca, resim üzerindeki Ø 60.9 - 60.5 iç çap ölçüsü, şaft montajı için kritik olduğundan, bu bölgedeki ölçümsel sapmalar doğrudan "red" sebebidir.`,
        details: [
            { label: 'Revizyon', value: 'D' },
            { label: 'Makina No', value: '1267' },
            { label: 'Not', value: 'Arka yüzey işleme.' }
        ],
        visualState: 'forged',
        camPos: [-2, 2, 5]
    },
    {
        id: '20',
        opCode: 'OP 20',
        name: 'SENKRONİZE DİŞİ AÇ',
        image: '/images/hobbing.png',
        gallery: ['/images/hobbing.png'],
        machine: 'AZDIRMA TEZG.',
        description: `Imalat akışının talaşlı şekillendirme fazındaki en kritik adımlardan biri olan Op. No: 20, parça üzerinde bulunan ve vites geçiş dinamiklerini yöneten "senkronize dişlisinin" oluşturulduğu süreçtir. Toplam operasyon formunda "Azdırma Tezgahı" olarak tanımlanan bu istasyonda gerçekleştirilen işlem; dişli imalat literatüründe "Sürekli Yuvarlanma Yöntemi" olarak bilinen Azdırma teknolojisidir. Bu yöntemde, vida dişine benzeyen helisel kesici ağızlara sahip "Azdırma Çakısı" ile dişli taslağı, aralarındaki kinematik çevrim oranı (i = Z₍çakı₎ / Z₍dişli₎) bozulmadan senkronize bir şekilde sürekli dönerek çalışır. Vargel (Fellow) yöntemindeki dur-kalk hareketinin aksine, azdırmanın bu sürekli dönel kinematiği, kesme ölü zamanlarını ortadan kaldırarak birim zamanda talaş kaldırma hacmini maksimize eder ve senkronize dişlisi gibi dış dişlilerin seri üretiminde en yüksek verimliliği sunar.

Teknik resim verileri ve kesme rejimi tablosu entegre bir şekilde analiz edildiğinde, operasyonun Z=33 diş sayısı ve αₙ=30° gibi standartların üzerinde oldukça yüksek bir kavrama açısı ile kurgulandığı görülmektedir. Standart 20°'lik dişlilerin aksine 30°'lik bu açı seçimi, diş kökü kalınlığını artırarak senkronizasyon sırasındaki ani tork darbelerine karşı eğilme mukavemetini maksimize eder. Ayrıca tasarımda uygulanan x=0.30 oranındaki pozitif profil kaydırma, azdırma çakısının diş dibine dalma derinliğini optimize ederek "alt kesilme" riskini elimine eder ve dişin yük taşıma kapasitesini artırır. İmalat sürecinde tezgah parametreleri; takımın 200 dev/dak hızla dönmesi, 50 m/dak kesme hızı ve 18 mm/dak eksenel ilerleme değeri ile çalışacak şekilde ayarlanmıştır. Bu parametreler, C Bakışı detayında belirtilen 8° 30′ planyalama/açısal yerleşim açısının (tasarım kaynaklı bir notasyon olsa da) ve diş profilinin, Ra 3.2 yüzey pürüzlülüğü sınırları içerisinde, yırtılma olmadan hassas bir şekilde oluşturulmasını sağlar.

Operasyonun kalite güvence süreci, azdırma tezgahından çıkan parçanın mikron mertebesindeki boyutsal doğruluğuna odaklanır. Teknik resimdeki metrolojik veriler ışığında, operatör veya kalite kontrol birimi iki temel doğrulama yöntemini uygulamakla yükümlüdür. Birincisi, ⌀4.50 mm çapındaki hassas pimler kullanılarak diş boşluklarına yerleştirilen ve "Pim Üstü Ölçümü" olarak adlandırılan yöntemdir; burada hedeflenen ölçü aralığı 91.101 mm (Min) – 91.283 mm (Max) olarak belirlenmiştir. Bu değer, diş kalınlığının (sₙ) dolaylı ama en kesin matematiksel göstergesidir. İkinci yöntem ise, kumpas veya özel mikrometreler ile 6 diş (W/k=6) teğet düzlemleri üzerinden yapılan "Wildhaber" ölçümüdür; burada referans alınan 42.62 – 42.67 mm aralığı, azdırma çakısının basınç açısı ve profil formunun doğruluğunu teyit eder. Ayrıca, 0.10 mm'lik profil form toleransı ve Fₚ=0.35 mm olarak belirtilen pah adım hatası, dişlilerin sessiz ve vuruntusuz çalışması için kritik öneme sahip geometrik kısıtlamalardır.`,
        details: [
            { label: 'Revizyon', value: 'E' },
            { label: 'Makina No', value: '1492' },
            { label: 'Diş Sayısı', value: 'Z=33' },
            { label: 'Kavrama', value: '30°' }
        ],
        visualState: 'hobbing',
        camPos: [2, 1, 3]
    },
    {
        id: '30',
        opCode: 'OP 30',
        name: 'ÇATI PAHI KIRMA',
        machine: 'ÇAPAK ALMA TEZ.',
        description: `İmalat sürecinin bu aşaması olan Op. No: 30, bir önceki operasyonda (Op. 20) Azdırma yöntemiyle açılan senkronize dişlerin, vites geçişleri sırasında manşon ile pürüzsüz ve vuruntusuz bir şekilde kilitlenebilmesi için geometrik olarak uçlarının sivritildiği "Çatı Pahı Kırma" işlemidir. "Çapak Alma Tezgahı" olarak sınıflandırılan ancak fonksiyonel olarak hassas bir frezeleme istasyonu olan bu donanımda gerçekleştirilen işlem, dişlerin alın yüzeylerine E-E Kesiti detayında gösterilen spesifik "çatı" formunu vererek, vites değiştirme esnasında dişlilerin karşı karşıya geldiklerinde birbirlerini kolayca yakalamasını sağlayan "rehber açıları" oluşturur.

Kesme mekaniği ve takım teknolojisi incelendiğinde; operasyonun Q5CLE0504CFN-ZM3 kodlu özel karbür uçlar ve Q9Q14RCL140D2L021 / R021 (Sağ ve Sol yönlü) takma uçlu parmak freze tutucular kullanılarak icra edildiği görülmektedir. Kesme rejimi, diş ucundaki narin geometrinin bozulmaması ve Ra 3.2 yüzey kalitesinin korunması amacıyla 650 dev/dak gibi kontrollü bir iş mili hızı ve 30 m/dak kesme hızı ile sınırlandırılmıştır. Bu düşük hız seçimi, freze çakısının diş profilini takip ederken oluşturacağı dinamik kuvvetleri minimize ederek, teknik resimde belirtilen R0.2 Max köşe radyusunun ve 50° açılı fasetlerin simetrisini garanti altına alır.

Operasyonun kalite kontrol parametreleri, oluşturulan çatı geometrisinin senkronizasyon performansını doğrudan etkilemesi nedeniyle son derece kritiktir. Teknik resimdeki E-E Kesiti incelendiğinde, diş ucunun her iki yanından 50°’lik açılarla boşaltılarak sivri bir form elde edildiği görülür. Bu işlem sonrasında operatörün doğrulaması gereken en temel metrolojik veri, 6 diş üzerinden yapılan "Wildhaber" ölçümüdür; Op. 20'de oluşturulan form üzerine pah kırıldıktan sonra bu değerin 42.47 mm (Max) - 42.37 mm (Min) aralığında kalması zorunludur. Ayrıca, pah işleminin diş adımında bir bozulmaya yol açmaması için Fp=0.35 mm'lik pah adım hatası toleransı ve operasyon sonrası ⌀83 mm maksimum çap sınırı, parçanın bir sonraki aşama olan ana diş açma (Op. 40) operasyonuna hatasız gitmesini sağlayan "Go/No-Go" kriterleridir.`,
        gallery: [], // Handled by fallback to null/placeholder if needed
        details: [
            { label: 'Revizyon', value: 'D' },
            { label: 'Makina No', value: '580' }
        ],
        visualState: 'finished_matte',
        camPos: [0, 2, 4]
    },
    {
        id: '40',
        opCode: 'OP 40',
        name: 'DİŞLERİ AÇ (LORENZ)',
        machine: 'LORENZ',
        description: `İmalat akış şemasında Op. No: 40 olarak tanımlanan ve parçanın ana güç iletim elemanı olan helisel dişlerinin oluşturulduğu bu aşama; geometrik kısıtlamalar nedeniyle azdırma yönteminin uygulanamadığı, bunun yerine "Lorenz" markasıyla özdeşleşmiş Dişli Planyalama teknolojisinin kullanıldığı en stratejik şekillendirme operasyonudur. Teknik resimdeki parça geometrisi analiz edildiğinde, açılacak olan dişlerin hemen bitişiğinde daha büyük çaplı bir omuz yapısının bulunduğu görülmektedir. Bu yapısal engel, silindirik bir azdırma çakısının operasyon bölgesine yanaşmasını imkansız kıldığı için, kesme hareketini dikey eksende gerçekleştiren ve "pinyon çakı" kullanan Lorenz tezgahı tercih edilmiştir. Süreç, kesici takımın kendi ekseni etrafında dönerken aynı zamanda iş parçasıyla senkronize bir şekilde yuvarlanması ve helis açısını oluşturmak için tezgahın "helis kılavuzu" tarafından yönlendirilmesi prensibine dayanır.

Parçanın dişli parametre tablosu incelendiğinde; üretilen dişlinin Modül (mₙ) 2.75, Diş Sayısı (Z) 19 ve Basınç Açısı (αₙ) 20° özelliklerine sahip olduğu görülmektedir. Ancak buradaki en kritik mühendislik detayı, dişlinin 25° açılı SOL yönlü bir helisel yapıya sahip olmasıdır. Bu yüksek helis açısı, dişlinin çalışma esnasında toplam temas oranını artırarak yük taşıma kapasitesini yükseltmekte ve gürültüyü azaltmaktadır. Ayrıca, Z=19 gibi nispeten düşük bir diş sayısında diş dibi mukavemetini artırmak ve alt kesilmeyi önlemek amacıyla x = 0.2600 oranında pozitif profil kaydırma uygulanmıştır. Bu modifikasyon, diş kökü kalınlığını artırarak operasyonel yorulma ömrüne doğrudan katkı sağlar.

Operasyonun kalite kontrol ve doğrulama süreci, mikron mertebesindeki toleranslar üzerine kurgulanmıştır. Diş profilinin doğruluğu için esas alınan temel metrolojik yöntem, teknik resimde belirtilen 4 diş (k=4) üzerinden yapılan "Wildhaber" ölçümüdür. İmalat sonrası kabul edilebilir ölçü aralığı 29.861 mm (Max) ile 29.819 mm (Min) arasında sınırlandırılmıştır; bu sadece 42 mikronluk bir işlem toleransına işaret eder ki bu da tezgahın ve takımın rijitliğinin ne denli kritik olduğunu gösterir. Alternatif doğrulama yöntemi olarak ⌀5.00 mm çaplı pimler kullanılarak yapılan ölçüm (Mₜ) referans alınabilir. Ayrıca diş diplerinde gerilim yığılmalarını önlemek için Min 0.8 mm radyus şartı ve diş uçlarında montaj kolaylığı sağlayan 0.2⁺⁰·² × 45° pahlar, operasyonun "D Bakışı" ve "Alternatif D Bakışı" detaylarında belirtilen geometrik zorunluluklardır.`,
        gallery: [],
        details: [
            { label: 'Revizyon', value: 'C' },
            { label: 'Makina No', value: '570' },
            { label: 'Modül', value: '2.75' },
            { label: 'Helis', value: '25° Sol' }
        ],
        visualState: 'helical',
        camPos: [3, 0.5, 3]
    },
    {
        id: '50',
        opCode: 'OP 50',
        name: 'ÇAPAK AL',
        machine: 'ÇAPAK ALMA MAK.',
        description: 'Lorenz operasyonu sonrası oluşan çapakların temizlenmesi.',
        gallery: [],
        details: [
            { label: 'Revizyon', value: 'B' },
            { label: 'Makina No', value: '778' }
        ],
        visualState: 'finished_matte',
        camPos: [-2, 0, 4]
    },
    {
        id: '60',
        opCode: 'OP 60',
        name: 'DİŞLERİ TRAŞLA (RASPALAMA)',
        machine: 'RASPA TEZGAHI',
        description: 'Isıl işlem öncesi Ra 0.8 yüzey kalitesi ve bombelik (crowning).',
        gallery: [],
        details: [
            { label: 'Revizyon', value: 'C' },
            { label: 'Makina No', value: '491' },
            { label: 'Yüzey', value: 'Ra 0.8' }
        ],
        visualState: 'finished_matte',
        camPos: [0, 0, 3]
    },
    {
        id: '70',
        opCode: 'OP 70',
        name: 'MARKALAMA',
        machine: 'MARKALAMA',
        description: 'Parça üzerine izlenebilirlik kodlarının işlenmesi.',
        gallery: [],
        details: [
            { label: 'Revizyon', value: 'C' },
            { label: 'Makina No', value: '1931' }
        ],
        visualState: 'finished_matte',
        camPos: [0, -1, 4]
    },
    {
        id: '80',
        opCode: 'OP 80',
        name: 'YIKAMA',
        machine: 'YIKAMA TEZGAHI',
        description: 'Isıl işlem öncesi yağ ve partiküllerden arındırma.',
        gallery: [],
        details: [
            { label: 'Revizyon', value: 'B' },
            { label: 'Makina No', value: '1010' }
        ],
        visualState: 'finished_matte',
        camPos: [0, 0, 5]
    },
    {
        id: '90',
        opCode: 'OP 90',
        name: 'ISIL İŞLEM',
        image: '/images/heat_treatment.png',
        gallery: ['/images/heat_treatment.png'],
        machine: 'FIRIN',
        description: 'Atmosfer kontrollü sementasyon, difüzyon ve yağda soğutma.',
        details: [
            { label: 'Revizyon', value: 'C' },
            { label: 'Fırın No', value: '1147' },
            { label: 'Sıcaklık', value: '930°C' },
            { label: 'Sertlik', value: '61 HRC' },
            { label: 'Derinlik', value: '0.78 mm' }
        ],
        visualState: 'heat_treatment',
        camPos: [0, 0, 5]
    },
    {
        id: '100',
        opCode: 'OP 100',
        name: 'KUMLAMA',
        machine: 'KUMLAMA MAK.',
        description: 'Isıl işlem sonrası yüzey temizliği.',
        gallery: [],
        details: [
            { label: 'Revizyon', value: 'B' },
            { label: 'Makina No', value: '1741' }
        ],
        visualState: 'sandblasting', // Dark/Rough grey
        camPos: [0, 0, 4]
    },
    {
        id: '105',
        opCode: 'OP 105',
        name: 'ÇAPAK ALMA',
        machine: 'TEZSAN',
        description: 'Final çapak temizliği.',
        gallery: [],
        details: [
            { label: 'Revizyon', value: 'A' },
            { label: 'Makina No', value: '233' }
        ],
        visualState: 'sandblasting',
        camPos: [0, 0, 4]
    },
    {
        id: '110',
        opCode: 'OP 110',
        name: 'SERT TORNALAMA',
        machine: 'NILES N24',
        description: 'İç çap ve konik çapın CBN uç ile sert tornalanması.',
        gallery: [],
        details: [
            { label: 'Revizyon', value: 'F' },
            { label: 'Makina No', value: '1198' },
            { label: 'Tolerans', value: '25 Mikron' }
        ],
        visualState: 'hard_turning',
        camPos: [0, 0, 2.5]
    },
    {
        id: '130',
        opCode: 'OP 130',
        name: 'FOSFAT KAPLAMA',
        machine: 'KAPLAMA',
        description: 'Mangan fosfat ile koruyucu kaplama.',
        gallery: [],
        details: [
            { label: 'Revizyon', value: 'B' },
            { label: 'Makina No', value: '269' }
        ],
        visualState: 'phosphate', // Dark/Matte black
        camPos: [0, 0, 4]
    },
    {
        id: '135',
        opCode: 'OP 135',
        name: 'RED-LINE',
        machine: 'K.KONTROL',
        description: 'Dişli gürültü ve temas analizi.',
        gallery: [],
        details: [
            { label: 'Revizyon', value: 'A' },
            { label: 'Kontrol', value: 'K.K.' }
        ],
        visualState: 'finished_shiny',
        camPos: [0, 1, 3]
    },
    {
        id: '140',
        opCode: 'OP 140',
        name: 'KALİTE KONTROL',
        machine: 'K.KONTROL',
        description: 'Final GMM ölçümleri ve profil kontrolü.',
        gallery: [],
        details: [
            { label: 'Revizyon', value: 'B' },
            { label: 'Kontrol', value: 'GMM' }
        ],
        visualState: 'validation',
        camPos: [0, 0, 4]
    },
    {
        id: '150',
        opCode: 'OP 150',
        name: 'MONTAJA SEVK',
        machine: 'ELLE',
        description: 'Koruyucu yağlama ve sevkiyat.',
        gallery: [],
        details: [
            { label: 'Revizyon', value: 'B' },
            { label: 'Makina No', value: '999' }
        ],
        visualState: 'finished_shiny',
        camPos: [0, 0, 6]
    }
];
