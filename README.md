# Kaktüs Takvimi

[Cem Arda Doğanay · Canlı uygulama](https://cemardadoganay.github.io/kaktus-takvim/)

## Fikir
Günlük bir hedef seçen öğrenciler, tamamladıkları günleri işaretleyerek bir kaktüs büyütür. Bir gün kaçırmak daha önce kazanılan aşamayı silmez. Bitki en uzun kesintisiz seriyi gösterir. Fikir, MISY2213 dersindeki alışkanlık takibi örneğinden ve kişisel sayfamdaki takvimden gelişti.

## İmza etkileşimi
0, 1, 7, 15, 30, 45, 60 ve 90 günlük seriler sırasıyla tohum, filiz, genç kaktüs, olgun kaktüs, ilk çiçekler, üçlü çiçek, bahar ve taç aşamalarını açar. 90 günlük demo sürgüsüyle sekiz aşamayı deneyebilirsin. Bir günün işaretini kaldırmak seriyi bölebilir. Demodan çıkınca kendi kayıtların geri gelir.

## Görsel dil
Teknik çizim tarzı, bitkinin gelişimini adım adım incelemeyi kolaylaştırıyor. Lacivert zemin (#001838), mavi paneller (#00204A), beyaz çizgiler (#FFFFFF) ve turuncu vurgu (#FF771B) kullandım. Yazılar cihazın sistem fontuyla gösterilir (macOS’ta sistem fontu, Windows’ta Segoe UI).

Beş çizim ChatGPT ile yürütülen görsel çalışmasından geliyor. stages klasöründeki PNG dosyalarını kullandım. Örnek üretim istemi (yeniden yazım) — “Aynı saksıyı ve kare kadrajı koru. Lacivert zemine ince beyaz teknik çizgilerle iki kollu bir kaktüs çiz. Tepesinde tek turuncu çiçek olsun. Yazı ekleme.”

## Kişiselleştirme
garden.js kaktüsün adını, saksı şeklini, rengini ve gökyüzü seçimini tarayıcıda saklar. Otomatik mod yerel saatle 06.00’da gündüze, 17.00’de gün batımına ve 20.00’de geceye geçer. CSS geçişleri ve yıldızlar hareket azaltma tercihine uyar.

## Teknoloji
HTML sayfanın yapısını, CSS Grid takvimin yedi sütununu ve mobil düzeni oluşturur. [GSAP 3.13.0](https://gsap.com/standard-license/) giriş, sulama, büyüme ve çiçek kutlamasını zamanlar. Hareket azaltma tercihi açıksa efektler atlanır. İlham kaynağı [dersin GSAP demosu](https://web.meozkan.com/en/hafta/12/eglence#deneme). JavaScript Set her tarihi bir kez tutar. habit.js içinde calculateMaxConsecutiveStreak tarihleri UTC gün numaralarına çevirir, sıralar ve en uzun ardışık diziyi bulur. renderPlant uygun çizimi seçer. localStorage başlığı ve tarihleri aynı tarayıcıda saklar. Hesap veya cihazlar arası eşitleme yoktur.

## Yapay zekâ ile çalışma
Codex ile mevcut takvim kodunu ayırdım ve tarayıcı testleri yaptım. 11 Aralık tarihli ChatGPT konuşmasından iki görsel istemi ve bu sürümün geliştirme isteğinden bir alıntı —

- Match the exact visual style of the reference cactus blueprint illustration: flat solid deep navy blue background (#001838), crisp clean white minimalist technical blueprint line art, subtle white architectural dimension arrows framing the subject, no text or numbers. Show Stage 1 of a growing cactus: a simple clean minimalist flowerpot drawn in white outlines, with a small cute glowing bright orange seed (#ff771b) resting gently in the soil mound, waiting to sprout. Centered composition, square 1:1, clean vector aesthetic.
- Match the exact visual style of the reference cactus blueprint illustration: flat solid deep navy blue background (#001838), crisp clean white minimalist technical blueprint line art, dashed vertical rib line, subtle white architectural dimension arrows framing the subject, no text or numbers. Show Stage 2 of the growing cactus in the same white-outlined flowerpot: a tiny cute baby cactus sprout with rounded top, tiny spines, and a small smiling kawaii face (two white dot eyes and tiny smile). Keep a subtle bright orange seed shell or tiny orange highlight (#ff771b) at the base. Centered composition, square 1:1.
- “mevcut kodu koruyarak eksikleri tamamla, test et, yayınlama ve teslim için hazırla.”

İlk tasarımda kişisel tanıtım ve müzik klavyesi takvimle aynı sayfadaydı. Son sürümde doğrudan hedef ve takvimle başlanıyor. Eski demo kayıtların üzerine yazıyordu. Yeni sürümde örnek günler ayrı bir Set içinde kalıyor.

## Zorluk ve öğrenim
Toplam gün ile ardışık gün farklı ölçülerdir. Örneğin ayın 1, 2 ve 4’ü seçilirse toplam 3, en uzun seri 2 olur. Takvimde görünen ay değişse bile hesaplamanın bütün kayıtlarla yapılması gerekir.

## Kaynaklar ve lisanslar
- [MISY2213, 12. hafta](https://web.meozkan.com/en/hafta/12) — fikir örneği ve proje yönergesi.
- İlk beş çizim PNG, son üç çizim ve saksılar bu proje için Codex ile hazırlanan özgün SVG çizimleridir. Stok görsel, harici ikon, ses, 3B model veya indirilen font yoktur. Sistem fontları dağıtılmaz.

## Bahçe, hava ve odak

- **Bahçem** bölümünde her hedefin kendi takvimi, adı ve saksısı var. İlk kaktüs önceki sürümdeki kayıtları kullanır. Başka bir kaktüse geçince açık demo kapanır.
- Kaktüs bugün işaretliyse mutlu, yalnızca dün işaretliyse heyecanlı, daha eski kayıtlarda özlemli görünür. Boş takvimde ilk günü bekler.
- [Open-Meteo](https://open-meteo.com/) hava ve şehir araması verilerini sağlar ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). Başlangıç şehri İstanbul. Aramada ilk eşleşme kullanılır. Şehir sorgusu ve şehir koordinatları hizmete gönderilir. Cihaz konumu okunmaz. Hava 15 dakikada bir yenilenir.
- Pomodoro tüm bahçe için ortak çalışır. 25 dakika odaklan, sonra 5 dakikalık molayı başlat. Bitiş zamanı kaydedildiği için sayfayı yenileyebilirsin. Seans bitince gün otomatik işaretlenmez.

## Günlük ödül ve seri koruma

Yerel takvim gününde bir kez **Ödülü al** düğmesiyle ortak bahçe bakiyesine bir koruyucu eklenir. Kullanılmayanlar birikir. Her koruyucu seçilen kaktüste işaretli veya korunan bir günün hemen ardından gelen geçmiş bir tarihi kapatır. Örneğin 1 ve 3 işaretliyken 2 korunursa seri 3, tamamlanan gün sayısı 2 olur. Turkuaz kesikli güne dokunmak koruyucuyu iade eder. Ödül ve kullanımlar aynı tarayıcıda tutulur. Demo bakiyeyi değiştirmez.

## Defter düzeni

Kaktüs soldaki lacivert noktalı çizim sayfasında, günler sağdaki krem (#FFF9E9) takvimde. Başlıkta Georgia, küçük notlarda cihazda bulunan Chalkboard SE veya Comic Sans MS kullanılır. Spiral, kâğıt bant ve gün halkası CSS ile, başlıktaki kaktüs ve tohumun yanındaki ok SVG ile çizildi. Telefonda sayfalar alt alta gelir.
