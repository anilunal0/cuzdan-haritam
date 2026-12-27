// İşyeri adından kategori tahmini. Sırasıyla: bilinen marka, anahtar sözcük, kullanıcının önceki seçimlerine benzerlik.
(function (kok) {
  // Türkçe harf ve noktalama farklarını ortadan kaldırır: "ŞARKÜTERİ" ile "SARKUTERI" aynı olur.
  const duz = (s) => s.toLocaleUpperCase('tr-TR').normalize('NFC').replace(/[İIıÎ]/g, 'I').replace(/Ş/g, 'S').replace(/Ç/g, 'C').replace(/Ğ/g, 'G')
    .replace(/[ÜÛ]/g, 'U').replace(/Ö/g, 'O').replace(/Â/g, 'A').replace(/[^A-Z0-9&]+/g, ' ').trim();

  // Bilinen markalar: "desen|desen = Görünen ad". Desen sözcük başında aranır; sondaki $ tam sözcük, baştaki ^ satır başı demektir.
  const MARKA = {
    fatura: 'KREDI KARTI YILLIK UCRET = Kart yıllık ücreti; APPLE COM|ITUNES = Apple; GOOGLE = Google; NETFLIX = Netflix; YOUTUBE = YouTube; SPOTIFY = Spotify; DISNEY = Disney+; EXXEN = Exxen; BLUTV|HBO MAX = HBO Max; GAIN$ = Gain; MICROSOFT = Microsoft; OPENAI|CHATGPT = OpenAI; ANTHROPIC|CLAUDE AI = Anthropic; ADOBE = Adobe; TT MOBIL = Türk Telekom Mobil; TURK TELEKOM|TTNET = Türk Telekom; TURKCELL|TRKCLL = Turkcell; VODAFONE = Vodafone; TURKNET = TurkNet; SUPERONLINE = Superonline; DIGITURK = Digiturk; TIVIBU = Tivibu; ENERJISA = Enerjisa; IGDAS = İGDAŞ; BASKENTGAZ|BASKENT DOGALGAZ = Başkentgaz',
    yeme: 'DOMINOS = Domino\u0027s; BURGER KING = Burger King; MCDONALD = McDonald\u0027s; KFC$ = KFC; POPEYES = Popeyes; STARBUCKS = Starbucks; KAHVE DUNYASI = Kahve Dünyası; ESPRESSOLAB|ESPRESSO LAB = Espressolab; SIMIT SARAYI = Simit Sarayı; SIMITCI DUNYASI = Simitçi Dünyası; KOFTECI YUSUF = Köfteci Yusuf; BAYDONER = Baydöner; HD ISKENDER = HD İskender; SBARRO = Sbarro; LITTLE CAESARS = Little Caesars; PIZZA HUT = Pizza Hut; TAVUK DUNYASI = Tavuk Dünyası; USTA DONERCI = Usta Dönerci; KOMAGENE = Komagene; MADO$ = Mado; ARBYS = Arby\u0027s; COFFY = Coffy; MIKEL COFFEE = Mikel Coffee; GLORIA JEANS = Gloria Jean\u0027s; YEMEKSEPETI|YEMEK SEPETI = Yemeksepeti; TIKLAGELSIN|TIKLA GELSIN = Tıkla Gelsin; IKEA.* RESTORAN = IKEA Restoran',
    market: 'BIM$ = BİM; A101 = A101; ^SOK$|SOK MARKET = ŞOK; MIGROS = Migros; MACROCENTER = Macrocenter; CARREFOUR = CarrefourSA; HAKMAR = Hakmar; FILE MARKET = File Market; METRO GROS = Metro Market; GETIR$ = Getir; TARIM KREDI = Tarım Kredi Market; HAPPY CENTER = Happy Center',
    alisveris: 'TRENDYOL = Trendyol; HEPSIBU = Hepsiburada; AMAZON = Amazon; N11$ = n11; PTTAVM = PttAVM; TEMU$ = Temu; ALIEXPRESS = AliExpress; SHEIN = Shein; LCWAIKIKI|LC WAIKIKI|LCW$ = LC Waikiki; KOTON = Koton; DEFACTO = DeFacto; ZARA$ = Zara; H&M|H & M = H&M; MAVI JEANS|MAVI GIYIM = Mavi Jeans; FLO$ = FLO; DEICHMANN = Deichmann; BOYNER = Boyner; PENTI = Penti; COLINS = Colin\u0027s; BERSHKA = Bershka; STRADIVARIUS = Stradivarius; PULL ?&? ?BEAR = Pull&Bear; DECATHLON = Decathlon; ADIDAS = Adidas; NIKE$ = Nike; PUMA$ = Puma; SKECHERS = Skechers; TEKNOSA = Teknosa; MEDIA ?MARKT = MediaMarkt; VATAN BILGISAYAR = Vatan Bilgisayar; ITOPYA = İtopya; MINISO = Miniso',
    ev: 'IKEA = IKEA; KOCTAS = Koçtaş; BAUHAUS = Bauhaus; TEKZEN = Tekzen; ENGLISH HOME = English Home; MADAME COCO = Madame Coco; KARACA$ = Karaca; PASABAHCE = Paşabahçe; VIVENSE = Vivense; ISTIKBAL = İstikbal; BELLONA = Bellona; CICEKSEPETI|CICEK SEPETI = Çiçeksepeti',
    bakim: 'GRATIS$ = Gratis; WATSONS = Watsons; ROSSMANN = Rossmann; ^EVE$ = Eve; SEPHORA = Sephora; FLORMAR = Flormar; MACFIT|MAC FIT = MACFit',
    yakit: 'PETROL OFISI = Petrol Ofisi; OPET$ = Opet; SHELL = Shell; BP$ = BP; AYTEMIZ = Aytemiz; LUKOIL = Lukoil; ALPET = Alpet; TURKIYE PETROLLERI = Türkiye Petrolleri; TOTAL ?ENERGIES|TOTAL OIL|TOTAL ISTASYON = TotalEnergies; TRUGO = Trugo; ZES$ = ZES; TUVTURK = TÜVTÜRK',
    ulasim: 'UBER = Uber; BITAKSI = BiTaksi; MARTI$ = Martı; ISTANBULKART|BELBIM = İstanbulkart; ANKARAKART = Ankarakart; TCDD = TCDD; ^EGO$ = EGO',
    seyahat: 'TURK HAVA YOLLARI|TURKISH AIR|THY$ = Türk Hava Yolları; PEGASUS = Pegasus; AJET|ANADOLUJET = AJet; OBILET = obilet; BOOKING COM = Booking.com; AIRBNB = Airbnb; ETSTUR|ETS TUR = ETS Tur; JOLLY = Jolly; TATILSEPETI = Tatilsepeti; ENUYGUN = Enuygun',
    eglence: 'BUBILET = Bubilet; BILETIX = Biletix; PASSO$ = Passo; BILETINIAL = Biletinial; STEAM = Steam; PLAYSTATION = PlayStation; XBOX = Xbox; EPIC GAMES = Epic Games; CINEMAXIMUM|CINEVERSE = Paribu Cineverse',
    egitim: 'UDEMY = Udemy; D&R|D & R = D&R; KITAPYURDU = Kitapyurdu; IDEFIX = idefix; DUOLINGO = Duolingo',
    evcil: 'PETLEBI = Petlebi; PETZZSHOP = Petzz Shop',
  };
  // Anahtar sözcükler: metinde geçen en uzun ifade kategoriyi belirler. Alt çizgi boşluk, sondaki $ tam sözcük demektir.
  const SOZLUK = {
    yeme: 'CAFE KAFE COFFE KAHVE KAHVALTI DONER DURUM KEBAP KEBAB PIZZA PIDE LAHMACUN BURGER RESTORAN RESTAURANT RESTO LOKANTA PASTANE PASTAHANE PATISSERIE TATLI BAKLAVA KUNEFE WAFFLE DONDURMA SIMIT BOREK POGACA GOZLEME CORBA KOFTE CIGKOFTE CIG_KOFTE KOKOREC TANTUNI CIGER BALIK_EVI BALIKCI IZGARA MANGAL OCAKBASI ISKENDER ASPAVA KANTIN GAZINO BUFE TOST TAVUK CHICKEN PILAV MANTI ETLIEKMEK SERBET SUTLU SUTIS MUHALLEBI UNLU_MAMUL BAKERY EKMEK FIRIN BISTRO GRILL STEAK SUSHI NARGILE CAY$ CAYEVI CAY_EVI CAY_BAHCE ESPRESSO ROASTER USTA$ USTANIN SOFRA LEZZET YEMEK CATERING FOOD MEYHANE PUB$ SOSYAL_TESIS DINLENME_TESIS',
    market: 'MARKET SUPERMARKET HIPERMARKET GROSS GIDA MANAV KASAP ET$ ET_URUN SARKUTERI BAKKAL KURUYEMIS KURU_YEMIS CITLEK CEREZ AKTAR$ BAHARAT TEKEL$ SUT_URUN SEBZE MEYVE TOPTAN BAKLIYAT ORGANIK DELIKATES PAZAR$ PAZARI$ SU_BAYI ICECEK',
    yakit: 'PETROL PETR$ AKARYAKIT AKARY BENZIN LPG OTOGAZ OTOPARK OTO_PARK PARKING OTO$ OTOMOTIV LASTIK YIKAMA EKSPERTIZ MUAYENE HGS OGS$ OTOYOL KOPRU_GECIS SARJ_ISTASYON YEDEK_PARCA ARAC_BAKIM',
    alisveris: 'GIYIM AYAKKABI KUNDURA TEKSTIL TRIKO BUTIK JEANS MODA$ AKSESUAR CANTA SAAT$ SAATCI BIJUTERI OUTLET AVM$ MAGAZA STORE ELEKTRONIK BILGISAYAR TELEFON GSM$ OYUNCAK FASHION SHOES OUTDOOR COM_TR$ ALISVERIS SPOR_GIYIM TERZI AV_MALZEME',
    ev: 'MOBILYA YAPI$ YAPI_MARKET YAPI_MALZEME NALBUR HIRDAVAT TESISAT BOYA$ CICEK PEYZAJ FIDAN ZUCCACIYE HALI$ HALICI PERDE YATAK BEYAZ_ESYA HEDIYE DEKORASYON EV_TEKSTIL KIRA$ KIRASI AIDAT SITE_YONETIM APARTMAN EMLAK TEMIZLIK KURU_TEMIZLEME CAMASIR YUN$ DUGME KUMAS TUHAFIYE IPLIK ORGU$ HOBI ELEKTRIK_MALZEME AVIZE ANAHTARCI',
    saglik: 'ECZANE ECZ$ ECZACI HASTANE TIP_MERKEZ KLINIK POLIKLINIK DIS_HEKIM DIS_KLINIK AGIZ_VE_DIS DENTAL OPTIK GOZLUK MEDIKAL MEDICAL SAGLIK LABORATUVAR DOKTOR DR$ FIZIK_TEDAVI PSIKOLO DIYETISYEN GORUNTULEME',
    bakim: 'KUAFOR BERBER ERKEK_KUAFOR HAIR GUZELLIK KOZMETIK PARFUM COSMETIC BEAUTY SPA$ MASAJ GYM$ FITNESS SPOR_SALON SPOR_MERKEZ PILATES YOGA EPILASYON HAMAM',
    egitim: 'OKUL KOLEJ UNIVERSITE KURS$ KURSU AKADEMI DERSHANE EGITIM KITAP KIRTASIYE YAYIN SURUCU_KURS KRES$ ANAOKUL OSYM MEB$',
    ulasim: 'BELEDIYE BUYUKSEHIR B_SEHIR TAKSI TAXI METRO$ ULASIM OTOBUS DOLMUS VAPUR FERIBOT DENIZ_OTOBUS SCOOTER',
    seyahat: 'OTEL HOTEL PANSIYON TURIZM HAVAYOL HAVALIMANI AIRLINES TATIL SEYAHAT TRAVEL RENT_A_CAR RENTACAR ARAC_KIRALAMA APART$ RESORT HOSTEL VIZE$ DUTY_FREE',
    eglence: 'SINEMA CINEMA TIYATRO BILET KONSER OYUN_SALON GAME GAMING LUNAPARK MUZE BOWLING BILARDO ETKINLIK HAYVANAT_BAHCE INTERNET_CAFE',
    fatura: 'FATURA FAT$ ELEKTRIK_DAGITIM ELEKTRIK_PERAKENDE ELEKTRIK_SATIS EDAS$ ENERJI DOGALGAZ GAZ_DAGITIM SU_IDARESI ASKI$ ISKI$ SIGORTA KASKO TELEKOM ILETISIM INTERNET VERGI HARC$ HARCI NOTER KOMISYON FAIZ KKDF BSMV YILLIK_UCRET UCRETI ABONE SUBSCRIPTION CLOUD EMEKLILIK MTV$ SGK$ TRAFIK_CEZA E_DEVLET PTT$ KARGO',
    kuyum: 'KUYUM SARRAF ALTIN$ GOLD$ MUCEVHER PIRLANTA GUMUSCU DOVIZ',
    evcil: 'PETSHOP PET_SHOP VETERINER KEDI KOPEK KUS_YEM YEM$ AKVARYUM',
    kredi: 'IHTIYAC_KREDI KONUT_KREDI TASIT_KREDI KREDI_TAKSIT KREDI_ODEME',
  };
  const kural = (d) => {
    const g = d.replace(/^\^|\$$/g, '').replace(/_/g, ' ');
    return new RegExp((d.startsWith('^') ? '^' : '(?:^| )') + g + (d.endsWith('$') ? '(?= |$)' : ''));
  };
  const MARKALAR = Object.entries(MARKA).flatMap(([k, m]) => m.split(';').map((x) => { const [d, ad] = x.split(' = '); return {k, ad: ad.trim(), r: d.trim().split('|').map(kural)}; }));
  const SOZCUK = Object.entries(SOZLUK).flatMap(([k, m]) => m.split(' ').map((d) => ({k, u: d.replace('$', '').length + (d.endsWith('$') ? 0.5 : 0), r: kural(d)}))).sort((a, b) => b.u - a.u);

  // Bankalar İ yerine I yazar: harf, yanındaki ünlüye göre seçilir (YENI: Yeni, YILMAZ: Yılmaz).
  const iSec = (s) => /İ/.test(s) ? s : s.replace(/\p{L}+/gu, (w) => /^(TICARET|LIMITED|SIRKETI|INSAAT|PREMIUM|STUDIO|MINI|VIP|MEDIA|TAKSI|CAMI|ALI|FATIH|SAFIR|HALIL|SALIH|KADIR|NADIR|TAHIR|YASIN|SAHIN)$/.test(w) ? w.replace(/I/g, 'İ') : w.split('').map((c, i, a) => {
    if (c !== 'I') return c;
    const once = a.slice(0, i).reverse().find((x) => /[AEOUÖÜ]/.test(x)), sonra = a.slice(i + 1).find((x) => /[AEOUÖÜ]/.test(x));
    return /[AOU]/.test(once || sonra || 'E') ? 'I' : 'İ';
  }).join(''));
  const baslik = (s) => s.toLocaleLowerCase('tr-TR').replace(/(^|[\s./&-])(\p{L})/gu, (_, a, b) => a + b.toLocaleUpperCase('tr-TR'));
  const ARACI = /^((İADE|IADE|S|IYZICO|İYZİCO|PAYTR|PAYCELL|PARAM|SIPAY|SİPAY|PAYU|CRAFTGATE|HEPSIPAY|PAPARA|MOKA|TAMI|TKPAY|QNBPAY|PAYNET|MONEYPAY|OZAN|HEPSİPAY(-HEP)?|HEPSIPAY-HEP)\s*[/*]\s*)+/i;
  const SEHIR = /\s*(ANKARA|ISTANBUL|İSTANBUL|IZMIR|İZMİR|BURSA|ANTALYA|KONYA|ADANA|ESKISEHIR|ESKİŞEHİR|KAYSERI|KAYSERİ|GAZIANTEP|GAZİANTEP|MERSIN|MERSİN)$/i;

  // Ham açıklamadan [işyeri adı, kategori, dayanak] üretir. dayanak: 'marka', 'sozcuk' ya da null
  function bul(aciklama) {
    if (/(^|\s)(fa[iıİI]z|kkdf|bsmv|vade fark|k[aâ]r pay|avans [uüÜ]cret)/i.test(aciklama)) return ['Banka faizi ve vergisi', 'diger', 'marka'];
    if (/^nak[iıİI]t avans/i.test(aciklama)) return ['Nakit avans', 'diger', 'marka'];
    const temiz = aciklama.replace(ARACI, ''), D = duz(temiz);
    const m = MARKALAR.find((x) => x.r.some((r) => r.test(D)));
    if (m) return [m.ad, m.k, 'marka'];
    const ad = temiz.replace(/\d{7,}/g, '').replace(/\s+(TR|TU|IE|GB|NL|US|DE)$/, '').replace(SEHIR, '').replace(/\s*\/+\s*$/, '').replace(/^WWW\./i, '')
      .replace(/\s+(LTD|ŞTİ|A\.Ş|A\.S|SAN\.? ?(VE )?T[Iİ]C)(\.|\s.*)?$/i, '').replace(/\s+/g, ' ').trim().replace(/\s+[A-ZÇĞİÖŞÜ]$/, '');
    const s = SOZCUK.find((x) => x.r.test(D));
    return [baslik(iSec(ad)) || 'Bilinmeyen İşyeri', s ? s.k : 'belirsiz', s ? 'sozcuk' : null];
  }
  // Kullanıcının daha önce kategori verdiği, adının ilk belirgin sözcüğü aynı olan işyerinden tahmin.
  function benzer(firma, kurallar) {
    const ilk = (x) => duz(x).split(' ').find((w) => w.length > 3), a = ilk(firma);
    const k = a && kurallar.find((x) => x.kat !== 'belirsiz' && ilk(x.firma) === a);
    return k ? k.kat : null;
  }
  // Yalın yazılmış marka adları: ekran görüntüsünde harfi yanlış okunan işyerini bulmak için
  const yalin = MARKALAR.flatMap((m) => m.r.map((r) => r.source.replace(/^\(\?:\^\| \)|^\^/, '').replace(/\(\?= \|\$\)$/, '')).filter((d) => /^[A-Z0-9 ]+$/.test(d)).map((d) => ({d, ad: m.ad, k: m.k})));
  const markalar = () => yalin, markaMi = (a) => bul(a)[2] === 'marka';
  const api = {bul, benzer, duz, markalar, markaMi, baslik: (s) => baslik(iSec(s))};
  if (typeof module === 'object' && module.exports) module.exports = api; else kok.Sinif = api;
})(this);
