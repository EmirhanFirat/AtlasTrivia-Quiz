# AtlasTrivia-Quiz 🌍

Coğrafya sorularıyla bilgini sınayan bir mobil quiz uygulaması. Sorular [Open Trivia Database](https://opentdb.com/) API'sinden canlı olarak çekilir. Uygulama **React Native** ve **Expo** ile yazılmıştır.

> **Durum:** Proje geliştirme aşamasındadır. Bazı ekranlar ve gezinme yapısı henüz tamamlanmamıştır (bkz. [Yol Haritası](#yol-haritası)).

## Özellikler

- **Soru listesi:** Open Trivia DB'den Coğrafya kategorisinde (`category=22`) 10 adet çoktan seçmeli soru çekilir ve kartlar halinde listelenir. Her kartta sorunun zorluk seviyesi gösterilir.
- **Yükleme ve hata durumları:** Veri gelirken yükleme göstergesi, bağlantı hatasında bilgilendirme mesajı ve **"Tekrar dene"** düğmesi bulunur.
- **HTML karakter çözümleme:** API'den HTML kodlu gelen metinleri (`&quot;`, `&#039;`, `&amp;` vb.) gerçek karakterlere çeviren `decodeHtml` yardımcı fonksiyonu.
- **Sekmeli gezinme:** Alt sekme çubuğu ile "Sorular" ve "Kaydedilenler" ekranları arasında geçiş.
- **Kaydedilenler:** Tekrar edilmek istenen soruların listeleneceği ekran (şu an geçici içerik gösterir).

## Kullanılan Teknolojiler

| Teknoloji | Sürüm |
| --- | --- |
| Expo | ~58.1.1 |
| React | 19.3.0 |
| React Native | 0.88.1 |
| React Navigation (native, native-stack, bottom-tabs) | 7.x |
| react-native-screens / react-native-safe-area-context | 4.30 / 5.11 |

## Proje Yapısı

```
AtlasTrivia-Quiz/
├── App.js                  # Kök bileşen: navigasyon (Stack + Tab) yapısı
├── index.js                # Expo giriş noktası (registerRootComponent)
├── app.json                # Expo yapılandırması (ad, ikonlar, platform ayarları)
├── package.json
├── assets/                 # Uygulama ikonları, splash ve favicon görselleri
└── src/
    ├── screens/
    │   ├── ListScreen.js   # API'den soruları çeken ve listeleyen ekran
    │   ├── DetailScreen.js # Seçilen sorunun detay ekranı (yapım aşamasında)
    │   └── SavedScreen.js  # Kaydedilen sorular ekranı (geçici)
    └── utils/
        └── decodeHtml.js   # HTML karakter kodlarını çözen yardımcı fonksiyon
```

## Kurulum ve Çalıştırma

### Gereksinimler

- [Node.js](https://nodejs.org/) (LTS sürümü önerilir) ve npm
- Telefonda test için [Expo Go](https://expo.dev/go) uygulaması **veya** Android Emülatörü / iOS Simülatörü

### Adımlar

```bash
# Depoyu klonlayın
git clone <depo-adresi>
cd AtlasTrivia-Quiz

# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm start
```

Sunucu açıldıktan sonra terminalde çıkan QR kodu Expo Go ile okutarak uygulamayı telefonunuzda açabilirsiniz.

### Kullanılabilir Komutlar

| Komut | Açıklama |
| --- | --- |
| `npm start` | Expo geliştirme sunucusunu başlatır |
| `npm run android` | Uygulamayı Android cihaz/emülatörde açar |
| `npm run ios` | Uygulamayı iOS simülatöründe açar |
| `npm run web` | Uygulamayı tarayıcıda açar |

## API

Sorular aşağıdaki uç noktadan alınır:

```
https://opentdb.com/api.php?amount=10&type=multiple&category=22
```

| Parametre | Değer | Anlamı |
| --- | --- | --- |
| `amount` | `10` | Soru sayısı |
| `type` | `multiple` | Çoktan seçmeli |
| `category` | `22` | Coğrafya |

Yanıttaki sorular `results` dizisinde gelir. Metinler HTML kodlu olduğundan ekranda gösterilmeden önce `decodeHtml` ile çözülmelidir.

## Yol Haritası

- [x] Expo projesinin oluşturulması ve ana ekran tasarımı
- [x] Open Trivia DB API bağlantısı ile soruların çekilmesi
- [x] Yükleme ve hata durumlarının yönetimi
- [x] Kaydedilenler ekranının iskeleti
- [ ] `decodeHtml` fonksiyonunda isimli kodların (`&quot;` vb.) tamamlanması ve listede kullanılması
- [ ] "Kaydedilenler" sekmesinin alt sekme çubuğuna eklenmesi
- [ ] Stack Navigator ile Sekmeler → Detay geçişinin kurulması
- [ ] Soru detay ekranı: şıkların gösterilmesi ve cevap kontrolü
- [ ] Soruların kaydedilmesi ve Kaydedilenler ekranında listelenmesi

## Lisans

Bu proje eğitim amaçlı geliştirilmiştir.
