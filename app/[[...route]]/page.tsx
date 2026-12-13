import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Building2, Download, Camera, Layers3, Mail, MapPin, Menu, Phone, Plus, Shapes, SquareStack } from 'lucide-react';
import { archives, products, questions } from '../content';
import Gallery from '../gallery';
import { getReferences } from '../references';
import { DealerButton, ServicesMenu, SiteTools } from '../site-tools';

type Params = { route?: string[] };
const email = 'info@proprojeyapi.com.tr';
const phone = '+90 532 059 73 26';
const phoneNumber = '905320597326';
const tel = 'tel:+' + phoneNumber;
const maps = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('İnönü Mahallesi On Sekizinci Sokak No:32/D Kastamonu Türkiye');
const brand = 'Proproje Yapı İnşaat';
const icons = {
  prodekor: Shapes,
  'masif-prekast': Building2,
  'hafif-prekast': Layers3,
  propiyer: SquareStack,
  prolevha: Layers3,
};
const pages = [[], ['projects'], ['about'], ['contact'], ['services'], ...products.map(({ slug }) => ['services', slug])];
const lightweightPrecast = products.find(product => product.slug === 'hafif-prekast');

export function generateStaticParams() {
  return pages.flatMap(parts => [{ route: parts }, { route: ['en', ...parts] }]);
}

function getRoute(route: string[] = []) {
  const en = route[0] === 'en';
  const parts = en ? route.slice(1) : route;
  if (!pages.some(page => page.join('/') === parts.join('/'))) notFound();
  const suffix = parts.length ? parts.join('/') + '/' : '';
  return { en, parts, suffix, home: en ? '/en/' : '/', i: en ? 1 : 0 };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { en, parts, suffix, home, i } = getRoute((await params).route);
  const product = products.find(item => item.slug === parts[1]);
  const heading = product?.name[i] ?? ({ projects: en ? 'Projects' : 'Projeler', about: en ? 'About us' : 'Hakkımızda', services: en ? 'Services' : 'Hizmetlerimiz', contact: en ? 'Contact' : 'İletişim' }[parts[0]] ?? '');
  const title = heading ? heading + ' | ' + brand : brand + (en ? ' | Adding value to buildings' : ' | Binalarınıza değer katar');
  const description = product?.description[i] ?? (en ? 'Architectural façades, precast systems and interior finishes by Proproje Yapı İnşaat.' : 'Proproje Yapı İnşaat ile cephe, prekast sistemleri ve iç mekân uygulamaları.');
  const origin = process.env.SITE_URL;
  return {
    title, description, icons: '/favicon.ico',
    ...(origin ? { metadataBase: new URL(origin), alternates: { canonical: home + suffix, languages: { tr: '/' + suffix, en: '/en/' + suffix } } } : {}),
    openGraph: { title, description, locale: en ? 'en_GB' : 'tr_TR', type: 'website' },
  };
}

function getProjects(i: number) {
  return archives.flatMap(([group, directory, title]) => {
    const family = products.find(product => product.slug === group)!.name[i];
    const base = '/media/' + (group === 'prodekor' ? 'prodekor' : 'hafif_prekast') + '/' + directory + '/';
    const files = group === 'prodekor'
      ? readdirSync(join(process.cwd(), 'public/media/prodekor', directory))
      : readdirSync(join(process.cwd(), 'public/media/hafif_prekast', directory));
    const photos = files
      .filter(file => file.endsWith('.webp')).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
      .map(file => base + encodeURIComponent(file));
    return photos.length ? [{ group, family, title, photos }] : [];
  });
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { en, home, i, parts, suffix } = getRoute((await params).route);
  const t = (tr: string, english: string) => en ? english : tr;
  const product = products.find(item => item.slug === parts[1]);
  const projects = parts.length === 0 || parts[0] === 'projects' ? getProjects(i) : [];
  const references = product ? getReferences(product.slug) : [];
  const contact = t('İletişim', 'Contact');
  const hours = t('Pazartesi–Cumartesi', 'Monday–Saturday') + ' · 09.00–19.00';
  const address = <>İnönü Mah. On Sekizinci Sokak No:32/D<br/>Kastamonu, Türkiye</>;
  const nav = [
    [t('Hakkımızda', 'About us'), home + 'about/'],
    [t('Hizmetlerimiz', 'Services'), home + 'services/'],
    [t('Projeler', 'Projects'), home + 'projects/'],
    [t('Kataloglar', 'Catalogues'), home + '#kataloglar'],
    [contact, home + 'contact/'],
  ];
  const download = t('Kataloğu indir', 'Download catalogue');
  const projectTitle = t('Seçili projeler', 'Selected projects');
  const language = <a className="language" href={(en ? '/' : '/en/') + suffix} hrefLang={en ? 'tr' : 'en'} aria-label={t('View in English', 'Türkçe görüntüle')}><img src={en ? '/flags/tr.svg' : '/flags/gb.svg'} alt="" width="23" height="16"/>{en ? 'TR' : 'EN'}</a>;
  const menu = nav.map(([name, href]) => href === home + 'services/' ? (
    <ServicesMenu key={href} label={name} links={[
      { label: t('Tüm hizmetler', 'All services'), href },
      ...products.map(item => ({ label: item.name[i], href: href + item.slug + '/' })),
    ]}/>
  ) : <a key={href} href={href}>{name}</a>);
  const catalogue = (key: string) => '/catalogs/' + key + '-katalog.pdf';
  const faq = <div className="faqs">{questions.map(([qTr, qEn, aTr, aEn]) => <details key={qTr}><summary>{t(qTr, qEn)}<Plus size={19}/></summary><p>{t(aTr, aEn)}</p></details>)}</div>;

  return <>
    <a className="skip" href="#main">{t('İçeriğe geç', 'Skip to content')}</a>
    <header className="header"><div className="wrap header-inner">
      <a className="logo" href={home} aria-label={brand}><img src="/logo.webp" width="62" height="52" alt=""/><span>PROPROJE<small>YAPI İNŞAAT</small></span></a>
      <nav className="desktop" aria-label={t('Ana menü', 'Main menu')}>{menu}</nav>
      <div className="header-actions">{language}<DealerButton en={en} compact/>
        <details className="mobile-menu"><summary aria-label={t('Menü', 'Menu')}><Menu size={24}/></summary><nav aria-label={t('Mobil menü', 'Mobile menu')}>{menu}<DealerButton en={en}/></nav></details>
      </div>
    </div></header>
    <main id="main">
    {parts.length === 0 ? <>
      <section className="hero">
        <img className="hero-photo" src="/media/slides/slide-1.webp" alt="" fetchPriority="high" width="1900" height="1000"/>
        <div className="wrap hero-inner">
          <p className="eyebrow">{t('Cephe sistemleri ve dekorasyon', 'Façade systems and decoration')}</p>
          <h1>{t('Binalarınıza', 'Adding value')} <em>{t('değer katar.', 'to buildings.')}</em></h1>
          <p className="hero-copy">{t('Dış cepheden iç mekâna, mimari tasarımı ustalıkla hayata geçiren yapı çözümleri.', 'From exterior façades to interior finishes, we bring architectural designs to life with skilled craftsmanship.')}</p>
          <div className="actions"><a className="button" href="#cozumler">{t('Çözümleri keşfet', 'Explore solutions')}</a><a className="button outline" href={home + 'projects/'}>{t('Projeleri incele', 'View projects')}</a></div>
        </div>
      </section>
      <section className="solutions section" id="cozumler"><div className="wrap">
        <p className="eyebrow">{t('Ürün aileleri', 'Product families')}</p>
        <div className="section-head"><h2>{t('Her yapıya özel çözümler.', 'Solutions for every building.')}</h2><p>{t('Cephe sistemlerinden alçı dekorasyonuna, projenizin ihtiyaçlarına uygun ürün ailesini keşfedin.', 'From façade systems to plaster decoration, find the product family that suits your project.')}</p></div>
        <div className="solutions-grid">{products.map(item => {
          const Icon = icons[item.slug];
          return <a className="solution" key={item.slug} href={home + 'services/' + item.slug + '/'}><Icon size={25} strokeWidth={1.45}/><h3>{item.name[i]}</h3><span>{t('Ürünü incele', 'View product')}</span></a>;
        })}</div>
      </div></section>
      <section className="section work"><div className="wrap">
        <div className="section-head"><div><p className="eyebrow">{t('Uygulamalar', 'Our work')}</p><h2>{projectTitle}</h2></div><a className="button line" href={home + 'projects/'}>{t('Tüm projeleri gör', 'See all projects')}</a></div>
        <Gallery projects={projects.slice(0, 3)} en={en} filter={false}/>
      </div></section>
      <section className="section about" id="kurumsal"><div className="wrap split">
        <img src="/media/slides/slide-4.webp" alt={t('Proproje Yapı tesisi', 'Proproje Yapı facility')} width="700" height="530" loading="lazy"/>
        <div><p className="eyebrow">{t('Proproje hakkında', 'About Proproje')}</p><h2>{t('Yılları kaplayan kalite ve sanat.', 'Craftsmanship across generations.')}</h2>
          <p>{t('Mesleki geçmişi 1983’e uzanan Proproje Yapı, 2006’da başlayan ticari ortaklıkla iç mekân dekorasyonu ve cephe uygulamalarında uzmanlığını geliştirdi.', 'With professional roots dating to 1983, Proproje Yapı developed its expertise in interior decoration and façade applications through a business partnership launched in 2006.')}</p>
          <p>{t('Konut, otel, ticari yapı ve üretim tesislerinde çalışıyoruz. Uygulamalarımız cephe ve prekast sistemlerini, restorasyon ve güçlendirmeyi, proje yönetimini ve tesis kurulum danışmanlığını kapsar.', 'We work across residential, hospitality, commercial and industrial projects. Our services cover façade and precast systems, restoration and strengthening, project management and plant setup consultancy.')}</p>
          <ul className="values"><li>{t('İş güvenliği', 'Site safety')}</li><li>{t('Ustalık', 'Craftsmanship')}</li><li>{t('Kalite güvencesi', 'Quality assurance')}</li></ul>
        </div>
      </div></section>
      <section className="section" id="kataloglar"><div className="wrap"><p className="eyebrow">{t('Dokümanlar', 'Resources')}</p><h2>{t('Ürün katalogları', 'Product catalogues')}</h2>
        <div className="catalog-grid">{products.filter(item => item.catalog).map(item => <a className="catalog" key={item.slug} href={catalogue(item.catalog!)} download><span><small>PDF</small><strong>{item.name[i]}</strong><span>{download}</span></span><Download size={21}/></a>)}</div>
      </div></section>
      {lightweightPrecast && <section className="section faq"><div className="wrap split"><div><p className="eyebrow">{lightweightPrecast.name[i]}</p><h2>{t('Sık sorulan sorular', 'Frequently asked questions')}</h2></div>{faq}</div></section>}
    </> : parts[0] === 'about' ? <>
      <section className="section interior"><div className="wrap split"><div>
        <p className="eyebrow">{t('Hakkımızda', 'About us')}</p>
        <h1>{t('Yılları kaplayan kalite ve sanat.', 'Craftsmanship across generations.')}</h1>
        <p>{t('Mesleki geçmişimiz 1983’e uzanıyor. 2006’da başlayan ticari ortaklıkla alçı dekorasyonundan dış cephe prekast uygulamalarına uzanan uzmanlığımızı geliştirdik.', 'Our professional roots date to 1983. A business partnership launched in 2006 helped us develop expertise spanning plaster decoration and precast façades.')}</p>
      </div><img src="/media/slides/slide-4.webp" alt={t('Proproje Yapı tesisi', 'Proproje Yapı facility')} width="700" height="530"/></div></section>
      <section className="section"><div className="wrap split">
        <div><p className="eyebrow">{t('Yaklaşımımız', 'Our approach')}</p><h2>{t('Tasarım detayından saha uygulamasına.', 'From design details to on-site installation.')}</h2></div>
        <div><p>{t('Konut, otel, alışveriş merkezi, ticari yapı ve üretim tesislerinde çalışıyoruz. İç ve dış mekân uygulamalarında iş güvenliğini, ustalığı, kalite güvencesini ve mimari bütünlüğü gözetiyoruz.', 'We work across homes, hotels, shopping centres, commercial buildings and industrial facilities. Site safety, skilled craftsmanship, quality assurance and architectural coherence guide our interiors and façades.')}</p>
        <a className="button" href={home + 'services/'}>{t('Hizmetlerimizi inceleyin', 'Explore our services')}</a></div>
      </div></section>
    </> : parts[0] === 'services' && !product ? <>
      <section className="section interior"><div className="wrap"><p className="eyebrow">{brand}</p><h1>{t('Hizmetlerimiz', 'Our services')}</h1><p>{t('Cephe, iç mekân ve proje yönetimi çözümlerimizi keşfedin.', 'Explore our façade, interior and project management services.')}</p></div></section>
      <section className="section"><div className="wrap"><div className="service-list">{products.map(item => {
        const Icon = icons[item.slug];
        return <article key={item.slug}><Icon size={27}/><h3>{item.name[i]}</h3><p>{item.description[i]}</p><a className="button line" href={home + 'services/' + item.slug + '/'}>{t('Ürünü incele', 'View product')}</a></article>;
      })}</div></div></section>
      <section className="section faq"><div className="wrap"><h2>{t('Uygulama ve danışmanlık', 'Installation and consultancy')}</h2><div className="service-list">
        <article><h3>{t('Cephe ve prekast uygulamaları', 'Façade and precast installation')}</h3><p>{t('Yeni yapı ve yenileme projeleri için cephe sistemi seçimi ve uygulaması.', 'Façade system selection and installation for new construction and renovation.')}</p></article>
        <article><h3>{t('Restorasyon ve güçlendirme', 'Restoration and strengthening')}</h3><p>{t('Mevcut yapıların yenilenmesine yönelik restorasyon ve güçlendirme çalışmaları.', 'Restoration and strengthening work for existing buildings.')}</p></article>
        <article><h3>{t('Proje ve tesis danışmanlığı', 'Project and plant consultancy')}</h3><p>{t('Proje yönetimi ile yurt içi ve yurt dışı üretim tesislerinin kurulum ve işletmesine yönelik danışmanlık.', 'Project management and consultancy for establishing and operating production facilities in Türkiye and abroad.')}</p></article>
      </div></div></section>
    </> : parts[0] === 'contact' ? <>
      <section className="section interior"><div className="wrap"><h1>{contact}</h1><p>{t('Ürünlerimiz, teklif ve bayilik hakkında ekibimize ulaşın.', 'Get in touch about products, quotes and dealerships.')}</p></div></section>
      <section className="section gallery-section" aria-label={t('İletişim bilgileri', 'Contact details')}><div className="wrap service-list contact-list">
        <article><Phone size={24}/><h2>{t('Telefon', 'Phone')}</h2><a href={tel}>{phone}</a><a href={'https://wa.me/' + phoneNumber} target="_blank" rel="noopener noreferrer">WhatsApp</a></article>
        <article><Mail size={24}/><h2>{t('E-posta', 'Email')}</h2><a href={'mailto:' + email}>{email}</a></article>
        <article><MapPin size={24}/><h2>{t('Adres ve çalışma saatleri', 'Address and hours')}</h2><p>{address}</p><p>{hours}</p><a href={maps}>{t('Haritada aç', 'Open in Maps')}</a></article>
      </div></section>
    </> : product ? <>
      <section className="section interior"><div className={'wrap' + (product.image ? ' split' : '')}><div>
        <a className="back" href={home + 'services/'}>{t('Tüm çözümler', 'All solutions')}</a>
        <h1>{product.name[i]}</h1><p>{product.description[i]}</p>
        <div className="actions"><a className="button" href={home + 'contact/'}>{t('Teklif isteyin', 'Request a quote')}</a>
        {product.catalog && <a className="button line" href={catalogue(product.catalog)} download><Download size={17}/>{download}</a>}</div>
      </div>{product.image && <img src={'/media/' + product.image + '.webp'} alt={product.name[i]} width="700" height="530"/>}</div></section>
      {references.length > 0 && <section className="section gallery-section" id="referanslar" aria-labelledby="reference-heading"><div className="wrap">
        <h2 id="reference-heading">{t('Referanslar', 'References')}</h2>
        <Gallery projects={references} en={en} filter={false}/>
      </div></section>}
      {product.slug === 'hafif-prekast' && <section className="section faq"><div className="wrap split"><h2>{t('Sık sorulan sorular', 'Frequently asked questions')}</h2>{faq}</div></section>}
    </> : <>
      <section className="section interior"><div className="wrap"><a className="back" href={home}>{t('Ana sayfa', 'Home')}</a><h1>{t('Proje arşivi', 'Project archive')}</h1><p>{t('Prodekor ve Hafifletilmiş Prekast uygulamalarını ürün ailesine göre keşfedin.', 'Explore Prodekor and Lightweight Precast installations by product family.')}</p></div></section>
      <section className="section gallery-section"><div className="wrap"><Gallery projects={projects} en={en}/></div></section>
    </>}
    </main>
    <footer id="iletisim"><div className="wrap">
      {parts.length === 0 && <section className="footer-dealer" id="bayilik">
        <div><h2>{t('Bayilik ağımıza katılın', 'Join our dealer network')}</h2><p>{t('Bayilik fırsatları, teknik eğitim ve saha desteği.', 'Dealership opportunities, technical training and on-site support.')}</p></div>
        <DealerButton en={en}/>
      </section>}
      <div className="footer-grid">
        <h2>{contact}</h2>
        <div className="contacts">
          <a href={tel}><Phone size={16}/>{phone}</a>
          <a href={'mailto:' + email}><Mail size={16}/>{email}</a>
        </div>
        <div className="contacts">
          <a href={maps}><MapPin size={16}/><span>{address}</span></a>
          <p>{hours}</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {brand}</span>
        <a href="https://www.instagram.com/proprojeyapiinsaat/"><Camera size={16}/>Instagram</a>
      </div>
    </div></footer>
    <SiteTools en={en} home={home} phoneNumber={phoneNumber}/>
  </>;
}
