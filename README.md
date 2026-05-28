````markdown name=README.md
# 💧 Su Hatırlatıcı - Progressive Web App

Sağlıklı yaşam için sabah 8'den akşam 10'a kadar her 2 saatte seni su içmeye hatırlatan modern bir Progressive Web App uygulaması.

## 🎯 Özellikler

- ✅ **2 Saatlik Bildirimler** - 08:00, 10:00, 12:00, 14:00, 16:00, 18:00, 20:00, 22:00
- ✅ **Offline Çalışma** - İnternet olmadan da tam işlevsellik
- ✅ **İstatistik Takibi** - Günlük su tüketimini ve aktif saatleri kaydet
- ✅ **Responsive Design** - Tüm cihazlarda mükemmel görünüm
- ✅ **iOS Uyumlu** - iPhone ve iPad'de native uygulama gibi çalışır
- ✅ **Installable** - Ana ekrana hızlı erişim için kurunabilir
- ✅ **Basit & Kullanıcı Dostu** - Minimum tasarım, maksimum kullanışlılık

## 📅 Bildirim Saati

Günlük **8 bildirim** aldığınız saatler:

| Saat | Zaman |
|------|-------|
| 1️⃣ | 08:00 ☀️ |
| 2️⃣ | 10:00 |
| 3️⃣ | 12:00 🌤️ |
| 4️⃣ | 14:00 |
| 5️⃣ | 16:00 |
| 6️⃣ | 18:00 🌅 |
| 7️⃣ | 20:00 |
| 8️⃣ | 22:00 🌙 |

## 🚀 Kullanım

### Web Üzerinden
1. [Su Hatırlatıcı](https://fatihpatir.github.io/su/) adresini ziyaret et
2. Bildirim izni ver (tarayıcı soracaktır)
3. Su içtikçe "Su İçtim" butonuna bas
4. İstatistiklerini takip et

### Uygulamaya Yükle (Tüm Cihazlar)

**Android/Chrome:**
1. Siteyi ziyaret et
2. Tarayıcı menüsünden "Uygulamayı yükle" seçeneğini tap
3. Onayla

**iPhone/Safari:**
1. Siteyi ziyaret et
2. Paylaş ikonuna tap
3. "Ana Ekrana Ekle" seçeneğini seç
4. Uygulama ana ekranına eklenir

## 📱 Platform Desteği

| Platform | Destek | Notlar |
|----------|--------|--------|
| Chrome/Chromium | ✅ Full | En iyi deneyim |
| Firefox | ✅ Full | Tam desteklenmiş |
| Safari | ✅ Kısmi | iOS 13+ 'de çalışır |
| Edge | ✅ Full | Chromium tabanlı |

## 🔔 Bildirim Ayarları

Bildirimler varsayılan olarak **açık**tır. Kapatmak için:
1. Uygulamayı aç
2. "Bildirimler" toggle'ını kapat
3. Ayar kaydedilir

### iOS Bildirim Durumu
iOS'ta web push tam olarak desteklenmemesi nedeniyle:
- ✅ Uygulama açıkken anlık uyarı gösterir
- ⚠️ Arka planda sınırlı destek (cihazın ayarlarına bağlı)
- 💡 Kesinlik için **Ana Ekrana Ekle** yöntemi önerilir

## 💾 Veri Gizliliği

- Tüm veriler **yerel olarak depolanır** (LocalStorage)
- Sunucuya **hiç veri gönderilmez**
- Her gün saat 00:00'da veriler otomatik olarak sıfırlanır
- İstatistikler sadece tarayıcında saklanır

## 🛠️ Teknoloji Stack

- **Frontend:** Vanilla HTML5, CSS3, JavaScript
- **PWA:** Service Worker, Web App Manifest
- **Notifications:** Web Notifications API
- **Storage:** LocalStorage API
- **Offline:** Cache First Strategy

## 📊 İstatistikler

Uygulama şunları otomatik olarak takip eder:
- Bugün kaç bardak su içildi
- Kaç saat aktif kalındığı (su içilen saatler)

## 🔧 Kurulum

Repo'yu clone et ve dosyaları bir web sunucusunda deploy et:

```bash
git clone https://github.com/fatihpatir/su.git
cd su
# İçeriği bir web sunucusunda serve et
```

## 🌐 GitHub Pages Deploy Edilmiş

Uygulama şu adres üzerinden canlı:
```
https://fatihpatir.github.io/su/
```

## 💪 Sağlık Rehberi

Uzmanlar günde şu kadar su içmeyi önerir:
- **8 Bardak (2 Litre)** - Standart tavsiye
- **Daha Fazla** - Sıcak havalarda, spordan sonra
- **Kişiye Göre Değişir** - Yaş, aktivite, iklim etkilidir

Bu uygulama 2 saatlik hatırlatmalar ile günlük hedefine ulaşmanı sağlar! 🎯

## 🐛 Sorun Bildir

Herhangi bir hata veya öneriniz varsa [Issues](https://github.com/fatihpatir/su/issues) sayfasından bildirebilirsiniz.

## 📄 Lisans

MIT License - Açık kaynaklı ve özgürce kullanılabilir

---

**Sağlıklı yaşam için su içmeyi unutma! 💧**

Made with ❤️ by [Fatih Patır](https://github.com/fatihpatir)
````
