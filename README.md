# Spaanse Woordentrainer A1 — versie 6.0 (Firebase Spark)

Gemaakt door **Frank van der Zandt**  
Datum: **11 december 2026**  
Contact: **frank.van.der.zandt@gmail.com**

*¡Mucho éxito aprendiendo español!*

## Wat is inbegrepen?

- Google-login met Firebase Authentication.
- Vijf oefencategorieën: Woorden, Werkwoorden, Onregelmatige werkwoorden, Vervoegingen regelmatig en Vervoegingen onregelmatig.
- Willekeurige vierkeuzevragen, Spaanse uitspraak, slimme herhaling, leerniveaus, 5/10/20/30/50/100/onbeperkt en automatisch doorgaan.
- Één gedeelde woordenlijst in **Cloud Firestore**; persoonlijke scores in een afgeschermde subcollectie per gebruiker.
- Admin-dashboard voor het vaste Google-account `frank.van.der.zandt@gmail.com` met uitnodigingen, blokkeren, deblokkeren en **toegang verwijderen**.
- Kopieerbare uitnodigingstekst met app-link en instructies.
- Admin-import van de vijf tabbladen uit de bestaande Google Sheet. Alleen de eigenaar heeft daarvoor toegang nodig tot de oude Sheet.
- Realtime bijwerken van de Firestore-woordenlijst bij andere ingelogde gebruikers.
- Automatische opslag van antwoorden in Firestore, met lokale cache waar ondersteund.

## ZEER BELANGRIJK vóór publicatie

**Dit pakket is nog niet live getest met jouw Firebase-project.** Vervang de bestaande app niet voordat de onderstaande regels zijn gepubliceerd en de login/import zijn gecontroleerd. Maak een back-up van de oude Google Sheet en bestaande statistieken.

### 1. Publiceer de NIEUWE beveiligingsregels

Open Firebase Console → **Firestore Database → Rules**. Vervang de eerder gepubliceerde regels door de inhoud van **`firestore.rules`** uit dit pakket. Klik op **Publish**. De oude regels van de eerdere versie 6 starter zijn niet geschikt voor deze gratis Spark-variant, omdat zij schrijven naar `users` blokkeren. Zonder deze stap kan niemand een profiel aanmaken.

De regels controleren **op de server** of het Google-account van de eigenaar is geverifieerd, of gebruikers zijn uitgenodigd en actief zijn, en of een score bij de ingelogde gebruiker hoort. Admin-only toegang wordt dus niet alleen via een verborgen knop geregeld.

### 2. Controleer Firebase Authentication

- Firebase Console → **Authentication → Sign-in method → Google**: Enabled.
- Firebase Console → **Authentication → Settings → Authorized domains**: `fvdzandt.github.io` staat in de lijst.
- Project ID: `spanish-vocabulary-trainer`.

### 3. Publiceer de app op GitHub Pages

Upload de **acht** bestanden uit dit pakket naar de hoofdmap van je bestaande GitHub-repository:

- `index.html`
- `app.js`
- `firebase-config.js`
- `sw.js`
- `manifest.webmanifest`
- `icon-192.png`
- `icon-512.png`
- `README.md`

**`firestore.rules` is géén websitebestand**. Dat hoort alleen in Firebase Console → Firestore → Rules. Je mag het in je repository bewaren als documentatie, maar uploaden activeert de regels niet.

Na publicatie open je de bestaande website, vernieuw je de pagina en controleer je dat **versie 6.0** zichtbaar is.

### 4. Registreer het eerste Admin-account

Klik **Inloggen met Google** en gebruik `frank.van.der.zandt@gmail.com`. De app maakt bij de eerste login het persoonlijke Admin-profiel in Firestore aan. Er zijn geen Cloud Functions of Blaze-abonnement nodig.

### 5. Importeer de vijf categorieën

Klik **Importeer woorden uit Google Sheets**. Autoriseer je bestaande Google Sheets-koppeling. De app leest alleen kolommen A:B uit de vijf tabbladen en kopieert de woorden naar Firestore. Het bestaande Google Sheet-bestand wordt **niet gewijzigd**.

**Let op:** De woorden worden niet langer rechtstreeks vanuit Google Sheets gelezen. Als je later iets in Google Sheets wijzigt, moet je als Admin opnieuw importeren. Andere gebruikers zien de geïmporteerde wijzigingen daarna automatisch via Firestore.

### 6. Nodig een tweede gebruiker uit

Klik **Admin → Uitnodigen**. Vul het Google-e-mailadres in. Klik **Kopieer uitnodiging** en verstuur de tekst zelf. De deelnemer logt met hetzelfde Google-account in en krijgt een eigen profiel en statistieken.

### 7. Test blokkeren en verwijderen

- **Ban**: zet `status=banned`. Firestore Security Rules blokkeren toegang tot woorden en scores; statistieken blijven behouden.
- **Deblokkeer**: zet `status=active`. Toegang kan worden hersteld.
- **Verwijder toegang**: zet `status=removed` en markeert de uitnodiging als verwijderd. De gebruiker verliest toegang tot Firestore-gegevens, maar het Firebase Authentication-account en bestaande statistieken worden **niet automatisch fysiek gewist**. Voor volledige verwijdering van persoonsgegevens is een afzonderlijke administratieve procedure nodig.

**Deze app kan op het gratis Spark-plan geen Firebase Authentication-accounts van anderen server-side verwijderen.** Beloof daarom geen volledige accountverwijdering met de knop.

## Migratie en privacy

- Bestaande scores uit de oude Google Sheet worden **niet automatisch geïmporteerd**. De nieuwe Firestore-statistieken beginnen op nul. Bewaar de oude scores als back-up.
- De oude Google Sheet kan door eerdere deelnemers nog worden geopend zolang zij daar rechten op hebben. Trek hun oude **Editor**-rechten in via Google Drive zodra je de nieuwe app hebt getest.
- De oude versie 5.8 blijft toegankelijk voor gebruikers die het adres of oude browsercache kennen. Firebase kan toegang tot de oude Google Sheets-app niet blokkeren. Trek daarom oude Google Sheets-machtigingen in.
- De GitHub Pages-website zelf is openbaar, maar de nieuwe Firestore-gegevens worden met beveiligingsregels afgeschermd.
- Bij offline gebruik kunnen gegevens lokaal in de browsercache blijven staan. Geblokkeerde gebruikers kunnen mogelijk reeds gecachete inhoud zien, maar geen nieuwe servergegevens ophalen.
- De status **recent actief** is gebaseerd op het laatste tijdstip dat de app het gebruikersprofiel bijwerkte. Dit is geen nauwkeurige live-activiteitsmonitor.
- De gebruikerslijst toont geregistreerde Firebase-profielen, niet alle mogelijke Google-accounts die de openbare website ooit bezochten.
- Firestore Spark heeft gebruikslimieten. Bij veel gebruikers kan een betaalplan nodig worden; deze app maakt geen Cloud Functions aan.

## Testchecklist

- [ ] De nieuwe Firestore-regels zijn gepubliceerd.
- [ ] Inloggen met Frank werkt en Admin is zichtbaar.
- [ ] De vijf categorieën worden geïmporteerd.
- [ ] Een oefensessie werkt en eigen scores worden opgeslagen.
- [ ] Een tweede uitgenodigd Google-account kan inloggen.
- [ ] Een niet-uitgenodigd account wordt geweigerd.
- [ ] Ban blokkeert Firestore-toegang voor de deelnemer.
- [ ] Deblokkeer herstelt de toegang.
- [ ] Verwijder toegang blokkeert opnieuw.
- [ ] Deelnemers kunnen niet bij elkaars scores.
- [ ] Oude Google Sheets-rechten zijn ingetrokken.

**¡Hasta pronto!**
