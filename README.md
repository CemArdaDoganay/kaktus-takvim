# Kaktüs Takvimi

[Cem Arda Doğanay · Canlı uygulama](https://cemardadoganay.github.io/kaktus-takvim/)

## Fikir
Günlük bir hedef seçen öğrenciler, tamamladıkları günleri işaretleyerek bir kaktüs büyütür. Bir gün kaçırmak daha önce kazanılan aşamayı silmez. Bitki en uzun kesintisiz seriyi gösterir. Fikir, MISY2213 dersindeki alışkanlık takibi örneğinden ve kişisel sayfamdaki takvimden gelişti.

## İmza etkileşimi
0, 1, 3, 5 ve 7 günlük seriler sırasıyla tohum, filiz, genç kaktüs, olgun kaktüs ve çiçekli kaktüs görsellerini açar. Demo sürgüsünü hareket ettirerek aynı takvimde beş aşamayı deneyebilirsin. Bir günün işaretini kaldırmak seriyi bölebilir. Demodan çıkınca kendi kayıtların geri gelir.

## Görsel dil
Teknik çizim tarzı, bitkinin gelişimini adım adım incelemeyi kolaylaştırıyor. Lacivert zemin (#001838), mavi paneller (#00204A), beyaz çizgiler (#FFFFFF) ve turuncu vurgu (#FF771B) kullandım. Yazılar cihazın sistem fontuyla gösterilir (macOS’ta sistem fontu, Windows’ta Segoe UI).

Beş yapay zekâ çizimi projenin stages klasöründen geliyor. Örnek üretim istemi (yeniden yazım) — “Aynı saksıyı ve kare kadrajı koru. Lacivert zemine ince beyaz teknik çizgilerle iki kollu bir kaktüs çiz. Tepesinde tek turuncu çiçek olsun. Yazı ekleme.”

## Teknoloji
HTML sayfanın yapısını, CSS Grid takvimin yedi sütununu ve mobil düzeni oluşturur. Harici kütüphane yok. JavaScript Set her tarihi bir kez tutar. habit.js içinde calculateMaxConsecutiveStreak tarihleri UTC gün numaralarına çevirir, sıralar ve en uzun ardışık diziyi bulur. renderPlant uygun çizimi seçer. localStorage başlığı ve tarihleri aynı tarayıcıda saklar. Hesap veya cihazlar arası eşitleme yoktur.

## Yapay zekâ ile çalışma
Codex ile mevcut takvim kodunu ayırdım ve tarayıcı testleri yaptım. Çalışmayı özetleyen üç istem (birebir alıntı değildir) —

- Mevcut takvim mantığını ve beş çizimi koruyarak bağımsız bir uygulama hazırla.
- Örnek seriyi gerçek kayıtları değiştirmeden göster.
- Mobil taşmayı, seri eşiklerini ve yenileme sonrası kayıtları test et.

İlk tasarımda kişisel tanıtım ve müzik klavyesi takvimle aynı sayfadaydı. Son sürümde doğrudan hedef ve takvimle başlanıyor. Eski demo kayıtların üzerine yazıyordu. Yeni sürümde örnek günler ayrı bir Set içinde kalıyor.

## Zorluk ve öğrenim
Toplam gün ile ardışık gün farklı ölçülerdir. Örneğin ayın 1, 2 ve 4’ü seçilirse toplam 3, en uzun seri 2 olur. Takvimde görünen ay değişse bile hesaplamanın bütün kayıtlarla yapılması gerekir.

## Kaynaklar ve lisanslar
- [MISY2213, 12. hafta](https://web.meozkan.com/en/hafta/12) — fikir örneği ve proje yönergesi.
- Görseller mevcut projenin beş yapay zekâ çizimidir. Stok görsel, harici ikon, ses, 3B model veya indirilen font yoktur. Sistem fontları dağıtılmaz.
