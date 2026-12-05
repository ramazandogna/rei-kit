import { SIZE, kb } from '../../sizes.ts'

/**
 * Ana sayfanın iki kez söylenen metinleri: uygulama ve hidrasyondan önce tarayıcının
 * okuduğu statik HTML (`scripts/prerender-docs.mjs`, SSS’yi FAQPage JSON-LD’ye de çevirir).
 * Her iddia README, testler ya da bench/results.json ile desteklenir.
 */
export default {
  h1: 'Tailwind CSS 4 için erişilebilir Vue 3 bileşen kütüphanesi',
  faqTitle: 'Sık sorulan sorular',
  faq: [
    {
      q: 'rei-kit nedir?',
      a: 'rei-kit, Tailwind CSS 4 için açık kaynaklı bir Vue 3 bileşen kütüphanesi ve tasarım sistemidir. Her bileşen renge göre değil role göre temalanır; bu yüzden dört materyal (quiet, glassmorphism, neobrutalism ve soft), on palet ve açık ya da koyu mod aynı işaretlemeyle çalışır.',
    },
    {
      q: 'Tailwind CSS 4’ü destekliyor mu?',
      a: 'Evet, tek hedef Tailwind CSS 4. Önce tailwindcss’i, ardından kitin tokens.css, materials.css ve palettes.css dosyalarını içe aktarırsınız; token’lar düz CSS özel özellikleridir, dolayısıyla genişletilecek bir Tailwind yapılandırması yoktur. Tailwind 3 ve Vue 2 desteklenmez.',
    },
    {
      q: 'Nuxt ve sunucu tarafı render ile çalışır mı?',
      a: 'Evet. Nuxt’ta sıradan bir Vue bağımlılığıdır: bileşenleri her zamanki gibi rei-kit’ten içe aktarın. Her bileşen SSR uyumludur ve bir test her birini sunucuda render eder. Nuxt modülü yok ve gerekmiyor.',
    },
    {
      q: 'Bileşenler ne kadar erişilebilir?',
      a: 'Bileşenler klavye kullanımı, odak ve etiketleme için WAI-ARIA kalıplarını izler; her palet açık ve koyu modda WCAG AA kontrastına göre denetlenir. Katmanlar odağı hapseder ve geri verir, hareket prefers-reduced-motion altında kapanır.',
    },
    {
      q: 'Temayı nasıl değiştiririm?',
      a: 'Kök öğeye tek bir öznitelik verin: data-material materyali, data-palette paleti, bir dark sınıfı da modu seçer. Hiçbir bileşen değişmez; tüm yüzeyler ona uyar.',
    },
    {
      q: 'Ne kadar yer kaplar, tree-shaking yapılır mı?',
      a: `Her bileşen, çalışma zamanı bağımlılığı olmayan, tree-shaking yapılabilen kendi modülüdür. Vue hariç, minify ve gzip edilmiş olarak ölçüldüğünde bir buton ${kb(SIZE.button)} JavaScript, bir buton, bir input ve bir modal birlikte ${kb(SIZE.trio)}, tüm bileşenler ${kb(SIZE.all)} tutar. Ortak çekirdek CSS ${kb(SIZE.css)}’dir ve neyi içe aktarırsanız aktarın bir kez ödenir.`,
    },
    {
      q: 'rei-kit yapay zekâya hazır mı?',
      a: 'Evet. Her bileşen sayfasında yapıştırmaya hazır bir istem içeren bir YZ istemi sekmesi bulunur; site de her bileşeni ve kullanımını listeleyen llms.txt ve llms-full.txt dosyalarını yayınlar. Tam tipli prop’lar Copilot, Cursor ve Claude gibi yapay zekâ kodlama araçlarına kesin bir sözleşme verir; böylece yazdıkları kod gerçek API ile uyuşur.',
    },
    {
      q: 'Hangi lisans altında?',
      a: 'MIT. Kişisel ve ticari kullanım için ücretsizdir, kaynak kodu GitHub’dadır.',
    },
    {
      q: 'shadcn-vue, Nuxt UI, PrimeVue ya da Vuetify’dan farkı ne?',
      a: 'rei-kit, kopyalayıp projenize eklediğiniz bir kod değil, güncellediğiniz bir npm paketidir ve materyali ile paleti çalışma zamanında değiştiren, role dayalı tek bir token sistemi getirir. PrimeVue ve Vuetify daha büyük ve daha eskidir; daha fazla bileşen ve kurumsal özellik sunarlar. shadcn-vue size sahip olacağınız kaynağı verir; Nuxt UI ise Nuxt etrafında kurulmuştur. Tailwind 4, çalışma zamanı temalama ve bağımlılıksız küçük bir ayak izi istiyorsanız rei-kit’i seçin.',
    },
  ],
  hero: {
    changeOne: 'Tek bir öznitelik değiştirin.',
    everySurface: 'Tüm yüzeyler ona uyar.',
    sub: (count: number, button: string) =>
      `Tailwind CSS 4 için ${count} erişilebilir Vue 3 bileşeni. Dört materyal, WCAG denetimli on palet ve koyu mod; hepsi aynı işaretlemeyle. Bir buton ${button} tutar.`,
    copyInstall: 'Kurulum komutunu kopyala',
    copied: 'Kopyalandı',
    copyError: 'Kopyalanamadı',
    browse: 'Bileşenlere göz at →',
    searchHint: 'Aramak için ⌘K',
    stageCaption: 'Aynı kart dört materyalde: quiet, glass, brutal ve soft.',
    tourPause: 'Turu duraklat',
    tourPlay: 'Turu oynat',
    pause: 'Duraklat',
    play: 'Oynat',
    palette: 'Palet',
  },
  card: {
    name: 'Aiko Tanaka',
    greeting: 'İyi akşamlar, Aiko',
    streak: 'Serinin 21. günü',
    days21: '21 gün',
    saved: 'Bu ay kaydedilen',
    days: 'Gün',
    words: 'Kelime',
    recall: 'Hatırlama',
    level: 'JLPT N4',
    progress: 'JLPT ilerlemesi',
    reminder: 'Günlük hatırlatıcı',
    save: 'İlerlemeyi kaydet',
    undo: 'Geri al',
  },
  nav: {
    why: 'Neden rei-kit',
    looks: 'Materyaller ve paletler',
    effects: 'Efektler',
    install: 'Kurulum',
    step1: '1. Kurun',
    step2: '2. Stilleri içe aktarın',
    step3: '3. Bir bileşen kullanın',
    ai: 'YZ dostu',
    faq: 'SSS',
  },
  install: {
    eyebrow: 'Kurulum',
    title: 'rei-kit’i üç adımda kurun.',
    step1: 'Paketi ekleyin',
    step2: 'Stilleri içe aktarın',
    step3: 'Bir bileşen kullanın',
    guide: 'Kurulum rehberinin tamamını okuyun →',
  },
  features: {
    title: 'Ustura gibi keskin.',
    titleEnd: ' Tüy gibi hafif.',
    lead: (count: number, button: string, trio: string, all: string, css: string) =>
      `${count} bileşen. Bir BaseButton ${button} JavaScript tutar; bir buton, input ve modal birlikte ${trio}, tüm bileşenler ${all} (minify, gzip, Vue hariç). Çekirdek CSS ${css}’dir ve bir kez ödenir.`,
    weightsLabel: 'Ölçülen JavaScript maliyeti, minify ve gzip',
    weightButton: 'bir BaseButton',
    weightTrio: 'buton + input + modal',
    weightElement: 'aynı üçü Element Plus’ta',
    weightPrime: 'aynı üçü PrimeVue’da',
    blocks: [
      {
        title: 'İlk istemden itibaren YZ’ye hazır',
        body: 'Her bileşen sayfasında doğrudan asistanınıza yapıştırabileceğiniz bir YZ istemi sekmesi var; site ayrıca llms.txt ve llms-full.txt yayınlar. Tipli prop’lar Copilot, Cursor ve Claude’a kesin bir sözleşme verir; böylece üretilen kod tahmin yürütmek yerine derlenir.',
      },
      {
        title: 'TypeScript ve JavaScript, ikisi de birinci sınıf',
        body: 'Her örnek hem TypeScript hem JavaScript ile gösterilir. Props, emits ve slots tamamen tiplidir, hiçbir yerde any yoktur; otomatik tamamlama ve tip denetimi kutudan çıktığı gibi çalışır.',
      },
      {
        title: 'Varsayılan olarak erişilebilir',
        body: 'Bileşenler klavye, odak ve etiketleme için WAI-ARIA kalıplarını izler; katmanlar odağı hapseder ve geri verir. Her palet açık ve koyu modda WCAG AA kontrastı için denetlenir, hareket prefers-reduced-motion tercihine uyar.',
      },
      {
        title: 'Tek öznitelik görünümü değiştirir',
        body: 'Kök öğeye data-material ve data-palette verin, tüm yüzeyler ona uysun: quiet, glassmorphism, neobrutalism ya da soft; on palet, açık ya da koyu. Bileşen değişmez, genişletilecek Tailwind yapılandırması yok.',
      },
    ],
    lightTitle: 'Hafif, ölçülmüş',
    lightBody: (element: string, prime: string, trio: string) =>
      `Kendi benchmark’ımızda aynı üç bileşen Element Plus’ta ${element}, PrimeVue’da ${prime} tutuyor; burada ise ${trio}.`,
  },
  ai: {
    badge: 'YZ / LLM',
    title: '%100 YZ/LLM dostu modern UI kiti',
    pitch:
      'Her bileşen, sonraki okur için, insan ya da model fark etmez, yazılmış bir JSDoc taşır; böylece üretilen kod tahmin yürütmek yerine gerçek prop’ları kullanır.',
    hoverTitle: 'Editörünüzde BaseCombobox’ın üzerine gelin',
    hoverLabel: 'BaseCombobox için üzerine gelince görünen JSDoc',
    points: [
      'Her örnek gerçek bir dosyadır; bileşenin prop’larına karşı tip denetiminden geçer, sonra editörünüzün üzerine gelince gösterdiği JSDoc’a kopyalanır.',
      'Her bileşen sayfasında bir YZ istemi sekmesi var: bir hedef ve onun ürettiği, asistanınıza yapıştırmaya hazır istem.',
      'Site llms.txt ve llms-full.txt yayınlar: her bileşenin haritası ve tek satırlık özeti.',
    ],
    goalLabel: 'Ne yapıyorsunuz?',
    promptLabel: 'İstem',
    copyPrompt: 'İstemi kopyala',
    copied: 'Kopyalandı',
    openInClaude: 'Claude’da aç',
    newTab: ' (yeni sekmede açılır)',
    note: 'Tarayıcınızda oluşturulur. Siz tıklayana kadar hiçbir yere hiçbir şey gönderilmez.',
  },
  evidence: {
    label: 'Kanıtlar',
    title: 'Ne kadar çok kullanırsanız o kadar küçük.',
    lead: 'Her kit demoda küçüktür. Bu, düz bir stil sayfası ve bileşen başına JavaScript olduğu için onuncu bileşen neredeyse hiçbir şeye mal olmaz — stillerini JavaScript’inin içinde taşıyan bir kitin tam tersi bir şekil. Gerçek bir ekranda bunun nasıl göründüğü: on bileşen, her kitin kendi dokümantasyonunun önerdiği şekilde paketlenmiş.',
    chartLabel: 'On bileşende kite göre toplam paket boyutu',
    smaller:
      'Üç bileşende dörtte bir daha küçük; on bileşende {strong}. Yedi bileşen daha eklemek bu kite yaklaşık 5 KB’a, diğerlerine 60 ila 125 KB’a mal oluyor; çünkü burada yalnızca JavaScript büyüyor.',
    smallerStrong: (times: string) => `${times}× daha küçük`,
    drawn:
      'Kitin kendi {chart} bileşeniyle, {file} dosyasının yazdığı veriden çizildi. Altında bir tablo var, ölçek sıfırdan başlıyor ve sayılar yayınlanan sürümün sayıları değilse bir test başarısız olur.',
    numbersTitle: 'Sayılar, iki durumda da',
    colKit: 'Kit',
    colJs: 'JavaScript',
    colCss: 'CSS',
    colTotal: 'Toplam',
    caption: (suite: string) => `Kite göre paket boyutu — ${suite}`,
    caveat:
      'Üç bileşen, düz bir stil sayfası için {least} elverişli durumdur ve bu kit yine de onu kazanır. On bileşenin ötesinde hiçbir şey ölçülmedi; bunlar da onları kullanan bir uygulama değil, içe aktarılmış on bileşendir. On bileşenlik satır sade {baseTable} yerine {dataTable} kullanır, çünkü diğerleri bir veri tablosuyla gelir ve karşılaştırılabilir olan daha ağır olandır. Kendiniz çalıştırın: {command}. Ölçüm tarihi: {date}.',
    least: 'en az',
    cssTitle: (size: string) => `Sabit ${size} nereye gider`,
    cssBody:
      'Neredeyse tamamı tek bir dosyadır: her bileşenin stilleri, bütün olarak gönderilir. Üç bileşen kullanan bir uygulamanın taşıdığı bu — doksan kullanan bir uygulamanın bir daha ödemediği de bu.',
    donutLabel: 'mobile.css ön ayarı neyden oluşur',
    stylesheet: {
      components: 'Bileşen stilleri',
      tokens: 'Token’lar ve yardımcılar',
      palettes: 'On palet, iki mod',
      motion: 'Hareket',
      materials: 'Dört materyal',
    },
    a11yTitle: 'Erişilebilir olduğunu iddia etmez',
    a11yLead:
      'Bunun yerine kırmızıya dönen denetimleri var ve her biri, koruduğu şeyi bozarak doğrulandı. 1.333 denetimden üçü, nasıl şeyler olduklarını göstermek için:',
    headline: [
      {
        what: 'Arapçada ArrowLeft ileri gitmeli',
        why: 'on bileşen kendi içinde geriye doğru ilerliyordu; tip denetiminden, render’dan ve axe’ten geçiyordu',
      },
      {
        what: 'her örnek yalnızca kapalıyken değil, açıkken de denetlendi',
        why: 'bir menü, bir diyalog ve bir combobox listesi ARIA’nın tam olarak yaşadığı yerlerdir',
      },
      {
        what: 'gerçek tarball, üç uygulamaya kuruldu',
        why: 'sürüm yayınlanmadan önce her birinin kendi test paketi bunun karşısında çalışır',
      },
    ],
    restTitle: 'Gerisi ve hâlâ ölçülmeyenler',
    guards: [
      'Dosya başına bir test; her stil sayfasını bir tarafı seçen bir özellik için okur — `padding-inline-start` demek isterken yazılmış bir `padding-left` gibi — ve sağdan sola karşılığı olmayan tek taraflı bir gradyan için de. İlk çalıştırmada 61 tane buldu.',
      'Kontrol başına bir test; sağdan sola bir belgede ArrowLeft’e basar ve ileri gittiğini doğrular. On bileşen kendi içinde geriye doğru ilerliyordu. Tip denetiminden geçer, render olur, axe’ten geçer; ve bunu yalnızca Arapça okuyan biri görür.',
      'Her kullanım örneğinde axe, ardından her biri açıkken bir kez daha. Bir menü, bir diyalog ve bir combobox listesi ARIA’nın tam olarak yaşadığı yerlerdir ve kapalı durum denetimi bunların hiçbiri hakkında bir şey söylemez.',
      'Her bileşeni bir odak halkası için okur. Eksik olan derlenir, render olur ve projedeki diğer her denetimden geçer.',
      'Bileşen başına, bir hex değeri için bir test ve dolgulu bir rol üzerindeki `text-white` için bir test. İkisi de bir paletin izleyebileceği bir renk değildir — ve beyazın kitin kendi uyarı rengi üzerindeki kontrastı 2,3:1 ölçülür.',
      'Altı giriş noktasının tüm çalışma zamanı dışa aktarımlarını adıyla sayar. Bir kit, içinde hiçbir şeyin çağırmadığı bir dışa aktarım olmadan da gayet iyi derlenir.',
      'Bir bileşenin kullanım örneği, açıklaması ya da davranış testi yoksa başarısız olur. Dokümantasyon paketin gerisinde kalamaz.',
      'Gerçek tarball’u paketler, üç ayrı uygulamaya kurar ve her birinin tüm kapısını çalıştırır. Paketi bir uygulamanın yaptığı gibi içe aktaran tek denetim.',
    ],
    notMeasuredTitle: 'Hâlâ ölçülmeyenler.',
    notMeasured:
      '{strong} Bunlar yerleşimi olmayan jsdom içinde çalışır; bu yüzden kontrast ve odak sırası erişilemez durumdadır — ikisinin axe kuralları sessizce geçmek yerine kapatılmıştır ve paletler eşleşmeleri ölçülerek denetlenir. Bunun için gerçek bir tarayıcı gerekir ve o gelene kadar bu sayfa bunu söyler.',
  },
}
