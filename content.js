/* =====================================================================
   BANDĖ — SVETAINĖS TEKSTAS
   ---------------------------------------------------------------------
   Čia surašytas VISAS svetainės tekstas. Norėdami ką nors pakeisti:
     1. Raskite eilutę pagal komentarą (tekstas po //).
     2. Pakeiskite žodžius TARP kabučių "…".
     3. Išsaugokite failą ir atnaujinkite naršyklę (F5).

   Taisyklės:
     • Keiskite tik tekstą tarp kabučių, kabučių netrinkite.
     • Kiekvienos eilutės gale palikite kablelį ( , ).
     • Naujai eilutei viduje teksto naudokite \n  (pvz. "Pirma\nAntra").
     • Jei tekste reikia kabučių, rašykite tokias: „ … “
   ===================================================================== */

// (Apsauga: jei failas netyčia paleidžiamas du kartus spustelėjus, klaidos nebus.)
if (typeof window === "undefined") { var window = {}; }

window.SITE_TEXT = {

  /* ---------- NAVIGACIJA (viršus ir apačia) ---------- */
  brandName:        "Kepyklėlė BANDĖ",                         // Pavadinimas
  navMeniu:         "Meniu",                          // Meniu nuoroda
  navApie:          "Apie",                           // Apie nuoroda
  navAtsiliepimai:  "Atsiliepimai",                   // Atsiliepimų nuoroda
  navRasti:         "Rasti mus",                      // Rasti nuoroda
  navCta:           "Atidaryti žemėlapyje",            // Mygtukas viršuje (atidaro žemėlapį)

  /* ---------- HEROJUS (pirmas ekranas) ---------- */
  heroEyebrow:      "Konditerijos kepyklėlė · Palanga", // Antraštėlė
  heroTitle:        "Kepame kas rytą,\nsu meile.",           // Didžioji antraštė
  heroLede:         "Jauki Palangos kepyklėlė, kurioje kiekvienas grybukas, plykytas žiedelis ir tortas gimsta rankomis - iš tikro sviesto, kantrybės ir geros nuotaikos.", // Įžanginis tekstas
  heroBtn1:         "Peržiūrėti meniu",               // Mygtukas 1
  heroBtn2:         "Kaip mus rasti",                 // Mygtukas 2
  heroRating:       "4,6",                            // Įvertinimas
  heroRatingCount:  "373 Google atsiliepimai",        // Atsiliepimų skaičius

  /* ---------- ĮŽANGA ---------- */
  introEyebrow:     "Nuo 08:00 iki 20:00",            // Antraštėlė
  introTitle:       "Kvapas, dėl kurio\nverta pabusti anksčiau.", // Antraštė
  introBody:        "Kepyklėlė BANDĖ — tai vieta, kur kepiniai kvepia dar prieš atidarant duris. Dirbame su sezoniniais produktais, kepame mažomis partijomis ir niekur neskubame — todėl tešla būna tokia, kokia ir turi būti.", // Tekstas
  introPoint1a:     "Kepama vietoje",                 // Punktas 1 (paryškintas)
  introPoint1b:     "kiekvieną rytą",                 // Punktas 1 (tekstas)
  introPoint2a:     "Tikras sviestas",               // Punktas 2 (paryškintas)
  introPoint2b:     "be skubos ir tešlos paruoštukų",        // Punktas 2 (tekstas)
  introPoint3a:     "Draugiška gyvūnams",            // Punktas 3 (paryškintas)
  introPoint3b:     "— prie durų pasitiks dubenėlis vandens",  // Punktas 3 (tekstas)

  /* ---------- MENIU (antraštė) ---------- */
  menuEyebrow:      "Meniu",                          // Antraštėlė
  menuTitle:        "Populiariausi kepiniai",         // Antraštė
  menuSub:          "Kepiniai keičiasi kasdien. Bet kai kurių svečiai grįžta paragauti vėl ir vėl.", // Paantraštė

  /* ---------- MENIU · Kortelė 1 (Kruasanai) ---------- */
  m1tag:            "Populiaru",                      // Žymė
  m1title:          "Kruasanai",                      // Pavadinimas
  m1desc:           "Tobulas traškesys, tirpstantys sviestiniai sluoksniai ir lengvumas, kuris tiesiog užburia", // Aprašymas
  m1price:          "",                 // Kaina

  /* ---------- MENIU · Kortelė 2 ---------- */
  m2tag:            "Populiaru",                      // Žymė
  m2title:          "Plikyti žiedeliai",              // Pavadinimas
  m2desc:           "Lengvutė plikyta tešla su cukraus pudros dulksna — tiesiog tirpsta burnoje.", // Aprašymas
  m2price:          "",                         // Kaina

  /* ---------- MENIU · Kortelė 3 ---------- */
  m3tag:            "Svečių favoritas",               // Žymė
  m3title:          "Matcha",                         // Pavadinimas
  m3desc:           "Puikaus skonio matcha, kurią pamilsta net skeptikai.", // Aprašymas
  m3price:          "",                         // Kaina

  /* ---------- MENIU · Kortelė 4 ---------- */
  m4tag:            "Kava",                           // Žymė
  m4title:          "Juoda kava",                     // Pavadinimas
  m4desc:           "„Puiki juoda kava!“ — kaip sako mūsų svečiai. Tinka prie visų kepinių.", // Aprašymas
  m4price:          "",                         // Kaina

  /* ---------- MENIU · Kortelė 5 ---------- */
  m5tag:            "Užsakoma",                       // Žymė
  m5title:          "Tortai",                         // Pavadinimas
  m5desc:           "Gimtadieniui ar tiesiog dienai pagražinti — pagaminame pagal jūsų poreikius.", // Aprašymas
  m5price:          "",                       // Kaina

  /* ---------- MENIU · Kortelė 6 ---------- */
  m6tag:            "Kasdien",                        // Žymė
  m6title:          "Šviežios bandelės",              // Pavadinimas
  m6desc:           "Minkštos, ką tik iš krosnies. Geriausios su rytine kava.", // Aprašymas
  m6price:          "",                     // Kaina

  menuNote:         "Meniu keičiasi pagal sezoną ir dienos įkvėpimą. Užsukite — visada rasite ką nors naujo.", // Pastaba po meniu

  /* ---------- ISTORIJA / APIE ---------- */
  storyEyebrow:     "Apie mus",                       // Antraštėlė
  storyTitle:       "Jauki kepyklėlė\nsu dideliu skoniu", // Antraštė
  storyPara1:       "Kepyklėlė BANDĖ prasidėjo nuo paprasto noro — kepti taip, kaip kepdavo namuose. Be skubos, be dirbtinių priedų, tik iš gerų produktų ir su nuoširdžiu aptarnavimu.", // Pastraipa 1
  storyPara2:       "Užsukite pusryčių, kavos pertraukėlei ar išsineškite dėžutę gėrybių pajūrio pasivaikščiojimui. Mūsų durys atviros ir jums, ir jūsų keturkojams draugams — prie įėjimo visada laukia dubenėlis vandens.", // Pastraipa 2
  stat1n:           "4,6",                            // Skaičius 1
  stat1l:           "vidutinis įvertinimas",          // Etiketė 1
  stat2n:           "373",                            // Skaičius 2
  stat2l:           "Google atsiliepimai",            // Etiketė 2
  stat3n:           "8 ryte",                          // Skaičius 3
  stat3l:           "pirmi gardūs kepiniai",                 // Etiketė 3

  /* ========== ATSILIEPIMAI (atnaujinami ranka) ==========
     Kaip atnaujinti: iš „Google" nukopijuokite geriausią atsiliepimą,
     įrašykite jo tekstą (rXtext) ir vardą (rXname). Rodomi 3 atsiliepimai;
     visi rodomi su 5 žvaigždutėmis, tad dėkite tik pačius geriausius.       */
  reviewsEyebrow:   "Ką sako svečiai",                // Antraštėlė
  reviewsTitle:     "Iš Google atsiliepimų",          // Antraštė

  // 1-as atsiliepimas
  r1text:           "Puiki juoda kava! Puiki! Ir bandelės, ir visi kepiniai — fantastiški, ir man kaip smaguriautojai :)", // Citata
  r1name:           "Gud On",                         // Vardas

  // 2-as atsiliepimas
  r2text:           "Tikrai didelis pasirinkimas įvairiausių desertų. Čia daroma puikaus skonio matcha — po šitos ji atsidurs tavo topuose.", // Citata
  r2name:           "Kęstutis Semaška",               // Vardas

  // 3-as atsiliepimas
  r3text:           "Draugiška gyvūnams vieta — prie įėjimo bliūdeliai su vandeniu. Viskas šioje vietoje tobula: malonios pardavėjos, greitas aptarnavimas.", // Citata
  r3name:           "Aurelija T",                     // Vardas


  /* ---------- KONTAKTAI / RASTI MUS ---------- */
  findEyebrow:      "Užsukite",                       // Antraštėlė
  findTitle:        "Rasite mus čia",                 // Antraštė
  findAddrTitle:    "Adresas",                        // Adreso antraštė
  findAddress:      "Jūratės g. 42A\nPalanga, 00132",  // Adresas (\n = nauja eilutė; keičia ir žemėlapį)
  findHoursTitle:   "Darbo laikas",                   // Laiko antraštė
  findHours:        "Kasdien · 08:00 – 20:00",        // Darbo laikas
  findContactTitle: "Kontaktai",                      // Kontaktų antraštė
  findPhone:        "+370 618 81715",                 // Telefonas (keičia ir „skambinti“ nuorodas)
  findFacebook:     "Facebook",                       // Facebook tekstas
  findBtn1:         "Atidaryti žemėlapyje",           // Mygtukas 1
  findBtn2:         "Skambinti",                      // Mygtukas 2

  /* ---------- PORAŠTĖ ---------- */
  footerTag:        "Konditerijos kepyklėlė · Palanga", // Paantraštė
  footerCopy:       "Kepyklėlė BANDĖ. Visos teisės saugomos." // Autorystės tekstas

};
