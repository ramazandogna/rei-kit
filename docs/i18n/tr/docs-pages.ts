/**
 * Her doküman sayfasının başlığı, tek satırlık özeti ve bölüm etiketleri;
 * slug ve bölüm kimliğine göre. Sıra ve kimlikler `docs.ts` ile aynıdır.
 */
export default {
  install: {
    title: 'Kurulum',
    summary: 'Boş bir klasörden ilk temalı ekranınıza.',
    sections: {
      'install-package': 'Paketi kurun',
      'runs-on': 'Çalıştığı ortamlar',
      start: 'Başlayın',
      requirements: 'Neyle çalışır',
      'step-create': '1. Bir Vue uygulaması oluşturun',
      'step-tailwind': '2. Tailwind CSS 4’ü ekleyin',
      'step-kit': '3. rei-kit’i ekleyin',
      'step-styles': '4. Stilleri içe aktarın',
      'step-use': '5. Bir bileşen kullanın',
      'step-screen': '6. Bir ekran oluşturun',
      'make-it-yours': 'Kendinize göre uyarlayın',
    },
  },
  conventions: {
    title: 'Kurallar',
    summary: 'Üç bileşeni öğrenin, gerisini tahmin edin.',
    sections: {
      rules: 'Kurallar',
    },
  },
  theming: {
    title: 'Tema',
    summary: 'Materyaller, paletler ve mod; bir parçayı nasıl geçersiz kılacağınız.',
    sections: {
      axes: 'Üç eksen',
      'axes-materials': 'Materyaller',
      'axes-palettes': 'Paletler',
      'axes-live-h': 'Üçü birden, canlı',
      override: 'Tek bir bileşeni geçersiz kılın',
    },
  },
  motion: {
    title: 'Hareket',
    summary: 'Bilinçli hareket eden öğeler ve azaltılmış hareketin ne yaptığı.',
    sections: {
      motion: 'Parçalar',
      'motion-ticker': 'NumberTicker',
      'motion-count': 'CountUp',
      'motion-rotate': 'TextRotate',
      'motion-type': 'TypeWriter',
      'motion-reveal': 'BaseReveal',
      'motion-marquee': 'BaseMarquee',
      'motion-shimmer': 'Shimmer',
      'motion-text-shimmer': 'TextShimmer',
      'motion-attention': 'Dikkat çekenler',
      reduced: 'Azaltılmış hareket',
    },
  },
  accessibility: {
    title: 'Erişilebilirlik',
    summary: 'WCAG AA paletleri, APG klavye kalıpları, test edilmiş.',
    sections: {
      what: 'Neleri kapsar',
    },
  },
  performance: {
    title: 'Boyut ve hız',
    summary: 'Ne kadar çok kullanırsanız o kadar küçük.',
    sections: {
      evidence: 'Kanıtlar',
      'evidence-css': 'CSS nereye gider',
      'evidence-a11y': 'Neyi iddia etmez',
    },
  },
  rtl: {
    title: 'Sağdan sola',
    summary: 'Her bileşen yansır, ok tuşları dahil.',
    sections: {
      try: 'Deneyin',
    },
  },
  check: {
    title: 'Kurulumunuzu denetleyin',
    summary: 'Bir bileşenin neden stilsiz göründüğünü bulun.',
    sections: {
      run: 'Denetimi çalıştırın',
    },
  },
}
