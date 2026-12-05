/** Ana sayfada ve dokümanlarda görünen bloklar: eksenler, görünümler, hareket, geçersiz kılma, yenilikler, başlangıç. */
export default {
  axes: {
    label: 'Üç eksen',
    title: 'Hiçbir bileşene dokunmadan görünümü değiştirin.',
    lead: 'Her biri kendi başına açılan üç eksen: bir {palette} on bir renk rolünü yeniden tanımlar, bir {material} yüzeyin neyden yapıldığını yeniden tanımlar, {mode} ise açık ya da koyudur. On kere dört kere iki; iki öznitelik ve bir sınıfla. Hareket, hepsinin ayarlayabildiği token’larda durur. Bileşenler token’ları okur ve hangisinin etkin olduğunu hiç sormaz.',
    leadPalette: 'palet',
    leadMaterial: 'materyal',
    leadMode: 'mod',
    materials: 'Materyaller',
    active: 'etkin',
    primary: 'Ana',
    secondary: 'İkincil',
    accent: 'Vurgu',
    delete: 'Sil',
    copy: {
      quiet: {
        tag: 'minimalizm',
        body: 'İnce kenarlar, renk tonlu dolgular, ancak fark edeceğiniz kadar derinlik. Varsayılan olan ve yolunuzdan çekilen materyal.',
      },
      glass: {
        tag: 'glassmorphism',
        body: 'Kenarı ışıklı buzlu yüzeyler; arkasından bakılacak renkli bir sayfanın üzerinde — uzamsal görünüm. Daha az saydamlık isteyen okurlar için düz renge döner.',
      },
      brutal: {
        tag: 'neo-brutalism',
        body: 'İki piksellik mürekkep kenarlıklar, sert ofsetli gölgeler, köşeli kenarlar. Düğmeler kendi gölgelerine doğru basılır.',
      },
      soft: {
        tag: 'claymorphism',
        body: 'Yuvarlak ve kabarık, yukarıdan aydınlatılmış, hafif bir yaylanmayla — gerçek bir kenarı koruyan neumorphism; yani derinlik tek sınır olmaz.',
      },
    },
    palettes: 'Paletler',
    palettesNote:
      'Resmî değerleriyle yedi tanınmış açık palet ve kitin kendi üç paleti. Dolgulu her rolün üzerindeki yazı rengi ölçümle seçilir ve iki moddaki her metin eşleşmesi WCAG AA’yı geçer — birini bile geçemeyen palet yayınlanmaz.',
    live: 'Üçü birden, canlı',
    onTime: 'Zamanında',
    overdue: 'Gecikmiş',
    progress: 'İlerleme',
    notifications: 'Bildirimler',
    notificationsHint: 'Anahtar, kaydetmenin kendisidir',
  },
  looks: {
    eyebrow: 'Üç eksen',
    title: '4 materyal × 10 palet × açık ve koyu.',
    lead: 'Aynı işaretleme. Önizlemek için bir kutucuk seçin, tutmak için Enter’a basın.',
    matrixLabel: 'Görünüm matrisi',
    groupLabel: 'Materyal ve palet',
  },
  motion: {
    label: 'Hareket',
    title: 'Bilinçli hareket eden öğeler.',
    lead: '{code} — sayaçlar, değişen kelimeler, ekrana gelen içerik ve sayfanın göz çekmesi gereken yerleri için bir avuç efekt. Her biri sunucuda ve sisteminden daha az hareket isteyenler için bitmiş halini çizer, ekran okuyucuya yalnızca son değeri okutur ve üzerine geldiğinizde durur. Hepsi birlikte 2 KB’ın altında yer tutar.',
    parts: {
      'motion-ticker': {
        title: 'NumberTicker — dönen bir sayaç',
        pitch:
          'Her hane, banknot sayma makinesi gibi kendi başına döner. Bakiye, skor ya da biri izlerken değişen her şey için.',
      },
      'motion-count': {
        title: 'CountUp — sayarak gelen bir rakam',
        pitch:
          'Yolda her değerden geçer ve ekrana girene kadar bekler. Açılış sayfasındaki sayılar için, ondalıklar dahil.',
      },
      'motion-rotate': {
        title: 'TextRotate — sürekli değişen tek bir kelime',
        pitch:
          'Cümlenin ortasındaki bir kelimeyi değiştirir. Üzerine gelince durur, daha az hareket isteyenler için hiç kımıldamaz.',
      },
      'motion-text-shimmer': {
        title: 'TextShimmer — renk kayar, harfler kaymaz',
        pitch:
          'Paletin ana ve vurgu renklerinden bir bant, logo yazısının üzerinden gidip gelir. Kelimeler hiç yer değiştirmez, bu yüzden her karede okunur; üzerine gelince ve daha az hareket isteyenler için durur.',
      },
      'motion-type': {
        title: 'TypeWriter — kendini yazan bir satır',
        pitch:
          'Yazar, bekler, siler ve sonraki satıra geçer. Ekran okuyucu satırın tamamını duyar, yarım kelimeyi asla.',
      },
      'motion-reveal': {
        title: 'BaseReveal — gelen içerik',
        pitch:
          'Kaydırıldıkça görünüme solarak ya da yükselerek girer; her öğeye artan bir gecikme vererek kademeli giriş yapın. JavaScript’in çalışmadığı yerde asla gizlenmez.',
      },
      'motion-marquee': {
        title: 'BaseMarquee — sonsuz bir satır',
        pitch:
          'Logolar, referanslar, bir kayan şerit. Hiçbir şey ölçmeden kesintisiz, üzerine gelince duraklar; daha az hareket isteyenler için sade, kaydırılabilir bir satırdır.',
      },
      'motion-shimmer': {
        title: 'text-shimmer — ışığı yakalayan bir başlık',
        pitch:
          'Bir başlığa tek sınıf. Paletin kendi renklerinde bir ışık bandı üzerinden geçer; iki değişken onu markanıza çevirir.',
      },
      'motion-attention': {
        title: 'Dikkat efektleri — float, pulse, glow, wiggle, pop',
        pitch:
          'Ekranda fark edilmesi gereken tek şey için beş küçük döngü. Her seferinde yalnızca birini kullanın: her şeyin hareket ettiği bir sayfada öne çıkan hiçbir şey kalmaz.',
      },
    },
    balance: 'Bakiye',
    earn: 'Kazan',
    spend: 'Harca',
    downloads: 'İndirme',
    uptime: 'Çalışma süresi',
    buildIt: 'Kurun',
    typeLines: ['Bir kez yazın.', 'Görünümü değiştirin.', 'Yayına alın.'],
    scrollsIn: 'Sırayla kayarak gelir.',
    replay: 'Tekrar oynat',
    shipFriday: 'Cuma günü yayına al',
    everyLook: 'Her görünüm.',
    shimmerNote: 'Bu sayfanın kendi başlığında ve bu bölümün başlığında kullanılıyor.',
    wordmarkNote: 'Bu sitenin alt bilgisindeki logo yazısı.',
    live: 'Canlı',
    useStatus: 'açık olan bir durum',
    notifications: 'Bildirimler',
    useBell: 'bir şey bekliyor — zile basın',
    new: 'Yeni',
    useArrived: 'az önce geldi',
    upgrade: 'Yükselt',
    useAction: 'önemli olan tek eylem',
    useRest: 'durağan bir illüstrasyon',
  },
  override: {
    label: 'Tek bir bileşen',
    title: 'Gerisine dokunmadan tek bir parçayı değiştirin.',
    lead: 'Bir palet ya da materyal sayfayı değiştirir. Tek bir bileşeni değiştirmek için token’ı o öğe üzerinde ayarlayın. Bu bir sınıf geçersiz kılması değildir — sınıf, kitin kendi sınıfına karşı yaklaşık yarı yarıya kaybeder ve bunu sessizce yapar; çünkü eşit iki yardımcı sınıftan hangisinin kazanacağına Tailwind karar verir. Öğe üzerinde ayarlanan bir token miras alınır, dolayısıyla yarışılacak bir şey kalmaz.',
    default: 'Varsayılan',
    button: 'Düğme',
    ignored: '{code} — yok sayıldı',
    note: 'Dördüncü kart, çoğu kişinin ilk denediği şeydir; bir iddia olarak kalmasın diye sayfada duruyor: köşeleri hâlâ 16px. Hiçbir şey bozuk değil ve hiçbir şey sizi uyarmaz — kural orada, sadece kitin kendi kuralı stil sayfasında daha sonra geliyor.',
  },
  new: {
    eyebrow: 'Bu sürümde yeni',
    title: 'Temayla giyinen efektler.',
    revenue: 'Gelir',
    chartLabel: 'Aylara göre gelir',
    months: ['O', 'Ş', 'M', 'N', 'M', 'H', 'T', 'A', 'E', 'E', 'K', 'A'],
    spotlightTitle: 'Sizi izleyen ışık',
    spotlightText: 'SpotlightCard ve kendini bir kez çizen bir grafik.',
    view: 'Görüntüle →',
    readDocs: 'Dokümanları oku →',
    dock: {
      label: 'Uygulamalar',
      home: 'Ana sayfa',
      search: 'Ara',
      mail: 'Posta',
      calendar: 'Takvim',
      settings: 'Ayarlar',
    },
    chat: {
      label: 'Sohbet',
      you: 'Siz',
      question: 'Yayına alalım mı?',
      answer: 'Evet. Dört materyal, tek öznitelik.',
      message: 'Mesaj',
      placeholder: 'Sorun…',
      title: 'Sohbet kiti',
    },
    beam: {
      end: 'Uygulamanız',
      description: 'tokens.css önce materyali, sonra paleti, sonra uygulamanızı besler.',
    },
    copy: {
      copy: 'Kurulum komutunu kopyala',
      copied: 'Kopyalandı',
      error: 'Kopyalanamadı',
    },
  },
  gettingStarted: {
    label: 'Başlayın',
    title: 'Boş bir klasörden ilk ekranınıza.',
    lead: 'rei-kit, önce kurduğunuz iki şeyin üzerine oturur: bir Vue uygulaması ve Tailwind CSS. Altı adım, yaklaşık üç dakika. Her komut seçtiğiniz paket yöneticisini izler, her örnek TypeScript ile JavaScript arasında geçiş yapar — kit kendi tiplerini getirir; TypeScript otomatik tamamlama ve denetim kazanır, JavaScript ise onlarsız da aynı şekilde çalışır.',
    runsOn: 'Neyle çalışır',
    onlyIfUsed: 'Yalnızca kullanırsanız',
    ssr: 'Sunucu tarafı render ve önceden render ile çalışır — içe aktarma sırasında hiçbir şey tarayıcıya dokunmaz.',
    requirements: {
      vue: 'Composition API ve <script setup>',
      tailwind: 'Vite eklentisi üzerinden',
      vite: 'Ya da Tailwind 4’ün desteklediği herhangi bir paketleyici',
      icons: 'Birkaç bileşenin içindeki ikonlar',
      browsers: 'Tarayıcılar',
      browsersNote: 'Tailwind 4’ün hedeflediği',
    },
    optional: {
      router: 'Gezinen bileşenler: TabBar, NavLinks, BaseBreadcrumb',
      i18n: 'Yalnızca isteğe bağlı i18n çalışma zamanı için',
      supabase: 'Yalnızca rei-kit/supabase için',
    },
    create: {
      title: 'Bir Vue uygulaması oluşturun',
      text: 'Zaten bir uygulamanız varsa atlayın. Şablon aşağıdaki TS/JS seçiminizi izler: {template}.',
    },
    tailwind: {
      title: 'Tailwind CSS 4’ü ekleyin',
      text: 'Kitin stilleri Tailwind yardımcı sınıflarıdır; bu yüzden Tailwind onları CSS’inize derler.',
    },
    kit: {
      title: 'rei-kit’i ekleyin',
      text: 'Birkaç bileşenin çizdiği ikon setiyle birlikte. Başka çalışma zamanı bağımlılığı yok.',
    },
    styles: {
      title: 'Stilleri içe aktarın',
      text: 'Stil sayfanızdaki her şeyi bu iki satırla değiştirin. Tüm bileşen stillerini, dört materyalin hepsini, on paletin hepsini ve hareket yardımcılarını getirirler ve Tailwind’e bileşenlerin nerede olduğunu söylerler.',
    },
    use: {
      title: 'Bir bileşen kullanın',
      text: 'İhtiyacınız olanı {pkg} paketinden içe aktarın; içe aktarmadığınız hiçbir şey paketinizde yer almaz. Aşağıdaki her bileşenin buna benzer bir örneği var.',
    },
    screen: {
      title: 'Bileşen değil, ekran oluşturun',
      text: 'Bir form; çünkü en yaygın ekran bu ve kit en çok işi burada üstleniyor. Zahmetli kısım girişler değil — üretilen id, ona bağlanan etiket, {attr} paylaşan ipucu ve hata, ve gönderim reddedildiğinde odağı alan bir özet; böylece kimse hiçbir şey yapmamış gibi görünen bir düğmenin başında kalmaz. Hepsi zaten bağlı. Boş göndermeyi deneyin.',
    },
    makeTitle: 'Kendinize göre uyarlayın — bir bileşene dokunmadan.',
    makeLead:
      'İki karar, her biri bir satır CSS ya da bir öznitelik: renkler ve yüzeylerin neyden yapıldığı. Burada deneyin — bu sayfa da onları izler.',
    colour: {
      kicker: 'Renk',
      title: 'Bir palet seçin ya da markanızı getirin',
      text: 'On palet; her biri açık ve koyu modda WCAG AA’ya göre ölçülmüştür. Ya da kendi renklerinizi belirleyin; her dolgulu rengin üzerindeki yazı sizin için seçilir.',
      waysPalette: 'Bir palet',
      waysBrand: 'Markanız',
    },
    material: {
      kicker: 'Materyal',
      title: 'Bir kez karar verin ya da kullanıcılarınız seçsin',
      text: 'Her yüzeyin neyden yapıldığı. Hibi ve Kakei seçimi kendi ayarlarına koyuyor; bunu tek satır kod yapar.',
      waysOnce: 'Bir kez karar verin',
      waysUsers: 'Kullanıcılar seçsin',
    },
  },
}
