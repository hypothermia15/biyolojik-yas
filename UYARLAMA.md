# Türkçe uyarlama notları

Bu dal (`yayin`), The Longevity Initiative'in [Biological age calculators](https://github.com/ajsteele/bioage) deposundaki PhenoAge hesaplayıcısının Türkçe uyarlamasıdır. Özgün çalışma CC0 1.0 ile kamu malına adanmıştır. Uyarlayan: Doç. Dr. Miraç Barış Usta (Aralık 2026). Özgün yazarlar bu uyarlamayı incelemiş ya da onaylamış değildir.

Uyarlamanın dayandığı özgün sürüm: `2c2bffb` (22 Temmuz 2026). `main` dalı özgün depoyla aynı tutulur; yayına giden sürüm bu daldadır ve miracbarisusta.com/biyolojik-yas/ adresinde yayımlanır.

## Değiştirilmeyenler

- Model katsayıları, sabitler (`config/models/phenoage.json`), varsayılan değerler, belirsizlik ve akla yatkınlık sınırları (`config/*.csv`) ile hesaplama kodu özgün çalışmadaki gibidir. Aynı değerler girildiğinde uyarlama özgün hesaplayıcıyla birebir aynı sonucu verir (test: 46,6 yaşında örnek bir kişi için iki sürümde de 40,9).

## Yapılan değişiklikler

- **Türkçe metinler** (`strings/tr.json`) ve Türkçe test adları (`config/tests.csv`). İngilizce metin dosyası (`strings/en.json`) depoda duruyor.
- **Türkiye'deki laboratuvar birimleri varsayılan:** birim listelerinde ilk seçenek albümin g/dL, kreatinin ve glukoz mg/dL, CRP mg/L, lökosit 10³/µL olacak biçimde sıralandı (`config/conversions.csv`). Dönüşüm katsayıları değişmedi. Hücre sayımı birimlerinin adı "10⁹ cells/L" ve "1000 cells/µL" yerine "10⁹/L" ve "10³/µL" yazıldı.
- **Türkçe sayı yazımı:** sonuçlarda ondalık ayırıcı virgül, yüzde işareti başta (%0,13). Girişte virgül de nokta da kabul edilir. CSV dışa aktarımında ondalıklar sütunları bozmasın diye noktaya çevrilir.
- **"Eksik değerleri ortalamayla doldur"** düğmesi, yüzde dönüşümü olmayan testlerde ortalamayı kullanıcının seçili birimine çevirerek yazar (özgün sürümde birim kanonik birime, ör. g/L'ye, geçiyordu). Lenfositte özgün davranış korundu.
- **Yaş sınırları:** PhenoAge 20 yaş ve üzerindeki NHANES III yetişkinlerinden türetildiği ve 20–84 yaşta doğrulandığı için (Liu ve ark., 2018) 20 yaşından küçüklerde sonuç verilmez; 85 yaş ve üzerinde sonucun daha belirsiz olduğuna dair bir uyarı gösterilir. Özgün sürüm 0–150 yaş arasında sonuç veriyordu.
- **Bağımsız sayfa:** özgün sayfa bir iframe içine gömülmek üzere tasarlanmıştı. Dosyalar tek klasöre taşındı, iframe yükseklik bildirimi ve tema parametreleri kaldırıldı, sayfaya site gezinmesi, "Değerleri nereden bulurum?" kutusu, uyarlayanın notları, kaynaklar ve künye eklendi (`index.html`, `uyarlama.css`).
- **İçerik güvenlik politikası (CSP):** sitenin CSP'si satır içi olay işleyicilerine izin vermediği için `oninput`/`onclick` öznitelikleri `addEventListener` ve `data-action` ile değiştirildi.
- **Paylaşım kartı:** The Longevity Initiative logosu karttan kaldırıldı (uyarlama onlarca onaylanmış değildir); kartın altındaki adres miracbarisusta.com/biyolojik-yas oldu. Kart ve indirilen dosya adları Türkçe; büyük harfler Türkçe kurallarla (İ/I) yazılır.
- Türkçede "ve"den önce virgül konmadığı için liste birleştirme buna göre değiştirildi.
- Köpek yaşı ve jet lag hesaplayıcıları ile geliştirme araçları (`analysis/`, `build.mjs`) bu dala alınmadı; `main` dalında duruyorlar.

## Kaynaklar

1. Levine ME, Lu AT, Quach A, ve ark. An epigenetic biomarker of aging for lifespan and healthspan. *Aging (Albany NY)*. 2018;10(4):573-591. doi:10.18632/aging.101414
2. Liu Z, Kuo PL, Horvath S, Crimmins E, Ferrucci L, Levine M. A new aging measure captures morbidity and mortality risk across diverse subpopulations from NHANES IV: A cohort study. *PLoS Med*. 2018;15(12):e1002718. doi:10.1371/journal.pmed.1002718

Künyeler PubMed kayıtlarından doğrulanmıştır.

## 7 Aralık 2026 Güncellemesi

- **Veri kaydetmeme:** Kişisel kan tahlili değerlerinin ve doğum tarihinin `localStorage` (`phenoage_last_entry`) üzerinde kalıcı saklanması kaldırıldı; yalnızca bağlantı kopyalama ve CSV indirme korundu.
- **Çevrimdışı PWA & Erişilebilirlik:** `sw.js` (`v4`) içine `config/` ve `strings/` dosyaları eklendi; `<main>` erişilebilirlik bölgesi, `CITATION.cff`, 2 ek doğrulanmış biyolojik yaşlanma kaynağı (`10.1073/pnas.1506264112`, `10.1111/acel.13080`) ve ilk ekran *"Bu ne · Kimin için · Nasıl kullanılır ve sınırlar"* pusulası eklendi.

### 11 Aralık 2026 — Ruhsal Gelişim Atlası Bilimsel Eki ve GitHub Pro Yönetişimi
- Özgün etkileşimli deneyime dokunmadan izole `atlas-bilim.css`, `atlas-veri.js` ve `atlas-bilim.js` modülü eklendi.
- Açık / Sepya / Koyu okuma temaları, `A− / Aa / A+` yazı ölçeği, `/` ve `Ctrl+K` anlık arama, 4 gelişimsel/nörobiyolojik derinlik kartı, 3 kurgusal ÇRS eğitim vakası ve **17 PubMed/Crossref doğrulamalı DOI** kütüphanesi bütünleştirildi.
- `.github/CODEOWNERS`, `.github/copilot-instructions.md` ve otomatik bütünlük doğrulama CI akışı (`.github/workflows/dogrulama.yml`) eklendi.
