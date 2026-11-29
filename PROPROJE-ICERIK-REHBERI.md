# Proproje Yapı İnşaat — Yeni web sitesi için içerik rehberi

Bu belge, Proproje Yapı’nın mevcut web sitesindeki marka hikâyesini, ürün ve hizmetlerini, proje arşivini ve site akışını kayda alır. Yeni sitede içerikler yeniden düzenlenebilir ve anlatım güncellenebilir. Sayfa hiyerarşisi, renkler, tipografi ve bileşen tasarımları yeni tasarım çalışmasında belirlenebilir.

Kaynak [mottcalem/proproje](https://github.com/mottcalem/proproje) deposundaki Next.js projesidir.

## Marka ve kurumsal anlatı

- **Marka adı** — Proproje Yapı İnşaat. Sitede görünen slogan “Binalarınıza değer katar”.
- **Geçmiş** — Kurumsal metin, markanın mesleki deneyimini 1983’e dayandırır. 2006’da başlayan ticari ortaklıktan ve PROPROJE, PROKAST ve PRODEKOR adlarının tescillendiğinden söz eder. PROKAST, dış cephe prekast uygulamalarıyla ilişkilendirilir.
- **Uzmanlık** — Alçı dekorasyonu, iç ve dış mekân uygulamaları, cephe ve prekast sistemleri, restorasyon ve güçlendirme, proje yönetimi ve danışmanlık. Kurumsal metinde yurt içi ve yurt dışı fabrika kurulumu ve işletme danışmanlığı da yer alır.
- **Uygulama alanları** — Konut ve rezidanslar, oteller, AVM’ler, ticari yapılar, kamu ve özel sektör yatırımları, fabrika ve üretim alanları.
- **Marka değerleri** — İş güvenliği, ustalık, kalite güvencesi ve estetik. Mevcut Hakkımızda bölümü “Yılları Kaplayan Kalite ve Sanat” başlığıyla bu anlatıyı kurar.

Metnin kaynağı [About.tsx](app/components/About.tsx), uygulama alanlarının kaynağı [WorkAndReferences.tsx](app/components/WorkAndReferences.tsx).

## Ürün ve hizmet aileleri

| Aile | Mevcut konumlandırma | Mevcut sayfa |
| --- | --- | --- |
| **Prodekor** | İç mekân alçı dekorasyonu ve estetik yüzey uygulamaları. Konut, otel ve ticari yapılarda geleneksel detayları modern çizgilerle birleştiren uygulamalar. | `/services/prodekor` |
| **Masif Prekast** | Fabrikada kontrollü üretilen klasik prekast elemanlar. Bina, köprü ve altyapı uygulamaları hizmet metninde yer alır. | `/services/masif-prekast` |
| **Hafifletilmiş Prekast** | Şirketin Ar-Ge ürünü olarak sunulan, EPS çekirdek ve takviyeli harç kaplamadan oluşan sistem. Anlatı düşük ağırlık, kolay taşıma ve hızlı montaja odaklanır. | `/services/hafif-prekast` |
| **Pro Piyer** | Hızlı ve kolay uygulama vurgusuyla tanıtılan piyer çözümü. Sitede “Propiyer” yazımı da kullanılır. | `/services/propiyer` |
| **Pro Levha** | Yeni yapılara ve yenileme projelerine yönelik cephe kaplaması. Renk, doku ve blok seçenekleri ile cephe uygulamasında hız vurgulanır. | `/services/prolevha` |

Ürün tanımlarının kaynağı [Services.tsx](app/components/Services.tsx).

## Proje arşivi

- **Prodekor** — `almanya_neska` (5 fotoğraf), `antalya_kamelya` (4) ve `antalya_kemer` (6). Bunlar klasör adlarıdır. Resmî proje adları, konumlar ve yıllar marka ekibinden alınmalı. Kartlardaki “ffff” başlığı, “dddddd” açıklaması ve tekrarlanan İstanbul/2024 bilgisi yayına hazır içerik olarak kullanılmamalı. Fotoğraflar [public/images/prodekor](public/images/prodekor) altında.
- **Hafifletilmiş Prekast** — Sayfada 21 kayıt var. Artstyle, Berrak Fırın, Bi Tutam, Çankırı Tuz Mağarası, İncek Beverly, Ka Yapı Okmeydanı, Köskeroğlu, Pelikan 9, Pelikan 29, Seyidoğlu ve Zeray Country arşivden örnekler. Kayıtların tamamı [Hafifletilmiş Prekast sayfasında](app/services/hafif-prekast/page.tsx), fotoğraflar [public/images/hafif_prekast](public/images/hafif_prekast) altında. Şile kaydının tek fotoğrafı eksik. “Proje” ve “Ham Rasimler” gibi başlıklar editoryal kontrol gerektiriyor.
- **Masif Prekast** — Mevcut sayfa Prodekor’un üç kaydını ve fotoğraflarını tekrar kullanıyor. Masif Prekast için ayrı proje kayıtları ve görseller temin edilmeli.
- **Pro Piyer ve Pro Levha** — Menüden erişilen yer tutucu sayfalar var. Bu iki ürün için ürün fotoğrafları, uygulama örnekleri ve teknik içerik yeni siteyi tamamlamak için gerekli.

Yeni sitede her proje için kullanılabilecek içerik alanları arasında doğrulanmış proje adı, bağlı ürün ailesi, konum, yıl, yapı türü, uygulama kapsamı, kısa açıklama, kapak görseli ve açıklamalı fotoğraf galerisi yer alır.

## Kataloglar ve SSS

| Katalog | Dosya durumu |
| --- | --- |
| Prodekor | [Prodekor PDF](public/catalogs/prodekor-katalog.pdf) depoda mevcut. |
| Hafifletilmiş Prekast | [Hafif Prekast PDF](public/catalogs/hafif-prekast-katalog.pdf) depoda mevcut. |
| Pro Piyer | [Pro Piyer PDF](public/catalogs/propiyer-katalog.pdf) depoda mevcut. |
| Masif Prekast | Katalog kartı var. Bağlandığı `masif-prekast-katalog.pdf` depoda eksik. |

Katalog kartlarında görünen yayın yılı ve sayfa sayısı, yeni siteye geçerken PDF’lerle karşılaştırılmalı. Pro Levha için mevcut katalog listesinde kart yok. [Catalogs.tsx](app/components/Catalogs.tsx)

SSS, Hafifletilmiş Prekast üzerine yedi soru içerir. Konular EPS yoğunluğu ve yangına tepki, ürün bileşimi, üretim ve montaj, fiyat, uygulama biçimi, avantajlar ve dayanıklılıktır. Mevcut arayüzde kategori filtresi ve açılır cevaplar bulunur. [Faq.tsx](app/components/Faq.tsx)

## İletişim ve bayilik

| Alan | Mevcut içerik |
| --- | --- |
| Telefon | [+90 532 059 73 26](tel:+905320597326) |
| E-posta | [info@proprojeyapi.com.tr](mailto:info@proprojeyapi.com.tr) |
| Adres | İnönü Mahallesi On Sekizinci Sokak No:32/D, Kastamonu / Türkiye |
| Çalışma saatleri | Pazartesi–Cumartesi, 09.00–19.00 |
| Sosyal medya | [Instagram · @proprojeyapiinsaat](https://www.instagram.com/proprojeyapiinsaat/) |

Bayilik içeriği, Türkiye genelinde bayi ağına katılımı anlatır. Bölgesel münhasır satış hakkı, teknik eğitim ve saha desteği, bayi fiyat avantajı, pazarlama materyalleri ve stok/teslimat önceliği vaatleri yer alır. Mevcut ön yüz telefon ve e-posta üzerinden iletişime yönlendirir. [Dealership.tsx](app/components/Dealership.tsx)

## Mevcut sitenin yapısı ve işleyişi

Ana sayfada bölümler şu sırada yer alır. [app/page.tsx](app/page.tsx)

1. **Açılış slaytları** — Bayilik, şirket deneyimi, Hafifletilmiş Prekast ve Pro Levha.
2. **Hakkımızda** — Kurumsal geçmiş, çalışma alanları ve deneyim göstergeleri.
3. **Proje galerisi** — Marka filtreleri ve mevcut görsel klasörlerinden alınan fotoğraf ön izlemeleri.
4. **Çalışma alanları ve referanslar** — Cephe ve prekast, restorasyon ve güçlendirme, fabrika ve üretim tesisi kurulumları ile uygulama alanları.
5. **Hizmetler** — Beş ürün ailesi arasında geçiş, ürün özellikleri ve ilgili sayfaya bağlantı.
6. **SSS** — Kategori filtresi ve açılır cevaplar.
7. **Kataloglar** — PDF indirme bağlantıları.
8. **Bayilik** — İş ortaklığı teklifi ve iletişim.
9. **İletişim** — Telefon, e-posta, adres ve çalışma saatleri.

Üst ve alt menü tüm sayfalarda ortaktır. Üst menü, ana sayfa bölümlerine ve “Markalar” açılır menüsü üzerinden beş ürün yoluna erişim sağlar. Proje sayfalarında kapak fotoğraflı kartlar ve fotoğraflar arasında geçiş yapılabilen tam ekran galeri bulunur. Tasarımda koyu antrasit, açık krem ve altın tonları, güçlü başlıklar ve geniş fotoğraf alanları kullanılır. [Navbar.tsx](app/components/Navbar.tsx) · [Footer.tsx](app/components/Footer.tsx) · [layout.tsx](app/layout.tsx)

- **Teknik yapı** — Next.js 16 App Router, React, TypeScript, Tailwind CSS ve Lucide ikonları kullanılır. Sayfa bileşenleri `app/` altında, fotoğraflar ve PDF’ler `public/` altında. Metin ve proje verilerinin büyük bölümü doğrudan bileşenlerde tanımlıdır.
- **Görsel kaynaklar** — [Logo](public/logo6.png), [açılış görselleri](public/images/slides), [Hakkımızda görseli 1](public/images/aboutus1.jpg), [Hakkımızda görseli 2](public/images/aboutus2.jpg) ve proje arşivleri.
- **Bayilik akışı** — `/dealership/[slug]` yer tutucu bir sayfadır. `POST /api/dealers/apply` ad soyad, firma, şehir, telefon ve e-posta alanlarını alıp MongoDB’ye kaydetmek üzere yazılmıştır. Ana sayfada bu API’ye bağlı bir başvuru formu yoktur.
- **Bağlantı kontrolü** — Açılışta bayilik için kullanılan `/dealership` adresinin karşılığı eksik. Ana sayfa ve ürün sayfaları arasında geçişte bölüm bağlantıları, alt menüdeki marka bağlantıları ve “Projelerimiz” çağrısı gerçek hedefleriyle eşleştirilmeli. Türkçe site için mevcut `lang="en"` değeri `lang="tr"` olarak güncellenmeli.

## Yeni site için içerik kararları

Yeni tasarımda marka tanıtımı, ürün seçimi, proje inceleme, katalog indirme ve iletişime geçme yolları öne çıkarılabilir. Ana sayfa marka vaadini ve seçili uygulamaları gösterirken ürün sayfaları kullanım alanını, teknik dokümanları ve ilgili projeleri bir araya getirebilir. Proje arşivi, ziyaretçinin ürün ailesine veya yapı türüne göre örnek bulmasını sağlayabilir. Bayilik için doğrudan iletişim akışı veya bağımsız başvuru sayfası tasarlanabilir.

Yayın öncesi marka ekibinden şu içerikler teyit edilmeli:

- **Kurumsal bilgiler** — 1983 ve 2006 tarihleri, marka tescilleri, 30+ yıl deneyim, 140+ proje, %98 memnuniyet ve TSE onaylı altı marka ifadeleri.
- **Teknik ve karşılaştırmalı iddialar** — %30 ağırlık farkı, %40’a kadar maliyet avantajı, 3–5 kat montaj artışı, eşdeğer dayanım, EPS’nin yangına tepki sınıfı, standart uyumu ve patent durumu. Pro Piyer hizmet kartında Hafifletilmiş Prekast’tan tekrarlanan özelliklerin ürün bazında kontrolü.
- **Bayilik bilgileri** — 2+ aktif bayi sayısı, 81 il hedefi, münhasırlık ve diğer destek koşulları.
- **Proje ve katalog verileri** — Resmî proje adları, uygulama kapsamları, eksik proje fotoğrafları, Masif Prekast kataloğu ve PDF sürümleri.
