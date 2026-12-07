> [!TIP]
> **Canlı Uygulama (GitHub Pages):** [**Rehberi Doğrudan Aç →**](https://hypothermia15.github.io/biyolojik-yas/) · **Tüm 27 Rehber:** [GitHub Ana Sayfa](https://github.com/hypothermia15#rehberler) *(12 Aralık 2026 itibarıyla [miracbarisusta.com](https://miracbarisusta.com/rehberler/)'da da yayında)*

# Biyolojik Yaş Hesaplayıcı (PhenoAge)

[![Biyolojik Yaş Hesaplayıcı Önizleme](og-image.png)](https://hypothermia15.github.io/biyolojik-yas/)

Rutin kan tahlilindeki **9 biyobelirteçten** (albümin, kreatinin, glukoz, CRP, lenfosit yüzdesi, MCV, RDW, alkalen fosfataz, lökosit) ve takvim yaşından Levine ve ark. (2018) **PhenoAge** yöntemiyle biyolojik yaşı hesaplayan, tamamen tarayıcıda çalışan etkileşimli çevrimdışı PWA uygulaması. The Longevity Initiative'in [Biological age calculators](https://github.com/ajsteele/bioage) çalışmasının (CC0 1.0) Türkçe uyarlamasıdır.

- **Canlı sayfa:** https://hypothermia15.github.io/biyolojik-yas/ *(12 Aralık 2026 itibarıyla https://miracbarisusta.com/biyolojik-yas/)*
- **Öne çıkan özellikler:** Türkiye laboratuvar birimlerine (mg/dL, g/dL, U/L, 10³/µL) otomatik dönüşüm, çift yaylı SVG biyolojik yaş göstergesi, biyobelirteç bazında yaşlandırıcı/gençleştirici katkı grafiği, `%100` istemci içi hesaplama (sunucuya veri gönderilmez) ve çevrimdışı PWA desteği.
- **Uyarlama kaydı:** Yapılan değişikliklerin tam dökümü için [UYARLAMA.md](UYARLAMA.md) dosyasına bakın.

## Yerelde çalıştırma

Sayfa ayar dosyalarını `fetch` ile yüklediği için bir HTTP sunucusu üzerinden açılmalıdır:

```sh
python3 -m http.server 8000
```

Eğitim ve bilgilendirme amaçlıdır; tıbbi tavsiye, tanı ya da tedavi yerine geçmez.
