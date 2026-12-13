const productDefinitions = [
  {
    slug: 'prodekor', name: ['Prodekor', 'Prodekor'], image: 'aboutus2', catalog: 'prodekor',
    description: ['Konut, otel ve ticari mekânlar için alçı dekorasyonu ve iç mekân yüzey uygulamaları. Geleneksel detaylar, projenin mimari diliyle birlikte ele alınır.', 'Plaster decoration and interior finishes for homes, hotels and commercial spaces. Traditional details are developed in keeping with the architectural character of each project.'],
  },
  {
    slug: 'masif-prekast', name: ['Masif Prekast', 'Solid Precast'], image: null, catalog: null,
    description: ['Bina ve altyapı projelerinde kullanılmak üzere kontrollü fabrika koşullarında üretilen klasik prekast elemanlar.', 'Conventional precast elements produced under controlled factory conditions for building and infrastructure projects.'],
  },
  {
    slug: 'hafif-prekast', name: ['Hafifletilmiş Prekast', 'Lightweight Precast'], image: 'hafif_prekast/incek_beverly/1', catalog: 'hafif-prekast',
    description: ['EPS çekirdek ve takviyeli harç kaplamadan oluşan cephe sistemi. Hafif bileşenler taşıma ve montajı kolaylaştırır.', 'A façade system combining an EPS core with a reinforced mortar coating. Lightweight components simplify handling and installation.'],
  },
  {
    slug: 'propiyer', name: ['Pro Piyer', 'Pro Piyer'], image: null, catalog: 'propiyer', hidden: true,
    description: ['Kolay ve hızlı uygulama hedefiyle geliştirilen piyer çözümü. Ürün seçenekleri için kataloğu inceleyebilirsiniz.', 'A pier system designed for straightforward, efficient installation. Explore the catalogue for available options.'],
  },
  {
    slug: 'prolevha', name: ['Pro Levha', 'Pro Levha'], image: null, catalog: null, hidden: true,
    description: ['Yeni yapılar ve yenileme projeleri için farklı renk, doku ve blok seçenekleri sunan cephe kaplaması.', 'Façade cladding for new construction and renovation, available in a range of colours, textures and block formats.'],
  },
] as const;

export const products = productDefinitions.filter(product => !('hidden' in product && product.hidden));

export const archives = [
  ['hafif-prekast', 'incek_beverly', 'İncek Beverly'],
  ['hafif-prekast', 'zeray_country', 'Zeray Country'],
  ['hafif-prekast', 'pelikan29', 'Pelikan 29'],
  ['hafif-prekast', 'artstyle', 'Artstyle'],
  ['hafif-prekast', 'berrakfirin', 'Berrak Fırın'],
  ['hafif-prekast', 'bitutam', 'Bi Tutam'],
  ['hafif-prekast', 'cankiri_tuz_magarasi', 'Çankırı Tuz Mağarası'],
  ['hafif-prekast', 'ka_yapi_okmeydani', 'Ka Yapı Okmeydanı'],
  ['hafif-prekast', 'koskeroglu', 'Köskeroğlu'],
  ['hafif-prekast', 'pelikan9', 'Pelikan 9'],
  ['hafif-prekast', 'seyidoglu', 'Seyidoğlu'],
  ['prodekor', 'almanya_neska', 'Neska'],
  ['prodekor', 'antalya_kamelya', 'Kamelya'],
  ['prodekor', 'antalya_kemer', 'Kemer'],
];

export const questions = [
  ['Sistem hangi malzemelerden oluşur?', 'What is the system made of?', 'EPS çekirdek, takviyeli harç kaplamayla bir araya gelir.', 'An EPS core is combined with a reinforced mortar coating.'],
  ['EPS yoğunluğu ve yangına tepki bilgisine nasıl ulaşırım?', 'Where can I find EPS density and fire reaction information?', 'Projenizde kullanılacak ürünün teknik dokümanlarını ekibimizden isteyebilirsiniz.', 'Ask our team for the technical documentation for the product specified for your project.'],
  ['Üretim ve montaj nasıl planlanır?', 'How are production and installation planned?', 'Ölçüler, detaylar ve saha koşulları değerlendirilerek uygulama planı oluşturulur.', 'The application plan is based on dimensions, detailing and site conditions.'],
  ['Fiyat nasıl belirlenir?', 'How is pricing determined?', 'Teklif, uygulama alanı, ürün seçimi ve montaj kapsamı üzerinden hazırlanır.', 'Quotes are based on the area, product selection and installation scope.'],
  ['Hangi yüzeylerde uygulanabilir?', 'Which surfaces can it be installed on?', 'Alt yüzey ve bağlantı detayları projeye göre değerlendirilir.', 'Substrates and fixing details are assessed for each project.'],
  ['Hafif sistemin avantajı nedir?', 'What is the benefit of a lightweight system?', 'Düşük ağırlık, elemanların taşınmasını ve sahada konumlandırılmasını kolaylaştırır.', 'Reduced weight makes components easier to handle and position on site.'],
  ['Dayanıklılık nasıl değerlendirilir?', 'How is durability assessed?', 'Maruziyet koşulları, ürün detayı ve montaj kapsamı birlikte incelenir.', 'Exposure conditions, product details and the installation specification are considered together.'],
];
