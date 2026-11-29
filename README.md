# Proproje Yapı İnşaat

Next.js App Router ile hazırlanmış iki dilli kurumsal site. Türkçe ana sayfa `/`, İngilizce ana sayfa `/en/` adresindedir.

## Yerel geliştirme

Node.js 20.9 veya üstünü kullanın.

```sh
npm ci
npm run dev
```

Siteyi http://localhost:3000 adresinde açın.

## Üretim

```sh
SITE_URL=https://alan-adiniz.example npm run build:static
```

`out/` dizinini, dizinlerdeki `index.html` dosyalarını sunan bir statik barındırma hizmetine yükleyin. `SITE_URL`, kanonik ve dil alternatifi adresleri için sitenin gerçek yayın adresi olmalıdır.

Ürünler, proje adları ve SSS içeriği `app/content.ts` dosyasındadır. Fotoğraflar `public/media/`, kataloglar `public/catalogs/` dizinindedir. Bayilik talepleri şirketin e-posta adresine yönlenir.

## Bayi başvurusu

Başvuru düğmesi beş alanlı bir form açar. Form, ziyaretçinin e-posta uygulamasında şirketin adresine gönderilecek bir taslak oluşturur. Gönderim ziyaretçinin e-posta uygulamasında tamamlanır.

## Site asistanı ve WhatsApp

Asistan Türkçe ve İngilizce site içeriğini tarayıcıda kullanır. Ürüne ilişkin kısa takip sorularında sohbetin konusunu dikkate alır. Ürün, proje, katalog, bayilik ve iletişim yanıtlarına ilgili sayfaların bağlantılarını ekler.

WhatsApp düğmesi şirketin +90 532 059 73 26 numarasını açar. Numara `app/[[...route]]/page.tsx` dosyasında ayarlanır.
