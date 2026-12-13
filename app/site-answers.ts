import { archives, products, questions } from './content';

const normalize = (value: string) => value.toLocaleLowerCase('tr').normalize('NFD').replace(/\p{M}/gu, '').replace(/ı/g, 'i');
const productQueries = {
  prodekor: /pro\s*dekor|alci|plaster/,
  'masif-prekast': /masif|solid/,
  'hafif-prekast': /hafif|lightweight|\beps\b/,
  propiyer: /pro\s*piyer|pier/,
  prolevha: /pro\s*levha|cladding/,
};

function siteKnowledge(en: boolean) {
  const i = en ? 1 : 0;
  const catalogues = new Intl.ListFormat(en ? 'en-GB' : 'tr').format(
    products.filter(product => product.catalog).map(product => product.name[i]),
  );
  return [
    { match: /bayi|dealer|distribut/, href: '#bayilik', answer: en ? 'Use the Dealer Application button and enter your name, company, city, phone number and email. The form prepares a message for our dealership team.' : 'Bayi Başvurusu düğmesini açıp ad soyad, firma, şehir, telefon ve e-posta bilgilerinizi girin. Form bayilik ekibimize ileteceğiniz e-postayı hazırlar.' },
    { match: /katalog|catalog|brochure|pdf/, href: '#kataloglar', answer: en ? 'PDF catalogues are available for ' + catalogues + '.' : catalogues + ' PDF kataloglarını indirebilirsiniz.' },
    { match: /iletisim|telefon|adres|saat|kastamonu|contact|phone|email|address|hours|neredesiniz|where are you/, href: 'contact/', answer: en ? 'Call +90 532 059 73 26 or email info@proprojeyapi.com.tr. Address: İnönü Mahallesi, On Sekizinci Sokak No:32/D, Kastamonu, Türkiye. Hours: Monday–Saturday 09:00–19:00.' : '+90 532 059 73 26 veya info@proprojeyapi.com.tr üzerinden ulaşabilirsiniz. Adres: İnönü Mahallesi On Sekizinci Sokak No:32/D, Kastamonu. Çalışma saatleri Pazartesi–Cumartesi 09.00–19.00.' },
    { match: /fiyat|price|teklif|quote|cost|maliyet/, href: 'contact/', answer: questions[3][i + 2] },
    { match: /yangin|eps yog|fire|density/, href: 'services/hafif-prekast/', answer: questions[1][i + 2] },
    { match: /dayanik|durab/, href: 'services/hafif-prekast/', answer: questions[6][i + 2] },
    { match: /montaj|install/, href: 'services/hafif-prekast/', answer: questions[2][i + 2] },
    ...products.map(product => ({
      match: productQueries[product.slug],
      href: 'services/' + product.slug + '/', answer: product.name[i] + ' · ' + product.description[i],
    })),
    { match: /proje|project|galeri|gallery|referans/, href: 'projects/', answer: en ? 'The project archive contains photos of Prodekor and Lightweight Precast installations. Filter by product family to browse the galleries.' : 'Proje arşivinde Prodekor ve Hafifletilmiş Prekast uygulamalarının fotoğrafları var. Galerileri ürün ailesine göre filtreleyebilirsiniz.' },
    { match: /hakkinda|about|tarih|1983|2006|history|kimdir/, href: 'about/', answer: en ? 'Proproje’s professional roots date to 1983. The business partnership began in 2006.' : 'Proproje’nin mesleki geçmişi 1983’e, ticari ortaklığı 2006’ya uzanır.' },
    { match: /hizmet|service|cozum|solution|prekast|precast|restorasyon|danisman|guclendir|strengthen|consult/, href: 'services/', answer: en ? 'Our services include façade and precast systems, interior decoration, restoration and strengthening, project management and plant consultancy.' : 'Cephe ve prekast sistemleri, iç mekân dekorasyonu, restorasyon ve güçlendirme, proje yönetimi ve tesis danışmanlığı sunuyoruz.' },
  ];
}

type Answer = { answer: string; href: string; topic?: string };

export function siteAnswer(question: string, en: boolean, previousTopic?: string): Answer {
  const entries = siteKnowledge(en);
  const query = normalize(question);
  const productEntry = entries.find(item => item.href.startsWith('services/') && item.answer.includes(' · ') && item.match.test(query));
  const followUp = /^(peki|ve |bunun|bu urun|onun|bunlarin|what about|and |does it|how about|its |it )|^(katalog|fiyat|montaj|dayaniklilik|catalogue|price|installation|durability)/.test(query);
  const topic = productEntry?.href ?? (followUp ? previousTopic : undefined);
  const product = products.find(item => 'services/' + item.slug + '/' === topic);
  if (product && /katalog|catalog|brochure|pdf/.test(query)) {
    const name = product.name[en ? 1 : 0];
    const answer = product.catalog
      ? (en ? 'The ' + name + ' PDF is available on the product page.' : name + ' PDF kataloğunu ürün sayfasından indirebilirsiniz.')
      : (en ? 'There is no ' + name + ' catalogue on the site. Contact our team for product documents.' : 'Sitede ' + name + ' kataloğu bulunmuyor. Ürün dokümanları için ekibimize ulaşabilirsiniz.');
    return { answer, href: product.catalog ? topic! : '#iletisim', topic };
  }
  if (product && product.slug !== 'hafif-prekast' && /yangin|fire|density|eps yog|dayanik|durab|montaj|install/.test(query)) {
    return { answer: en ? 'For technical details and installation requirements for this product, contact our team.' : 'Bu ürünün teknik detayları ve montaj koşulları için ekibimize ulaşabilirsiniz.', href: 'contact/', topic };
  }
  const project = archives.find(([, , title]) => query.includes(normalize(title)));
  if (project) {
    const [family, , title] = project;
    const name = products.find(item => item.slug === family)?.name[en ? 1 : 0];
    return {
      answer: en ? title + ' appears in the ' + name + ' project gallery. Open the archive to view its photos.' : title + ', ' + name + ' proje galerisinde yer alıyor. Fotoğraflarını proje arşivinde inceleyebilirsiniz.',
      href: 'projects/',
    };
  }
  const entry = entries.find(item => item.match.test(query));
  if (entry) return { answer: entry.answer, href: entry.href, topic };
  if (/^(merhaba|selam|hello|hi|hey)[!. ]*$/.test(query)) return {
    answer: en ? 'Hello! What would you like to know about Proproje?' : 'Merhaba! Proproje hakkında ne öğrenmek istersiniz?',
    href: '',
  };
  return {
    answer: en ? 'I couldn’t find an answer on the site. You can ask about products, projects, catalogues or dealerships, or contact our team.' : 'Bu sorunun yanıtını sitede bulamadım. Ürünler, projeler, kataloglar veya bayilik hakkında soru sorabilir ya da ekibimize ulaşabilirsiniz.',
    href: 'contact/',
    topic,
  };
}
