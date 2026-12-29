# Bela Blok

Mobilna web aplikacija za vođenje rezultata u beli. Radi i na računalu.

Igra sadrži više partija, a svaka partija više rundi. Bodovi u velikom prikazu zbrajaju runde trenutne partije. Mali brojevi iznad njih prikazuju osvojene partije.

## Pokretanje

Otvori `index.html` u pregledniku. Datoteke `style.css`, `rules.js`, `avatars.js` i `app.js` trebaju ostati u istoj mapi. Nema instalacije ni vanjskih ovisnosti.

Za korištenje na telefonu mapu možeš objaviti na statičnom web hostingu. Neki mobilni preglednici ne pokreću JavaScript iz aplikacije Datoteke.

## Korištenje

1. Odaberi broj igrača i cilj. Početni cilj je 1001. Vlastiti cilj možeš upisati izravno u posljednje polje. Zatim pritisni „Započni igru”.
2. Za svakog igrača odaberi spremljeni profil ili pritisni „Stvori igrača”. U igri u četvero prva dva igrača čine prvu ekipu, a druga dva drugu. Zatim otvori blok.
3. Pritisni „Unos nove runde”. Odaberi tko je zvao, dodirni polje igrača i upiši karte tipkovnicom. Zvanja su u istom prozoru. Odaberi polje igrača ili ekipe pa pritisni željeno zvanje.
4. Pregledaj obračun i potvrdi rundu. Dodirni raniju rundu za izmjenu. Zadnju rundu možeš ukloniti.
5. Kad se partija osvoji, odaberi „Nova partija” za novi zbroj od nule uz sačuvane pobjede ili „Izlaz” za povratak na početni ekran. Završene partije spremaju se u Povijest.
6. Tvoj profil stvara se automatski, a ime mijenjaš u Postavkama. Na stranici Igrači stvaraj ostale profile, dodirni ime za detalje ili pritisni kantu za brisanje. Brisanje profila čuva stare rezultate u povijesti. Povijest i statistiku možeš otvoriti iz detalja igrača. Gumb Filtri otvara odabir igrača, datuma i cilja.
7. Povijest je grupirana po datumima. Filtriraj po igraču, ekipi, datumu ili cilju i dodirni zapis za pregled partija i rundi. Starije igre u četvero sadrže samo imena ekipa pa ih nije moguće automatski povezati s pojedincima.

## Obračun

Za sve formate pozivatelj prolazi kada ima barem jedan bod više od svih ostalih zajedno. Uspoređuju se karte i zvanja. Izjednačenje znači pad. Pojedinačni unos karata ograničen je na 162 boda, a zvanja se dodaju zasebno.

- Za dva igrača pozivatelj na padu dobiva 0, a protivnik dobiva sve bodove runde: karte i zvanja. Ukupan zbroj računa se iz unosa, pa nije fiksno zaokružen na 162.
- Za tri igrača redoslijed zvanja ide od prvog do trećeg igrača. Unesi karte za bilo koja dva igrača. Bodovi preostalog igrača računaju se kao 162 umanjeno za njihova dva unosa. Na padu pozivatelj dobiva 0, a ostali zadržavaju svoje bodove.
- Za četiri igrača boduju se dvije ekipe. Unos karata jedne ekipe automatski izračunava drugu do 162. Dodirom druge ekipe možeš promijeniti stranu unosa. Na padu svi bodovi runde, uključujući zvanja, pripadaju drugoj ekipi.

Zvanja 20, 50, 100, 150, 200, Štiglja i Belot dostupna su u svim formatima. Štiglja dodaje 90 bodova. Nakon odabira Belota pritisni „Upiši” i potvrdi. Pobjednik dobiva ciljni broj bodova, a protivnicima ostaje dotadašnji zbroj. Ako su unesene karte, prikazuje se i prolazi li zvanje.

Partija završava kada jedan igrač ili ekipa dosegne cilj i ima više bodova od ostalih. Kod izjednačenja partija se nastavlja. Izlaskom se sprema igra sa svim osvojenim partijama. Ako izađeš usred partije, njezini se bodovi odbacuju nakon potvrde. Povijest i Statistika prikazuju spremljene igre.

Izgled i rezultati spremaju se lokalno u pregledniku. Podaci se ne sinkroniziraju između uređaja. Brisanje podataka preglednika može ukloniti spremljene igre. Ako preglednik zabrani lokalno spremanje za datoteke, posluži mapu preko lokalnog ili statičnog web poslužitelja.

Jezik sučelja možeš promijeniti u Postavkama. Dostupni su hrvatski i engleski. Odabir se sprema u pregledniku.

## Slike igrača

Pri stvaranju ili uređivanju igrača odaberi jednu od tri karikature, fotografiju ili kameru. Fotografije se spremaju lokalno u pregledniku. Kamera traži dopuštenje preglednika i obično zahtijeva HTTPS ili localhost. Ako nije dostupna, ponudi se odabir fotografije ili kamera uređaja.
