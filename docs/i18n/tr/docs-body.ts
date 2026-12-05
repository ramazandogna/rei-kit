/**
 * Doküman sayfalarının metinleri, sayfa slug’ına göre, ve kurallar tablosu.
 * `{name}` şablonun kod ya da bağlantı koyduğu yeri gösterir (bkz. `T.vue`).
 * `conventions.rules`, `docs/conventions.ts` içindeki `CONVENTIONS` sırasını izler;
 * kuralda bir çift backtick kodu belirtir.
 */
export default {
  common: {
    docsNav: 'Dokümanlar',
    onThisPage: 'Bu sayfada',
    eyebrow: 'Dokümanlar',
    pagesNav: 'Doküman sayfaları',
    previous: 'Önceki',
    next: 'Sonraki',
  },
  install: {
    installTitle: 'Paketi kurun',
    installIntro:
      'Zaten Vue 3.5 ve Tailwind CSS 4 kullanıyor musunuz? Tek ihtiyacınız bu satır ve {styles}. Boş bir klasörden başlıyorsanız aşağıdaki adımları izleyin.',
    stylesLink: 'iki stil içe aktarımı',
    runsOnTitle: 'Çalıştığı ortamlar',
    platform: (vue: string, tailwind: string): string[] => [
      `Vue ${vue} (Composition API)`,
      `Tailwind CSS ${tailwind} (Vite eklentisi)`,
      'TypeScript (tipler dahil) ve JavaScript (aynı API)',
      'SSR ve önceden render etme',
      'MIT lisansı',
    ],
  },
  conventions: {
    rulesTitle: 'Kurallar',
    rulesIntro:
      'Her bileşen aynı birkaç kuralı izler; bu yüzden henüz kullanmadığınız bir bileşenin API’si büyük oranda bildiğiniz birininkiyle aynıdır.',
    rules: [
      {
        topic: 'Boyut',
        rule: '`size` prop’u `sm`, `md` veya `lg` alır; varsayılan `md`’dir. Form kontrolleri `md`’de durur; `BaseButton` kompakt bir eylem için `xs` ekler.',
      },
      {
        topic: 'Değer',
        rule: 'Değer tutan her kontrol bunu `v-model` ile alır. İkinci bir değerin adlandırılmış bir modeli vardır, örneğin `v-model:expanded` ya da `v-model:sort`.',
      },
      {
        topic: 'Açık/kapalı',
        rule: 'Her katman `v-model` ile açılır; model `false` olduğunda ya da verilmediğinde kapalıdır. Escape ve perde (scrim) modeli sizin yerinize `false` yapar.',
      },
      {
        topic: 'Metin',
        rule: 'Kit hiç metin getirmez. Yerleşik her metin, `Label` ile biten bir prop olarak gelir (`closeLabel`, `emptyLabel`, `nextLabel`) ve çevirisi sizin elinizdedir. `label` erişilebilir addır, `title` görünen bir başlıktır.',
      },
      {
        topic: 'Durum tonu',
        rule: 'Durum bildiren bileşenler `tone` değerini tek bir kümeden alır — `neutral`, `primary`, `info`, `success`, `warning`, `danger` — ve her biri yalnızca kendisine uyanları kabul eder.',
      },
      {
        topic: 'Veri tonu',
        rule: 'Grafikler ve veri işaretleri bunun yerine temanın renk rollerini kullanır: `primary`, `accent`, `positive`, `warning`, `negative` ve `ink`.',
      },
      {
        topic: 'Durum',
        rule: '`disabled` bir kontrolü devre dışı bırakır. `loading` kendi eylemini bekleyen bir kontroldür; `busy` tüm bir formun ya da akışın beklemesidir ve bu beklemeyi içindeki her kontrole aktarır.',
      },
      {
        topic: 'Stil',
        rule: 'Renkler, köşe yarıçapları ve gölgeler değer değil roldür: `bg-primary`, `rounded-card`, `rounded-pill`. Rolü `@theme` içinde değiştirin, her bileşen onu izler.',
      },
      {
        topic: 'Görünümsüz davranış',
        rule: 'Yerel bir öğeyi saran bileşenler `variant="unstyled"` alır: davranış, odak ve ARIA kalır; boya gider.',
      },
    ],
  },
  motion: {
    reducedTitle: 'Azaltılmış hareket',
    reducedBody:
      'Hareket eden her şey {query} değerini kontrol eder. Sayaçlar son değerlerini gösterir, kayan şeritler durur, dönen metin tek bir kelimede kalır, efektler ise durağan bir kare çizer. Hiçbir animasyon, {loop} ile açıkça istemediğiniz sürece beş saniyeden uzun çalışmaz.',
  },
  accessibility: {
    whatTitle: 'Neleri kapsar',
    whatLead: 'WCAG AA paletleri, APG klavye kalıpları, test edilmiş.',
    whatBody:
      'Her palet eşleşmesi yayınlanmadan önce açık ve koyu modda ölçülür. Klavye kalıpları WAI-ARIA Authoring Practices’i izler. Bu bir kittir, ürününüz için verilmiş bir söz değil: erişilebilir parçalarla yapılmış bir uygulama yine de erişilemez olabilir; bu yüzden klavye ve ekran okuyucuyla test edin.',
  },
  performance: {},
  rtl: {
    tryTitle: 'Deneyin',
    switchLabel: 'Sağdan sola',
    nameLabel: 'Ad',
    namePlaceholder: 'Aiko',
    nextButton: 'Sonraki',
    body: 'Bileşenler mantıksal özellikler kullanır; "sonraki" anlamına gelen tuşlar ise kitin yardımcıları aracılığıyla yansıtılır.',
  },
  check: {
    runTitle: 'Denetimi çalıştırın',
    runBody:
      'Stilsiz görünen bir bileşen neredeyse her zaman eksik bir içe aktarma ya da eksik bir {source} satırı demektir. {fn}, CSS’inizi ve kitin token’larını okur ve sorunu adıyla söyler.',
  },
}
