> [!TIP]
> **Sitede:** [miracbarisusta.com/biyolojik-yas](https://miracbarisusta.com/biyolojik-yas/) · **GitHub Pages (en güncel sürüm):** [**Rehberi Doğrudan Aç →**](https://hypothermia15.github.io/biyolojik-yas/) · **Tüm 27 Rehber:** [GitHub Ana Sayfa](https://github.com/hypothermia15#rehberler)

# Biyolojik Yaş Hesaplayıcı (PhenoAge)

[![Biyolojik Yaş Hesaplayıcı Önizleme](og-image.png)](https://miracbarisusta.com/biyolojik-yas/)

Rutin kan tahlilindeki **9 biyobelirteçten** (albümin, kreatinin, glukoz, CRP, lenfosit yüzdesi, MCV, RDW-CV, alkalen fosfataz, lökosit) ve takvim yaşından **PhenoAge** biyolojik yaş tahminini hesaplayan istemci taraflı Türkçe bilgilendirme aracı.

- **Canlı sayfa:** https://miracbarisusta.com/biyolojik-yas/ (GitHub Pages'te en güncel sürüm: https://hypothermia15.github.io/biyolojik-yas/)
- **Özgün çalışma:** [The Longevity Initiative](https://thelongevityinitiative.org) — [ajsteele/bioage](https://github.com/ajsteele/bioage) (CC0 1.0 kamu malı)
- **Türkçe uyarlama:** Doç. Dr. Miraç Barış Usta · Değişiklik kaydı: [UYARLAMA.md](UYARLAMA.md) · Atıf: [CITATION.cff](CITATION.cff)

## Özellikler ve Klinik Sınırlar

- **Veri kaydetmeme:** Girilen kan tahlili değerleri ve doğum tarihi hiçbir sunucuya gönderilmez ve `localStorage` üzerinde kalıcı saklanmaz; sayfa kapatıldığında tüm alanlar sıfırlanır.
- **Türkiye laboratuvar birimleri & görselleştirme:** Türkiye'de yaygın kullanılan birimler varsayılan seçilidir; çift yaylı SVG biyolojik kronometre, 9 biyobelirteç katkı çubuğu, 3 okuma teması ve çevrimdışı PWA (`sw.js`) desteği içerir.
- **Tanısal sınır (yalnızca ≥ 20 yaş yetişkinler):** PhenoAge modeli NHANES III/IV erişkin kohortlarında (20–84 yaş) türetilmiş istatistiksel bir mortalite riski kestirimidir; **çocuk ve ergenlerde kullanılamaz**, tıbbi tanı koymaz ve akut enfeksiyon/inflamasyon durumlarında (geçici CRP/lökosit artışı) yapay olarak yüksek çıkar.

## Doğrulanmış Bilimsel Kaynaklar (DOI)

1. Levine ME, Lu AT, Quach A, ve ark. An epigenetic biomarker of aging for lifespan and healthspan. *Aging (Albany NY)*. 2018;10(4):573-591. [doi:10.18632/aging.101414](https://doi.org/10.18632/aging.101414)
2. Liu Z, Kuo PL, Horvath S, Crimmins E, Ferrucci L, Levine M. A new aging measure captures morbidity and mortality risk across diverse subpopulations from NHANES IV: A cohort study. *PLoS Med*. 2018;15(12):e1002718. [doi:10.1371/journal.pmed.1002718](https://doi.org/10.1371/journal.pmed.1002718)
3. Belsky DW, Caspi A, Houts R, ve ark. Quantification of biological aging in young adults. *Proc Natl Acad Sci U S A*. 2015;112(30):E4104-E4110. [doi:10.1073/pnas.1506264112](https://doi.org/10.1073/pnas.1506264112)
4. Ferrucci L, Gonzalez-Freire M, Fabbri E, ve ark. Measuring biological aging in humans: A quest. *Aging Cell*. 2020;19(2):e13080. [doi:10.1111/acel.13080](https://doi.org/10.1111/acel.13080)

## Lisans

Üst lisans (özgün kod ve model, CC0 1.0 kamu malı): [LICENSE](LICENSE); Türkçe çeviri ve uyarlama telifi: [NOTICE.md](NOTICE.md); uyarlama notları: [UYARLAMA.md](UYARLAMA.md).
