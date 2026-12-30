# luckibunnii · Češnjica 🍒

Mobilni jedilnik z recepti, nakupovalnim seznamom in tedensko vadbo. Aplikacija uporablja navadni HTML, CSS in JavaScript. Deluje na GitHub Pages brez postopka gradnje.

## Odpri aplikacijo

[Odpri Češnjico](https://paxerinoz.github.io/luckibunnii/). Če stran še ni objavljena, v [nastavitvah Pages](https://github.com/paxerinoz/luckibunnii/settings/pages) nastavi **Deploy from a branch**, izberi vejo **main** in mapo **/(root)** ter klikni **Save**. Objava lahko traja nekaj minut.

- **iPhone** · V Safariju odpri stran, v meniju Deli izberi Dodaj na začetni zaslon in po potrebi vklopi odpiranje kot spletno aplikacijo.
- **Android** · V Chromu odpri meni ⋮, izberi Dodaj na začetni zaslon ali Namesti aplikacijo in potrdi.

Prvič jo zaženi s povezavo v internet. Slike vaj se shranjujejo ob ogledu. Dokler uporabljaš lokalno shranjevanje, vnašaj podatke neposredno v nameščeni aplikaciji. Pri brisanju podatkov brskalnika lahko izgubiš lokalne vnose.

## Kako jo uporabljaš

- Dotakni se kartice za recept ali krožne ikone za menjavo. Ob novi izbiri se preračunajo jedilnik, energijska vrednost, makrohranila in nakupi. Menjava velja samo za tisti datum.
- V zbirki poišči jed po imenu ali sestavini. Iz recepta lahko izbereš poljuben datum in obrok. Število porcij v receptu pomaga pri kuhanju za več ljudi ali dni. Na jedilnik se vedno vpiše ena porcija.
- Nakupi obsegajo teden izbranega datuma ali tisti in naslednji teden. Kljukice so ločene po tednih. Dodatke shraniš v prvi prikazani teden.
- V profilu nastavi ime in izberi, kateri od dveh jedilnikov naj se uporabi ta teden. Prvi cikel se začne v ponedeljek, 28. decembra 2026. Aplikacija upošteva lokalni datum telefona.
- Pri vadbi odpri vajo za prikaz izvedbe, beleženje serij in počitka. Sreda in nedelja sta rezervirani za trening. Sobota je privzeto prosta.
- Količine in hranilne vrednosti so okvirne ocene na porcijo. Slike jedi so ustvarjene za ponazoritev. Pripravo in tehtanje prilagodi receptu ter navodilom na ovojnini.

## Vadba

- [Ponedeljek · noge A](https://paxerinoz.github.io/luckibunnii/#noge) vključuje 10 minut kardia, dvige bokov 8–8–8, bolgarski počep in počep na Smithu, iztege trupa ter odmik kolkov. Pri dvigu bokov se po osmih polnih dvigih in osmih pulzih zadrži položaj še osem sekund.
- [Torek · trebuh](https://paxerinoz.github.io/luckibunnii/#trebuh) izmenjuje A in B po tednih. Izbira velja samo za tisti datum. Pri A izberi dve ali tri serije. Pri B tapni **Časovnik** in nato **Začni**. Devet intervalov traja 5 minut in 30 sekund. Zvok ob menjavi lahko vključiš v časovniku. Kljukice se dodajo po koncu intervala. Po preskoku lahko manjkajočega opraviš pozneje. Izhod prekine merjenje, ob ponovnem odprtju se ponudi prvi nedokončani interval.
- [Četrtek · noge B](https://paxerinoz.github.io/luckibunnii/#nogeB) poudari zadnji del stegen. Pri [petkovi vadbi za roke](https://paxerinoz.github.io/luckibunnii/#roke) v vsaki vaji nastavi tri ali štiri serije. Kljukice ostanejo vezane na izbrani dan in vajo.
- Povezave odprejo trenutni teden. Fotografije so iz Free Exercise DB. Nekatere vaje so prikazane z lokalnimi shemami začetnega in končnega položaja.

## Prijava in prenos vnosov

V profilu izberi **Nov račun** in vpiši e-naslov ter svoje geslo za Češnjico (najmanj 8 znakov). Po registraciji znova odpri profil na napravi, kjer si beležila vnose. Ko piše **Sinhronizirano**, izberi **Prenesi lokalne vnose v račun**. Gumb je na voljo, če imaš lokalne podatke. Dodajo se samo manjkajoči vnosi. Gostujoča kopija ostane na napravi. V drugih brskalnikih in na telefonu uporabi **Prijava** z istim računom.

Češnjica lahko deluje tudi brez računa. V tem primeru ostanejo vnosi v istem brskalniku. Za prijavo in sinhronizacijo potrebuješ internet. Če spremembe še čakajo, pred odjavo najprej preveri stanje v profilu.

## Firebase za skrbnika

V tej namestitvi sta povezana Firebase Authentication z e-naslovom in geslom ter Cloud Firestore v Frankfurtu, v regiji `europe-west3`. Vsak račun ima svoj dokument. Skrbniški dostop do projekta je ločen od uporabniške prijave v Češnjico.

### Postopek za novo namestitev

1. V [konzoli Firebase](https://console.firebase.google.com/) ustvari namenski projekt ali odpri obstoječega. Na začetni strani izberi spletno aplikacijo **`</>`** in jo registriraj. Gostovanje ostane na GitHub Pages.
2. V razdelku **Authentication → Sign-in method** omogoči **Email/Password**. Pod **Authentication → Settings → Authorized domains** dodaj `paxerinoz.github.io`.
3. Pod **Firestore Database** ustvari privzeto podatkovno zbirko **(default)** v načinu **Production**. Izberi ustrezno regijo. V zavihku **Rules** objavi vsebino [firestore.rules](./firestore.rules) za namensko zbirko. Če projekt že vsebuje druge aplikacije, ohrani njihova pravila in preveri prekrivanja.
4. Iz **Project settings → General → Your apps → SDK setup and configuration → Config** prekopiraj samo javno spletno konfiguracijo v [firebase-config.js](./firebase-config.js). Obstoj pravila v GitHubu še ne pomeni, da je objavljeno tudi v Firestore.
5. Posodobi številko predpomnilnika v [sw.js](./sw.js) in po objavi odpri aplikacijo s spletno povezavo. V profilu izberi **Nov račun**. Lokalni vnosi so ločeni od računa in jih po prijavi lahko preneseš. Na drugi napravi se prijavi z istim e-naslovom.

```js
window.CESNJICA_FIREBASE = {
  apiKey: "JAVNI_KLJUC_SPLETNE_APLIKACIJE",
  authDomain: "ID-PROJEKTA.firebaseapp.com",
  projectId: "ID-PROJEKTA",
  appId: "ID-SPLETNE-APLIKACIJE"
};
```

V repozitorij ne dodajaj gesel, zasebnih ključev, žetonov ali datotek za skrbniški dostop. Podatke varujejo pravila, ki omejijo branje in zapis na dokument `planners/{uid}` prijavljenega uporabnika. Pred uporabo preizkusi dva ločena računa in preveri, da neprijavljen obiskovalec ter drugi račun ne moreta prebrati prvega dokumenta. Uporabnikova dejanja se združujejo po posameznih poljih. Pri hkratni spremembi istega polja velja zadnji zapis. Odjava lahko pusti nesinhronizirane spremembe v brskalniku do naslednje prijave.

## Razvoj in viri

Za lokalni preizkus iz korenske mape zaženi `python -m http.server 8080` in odpri `http://localhost:8080/`. Ob spremembi datotek v predpomnilniku zvišaj različico v `sw.js`. Ob objavi preveri namestitev in osveževanje v načinu brez povezave.

- [Firebase za splet](https://firebase.google.com/docs/web/setup) · [Prijava](https://firebase.google.com/docs/auth/web/password-auth) · [Varnostna pravila](https://firebase.google.com/docs/firestore/security/rules-conditions)
- [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [iPhone](https://support.apple.com/guide/iphone/iphea86e5236/ios) · [Android](https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid&hl=sl)
- [ACSM](https://pubmed.ncbi.nlm.nih.gov/41843416/) · [Pregled raziskav o vadbi zadnjice](https://pubmed.ncbi.nlm.nih.gov/40276368/) · [CDC](https://www.cdc.gov/physical-activity-basics/measuring/index.html)
- Fotografije gibov se naložijo iz [Free Exercise DB](https://github.com/yuhonas/free-exercise-db) prek GitHuba ali jsDelivr. Pri prvi zahtevi za sliko se ponudniku posreduje naslov IP. Slike ohranjajo pravice svojih avtorjev.
- Pisavi DM Sans in Fraunces vključujeta licenci v mapi [assets/fonts](./assets/fonts).

