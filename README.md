# Burada Sizi Bekliyorum

**[▶ Oyunu tarayıcıda oyna](https://alitalhakamat.github.io/Burada-Sizi-Bekliyorum/)**

![Kuzey yolunda John, kırmızı montlu bir kadın ve yaklaşan zombiler](docs/kuzey-yolu.png)

> “Dur! Arkanda!”

Eski şerif John Hale şehirden kaçarken dağ yolunda bir kadın önüne çıkıyor. Aynada virajı dönen zombileri görüyorsun. Kadını almak için duracak mısın?

**Burada Sizi Bekliyorum**, piksel çizimlerle anlatılan Türkçe bir hayatta kalma oyunu. On sahnenin her birinde iki karttan birini seçiyorsun. Birine verdiğin söz, yanına aldığın bir eşya veya geride bıraktığın bir yolcu, birkaç sahne sonra yeniden karşına çıkabiliyor.

## Nasıl oynanır?

[Oyunu aç](https://alitalhakamat.github.io/Burada-Sizi-Bekliyorum/) ve ilk kartını seç. Telefonda veya bilgisayarda indirmeden oynayabilirsin.

### Çevrimdışı oynamak için

1. GitHub'da **Code → Download ZIP** seçeneğiyle projeyi indir.
2. ZIP dosyasını bir klasöre çıkar.
3. [index.html](index.html) dosyasını tarayıcında aç. Oyunu çalıştırmak için kurulum, sunucu veya internet bağlantısı gerekmez.

### Kontroller

Kartı seçtikten sonra kararının sonucunu oku. **Devam et** ile bir sonraki sahneye geç. Son kararın ardından **Son konuşma** düğmesiyle kapanışı gör.

| İşlem | Ekrandaki kontrol | Klavye |
| --- | --- | --- |
| İlk veya ikinci kartı seç | Karta dokun ya da tıkla | `1` veya `2` |
| Sonuçtan sonraki sahneye geç | Devam et | `→` |
| Önceki ekrana dön | Geri | `←` |
| Bir seçimi yeniden yap | Karar geçmişi içinden ilgili satır | — |
| Tüm kararları sıfırla | Baştan | — |

**İlerleme yalnızca açık sekmede tutulur.** Sayfayı yenilersen veya kapatırsan geçmiş silinir. Önceki bir karara döndüğünde o karar ve ardından gelenler silinir.

## Kararların etkisi

- **Ekip** — John tek başına başlar. Kalıcı ekibinde en fazla altı kişiye yer vardır. Tahliye edilen yolcular bu sınıra dahil değildir.
- **Cephane** — Başlangıçta altı mermin var. Silah sesi yakınlardaki zombileri çekebilir.
- **Eşyalar** — Şapka, kasatura ve araçlarla ilgili değişiklikleri **Ekip ve eşyalar** bölümünden takip edebilirsin.
- **Hikâye** — On ikili karar 1.024 seçim dizisi oluşturur. Bazı yollar aynı sahnede buluşur. Karakterler, diyaloglar ve kapanışın ayrıntıları geçmişe göre değişir.

## Senaryo ve geliştirme

[Resimli senaryo dosyası](docs/Burada_Sizi_Bekliyorum.docx) her iki kartın sonuçlarını, koşullu diyalogları ve sahne notlarını içerir. İlk oynayıştan sonra okumanı öneririz.

Oyun tek bir HTML dosyasında çalışan bir prototiptir. Harici kütüphane kullanmaz. Arayüz HTML ve CSS ile, sahneler JavaScript ve Canvas 2D ile oluşturulur. README'deki görsel yalnızca tanıtım içindir.

| Kod | Görev |
| --- | --- |
| `stages`, `ending` | Açılışları, kartları, sonuçları ve kapanışı tutar. |
| `state`, `delta` | Karar geçmişinden ekibi, cephaneyi, eşyaları ve son değişiklikleri hesaplar. |
| `resolve` | Önceki seçimlere uygun metni seçer. |
| `art`, `show` | Sahneyi çizer ve ekranı yeniler. |

### Hikâye testi

Node.js kuruluysa proje klasöründen aşağıdaki komutu çalıştırabilirsin. Ek paket gerekmez.

```sh
node tests/story.test.cjs
```

Test, 1.024 seçim dizisinin tamamında metinlerin çözümlenmesini, ekip sınırını, yinelenen karakterleri ve mermi sayısını denetler. Arayüzün görsel kontrolü için oyunu ayrıca tarayıcıda aç.
