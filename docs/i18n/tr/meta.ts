import { SIZE, kb } from '../../sizes.ts'

/**
 * Arama sonucunda ve bağlantı önizlemesinde görünenler: rota başına başlık ve
 * açıklama, ekmek kırıntısı adları ve ana sayfanın yalnızca tarayıcılara görünen özeti.
 */
export default {
  home: {
    title: 'rei-kit — Vue 3 bileşen kütüphanesi, Tailwind CSS 4 için UI kiti',
    description: `Yapay zekâ dostu modern Vue UI kiti: Tailwind CSS 4 için 123 erişilebilir Vue 3 bileşeni. Her prop’ta JSDoc, llms.txt, önce TypeScript, buton başına ${kb(SIZE.button)}. Glass, brutal, soft ve quiet materyaller, on WCAG paleti, koyu mod.`,
  },
  components: {
    title: '123 Vue 3 bileşeninin tümü — rei-kit, yapay zekâ dostu Vue UI kiti',
    description:
      'Tüm rei-kit bileşenlerine kategoriyle göz atın: form, katman, gezinme, veri tablosu ve grafik, hareket ve uygulama iskeleti. Hepsi erişilebilir, tipli ve Tailwind CSS 4 için role göre temalanır.',
    crumb: 'Bileşenler',
  },
  themes: {
    title: 'Temalar: materyaller ve paletler — rei-kit',
    description:
      'Dört materyal (quiet, glass, brutal, soft) ve açık ile koyu modda WCAG AA uyumlu on palet. Canlı önizleyin, tüm Vue bileşen kütüphanesini tek bir öznitelikle değiştirin.',
    crumb: 'Temalar',
  },
  docs: {
    crumb: 'Dokümanlar',
    title: (page: string) => `${page} — rei-kit dokümanları`,
    description: (summary: string) =>
      `${summary} Erişilebilir Vue 3 ve Tailwind CSS 4 bileşen kütüphanesi rei-kit’in dokümantasyonu.`,
  },
  notFound: {
    title: 'Sayfa bulunamadı — rei-kit',
    description: 'Bu sayfa mevcut değil. Bunun yerine rei-kit Vue 3 bileşenlerine göz atın.',
  },
  /** The home page's static summary, for crawlers that run no JavaScript. Plain text; links are added around it. */
  crawl: {
    whyTitle: 'Neden rei-kit',
    why: (count: number) =>
      `Tailwind CSS 4 için, renge göre değil role göre temalanan bir Vue 3 UI kiti: ${count} tipli bileşenden oluşan tek bir set ve üç bağımsız eksen. Güncelleyebileceğiniz bir npm paketi; çalışma zamanı bağımlılığı yok, Nuxt ve Vite için SSR uyumlu.`,
    materialsTitle: 'Dört materyal: quiet, glassmorphism, neobrutalism ve soft',
    materials:
      'Kök öğeye data-material verin, tüm yüzeyler birlikte değişsin: düz quiet kartlar, buzlu glassmorphism, sert kenarlı neobrutalism ya da yumuşak gölgeler. Hiçbir bileşen prop’u değişmez.',
    materialsLink: 'Materyalleri önizle',
    palettesTitle: 'WCAG denetimli on palet, açık ve koyu',
    palettes:
      'On paletten birini seçmek için data-palette verin; her biri açık ve koyu modda WCAG AA kontrastı için denetlenmiştir.',
    palettesLink: 'Tema dokümanları',
    a11yTitle: 'Varsayılan olarak erişilebilir Vue bileşenleri',
    a11y: 'Klavye desteği, odak yönetimi ve ARIA etiketleme WAI-ARIA kalıplarını izler; hareket prefers-reduced-motion tercihine uyar.',
    a11yLink: 'Erişilebilirlik dokümanları',
    installTitle: 'rei-kit’i üç adımda kurun',
    install:
      'pnpm add rei-kit çalıştırın, tailwindcss ile kitin tokens.css, materials.css ve palettes.css dosyalarını içe aktarın, ardından bir bileşen kullanın.',
  },
}
