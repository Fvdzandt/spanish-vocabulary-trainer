# 🇪🇸 Spaanse Woordentrainer A1 — versie 5.0

Een persoonlijk oefenprogramma voor **Spaans op A1-niveau**, gemaakt door **Frank van der Zandt**.

**Datum:** 11 december 2026  
**Voor vragen:** frank.van.der.zandt@gmail.com

## Wat is nieuw in versie 5.0?

- **Vijf categorieën**, elk met een eigen tabblad in Google Sheets:
  1. `Woorden`
  2. `Werkwoorden`
  3. `Onregelmatige werkwoorden`
  4. `Vervoegingen regelmatig`
  5. `Vervoegingen onregelmatig`
- Vink **één of meerdere categorieën** aan om ze apart of gecombineerd te oefenen.
- Kies een sessie van **5, 10, 20, 30, 50 of 100 vragen**, of **Onbeperkt**.
- Na ieder antwoord toont de app kort de juiste vertaling en gaat **automatisch na circa 1,5 seconde** verder.
- **Spaanse uitspraak** van het juiste antwoord via de spraakfunctie van de browser. Gebruik het vinkje om automatische uitspraak uit te schakelen; met 🔊 kun je een antwoord opnieuw laten uitspreken.
- De bestaande leerniveaus **Nieuw, Oefenen en Beheerst** en slimme herhaling blijven bestaan.
- Een sessie-eindscherm toont het aantal goede en foute antwoorden.

## Google Sheets

Gebruik dezelfde Google Sheet als voorheen. De app leest en schrijft per categorie naar het gelijknamige tabblad. Bij synchroniseren maakt de app ontbrekende tabbladen aan. De kolommen zijn:

| Kolom | Inhoud |
|---|---|
| A | Nederlands |
| B | Spaans |
| C | Goed |
| D | Fout |
| E | Reeks |
| F | Volgende herhaling |
| G | Niveau |

Vul in de twee vervoegingstabbladen de vervoegingen in die bij de A1-woordenlijst zijn geleverd. **Er worden geen woorden automatisch geïmporteerd:** de app maakt alleen ontbrekende tabbladen en kolomkoppen aan.

## Installatie op GitHub Pages

1. Maak eerst een **kopie van je Google Sheet** en synchroniseer alle nog openstaande antwoorden op computer en telefoon.
2. Download het ZIP-bestand van versie 5.0 en pak het uit.
3. Upload de vijf bestanden `index.html`, `app.js`, `sw.js`, `manifest.webmanifest` en `README.md` naar de **hoofdmap** van je bestaande GitHub-repository. Vervang de bestaande versies.
4. Klik op **Commit changes** en wacht totdat GitHub Pages de nieuwe versie heeft gepubliceerd.
5. Open de website opnieuw (ververs eventueel de pagina). Klik op **Verbinden met Google** en **Synchroniseren**.
6. Selecteer je categorieën, leerniveau en sessielengte. Klik op **Start oefensessie**.
7. Klik na afloop op **Synchroniseren** om je resultaten in Google Sheets op te slaan.

## Uitspraak en offline gebruik

De uitspraak gebruikt **Speech Synthesis** van je apparaat, bij voorkeur een stem met taalcode `es-ES`. Beschikbaarheid en kwaliteit hangen af van browser, apparaat en geïnstalleerde stemmen. Op sommige apparaten werkt uitspraak alleen met internet of nadat een Spaanse stem is gedownload. Als geen spraakfunctie beschikbaar is, blijven de vragen gewoon werken.

De app kan offline vragen oefenen met eerder geladen woorden. Google-login en synchronisatie vereisen internet.

## Belangrijke aandachtspunten

- Synchroniseer **vóór en na** het oefenen en gebruik niet twee apparaten tegelijk offline. De eenvoudige synchronisatie kan conflicten bij gelijktijdige bewerkingen niet veilig samenvoegen.
- De huidige Google OAuth-machtiging geeft toegang tot je spreadsheets. Gebruik deze persoonlijke app alleen met je eigen Google-account.
- Bij een sessie met een vaste lengte kunnen woorden terugkomen; slimme herhaling blijft actief.
- **Let op:** De app en Google-koppeling zijn nog niet live getest in jouw gepubliceerde omgeving. Controleer de vijf tabbladen en de scores na de eerste synchronisatie.

**¡Hola, amigo! ¡Mucho éxito aprendiendo español y que disfrutes practicando! 🇪🇸**

*¡Hasta pronto!*

## Versie 5.0: meerdere gebruikers met eigen resultaten

- Elke gebruiker logt in met een eigen Google-account en koppelt een **eigen Google Sheet** met dezelfde vijf tabbladen. De app bewaart de bijbehorende Sheet ID per gebruiker in de browser.
- De eigenaar kan in Google Cloud Console → **Google Auth Platform → Audience → Test users → Add users** Google-adressen toevoegen zolang de OAuth-app op **Testing** staat. Dit regelt alleen wie de Google-koppeling kan autoriseren, **niet** wie de openbare GitHub Pages-site kan bezoeken. Bij andere publicatiestatus gelden andere regels.
- De eigenaar maakt een kopie van de bestaande woordenlijst als sjabloon. **Zet vóór delen alle scores (kolommen C:G) in de kopie op nul**; de persoonlijke originele Sheet blijft ongewijzigd. Deel een leesbare sjabloonlink, waarna iedere deelnemer zelf **File → Make a copy** kiest. De deelnemer plakt de ID van de eigen kopie in de app en klikt **Persoonlijke Sheet koppelen**.
- Op een tweede apparaat logt dezelfde deelnemer in en plakt dezelfde eigen Sheet ID om de voortgang te synchroniseren.
- De knop **Mijn statistieken resetten** wist alleen de score- en herhalingskolommen **C:G** op de vijf tabbladen van de gekoppelde Sheet; kolommen **A:B** met de woorden blijven staan. Bevestiging is vereist. Reset pas na synchroniseren, omdat openstaande offline antwoorden anders verloren kunnen gaan.
- **Privacy:** Geef deelnemers geen bewerktoegang tot elkaars Sheets. Het beheer van toegangsrechten op Google Sheets gebeurt in Google Drive, niet in de openbare app. Een OAuth-testgebruikerslijst is geen volledige server-side toegangsbeveiliging voor de website.
- **Migratie:** synchroniseer versie 4.1 voordat je bijwerkt. In versie 5.0 koppel je je bestaande eigen Google Sheet opnieuw. Bestaande scores blijven in Google Sheets bewaard.
- **Beperking:** zonder centrale server is er geen veilige ingebouwde beheerpagina waarmee je accounts kunt aanmaken, intrekken of wachtwoorden beheren. Hiervoor is later een backend nodig. De Google OAuth-app in Testing heeft een beperkt aantal testgebruikers.

## Versie 5.1: één gedeelde woordenlijst, persoonlijke scores

- Alle deelnemers lezen dezelfde vijf tabbladen uit Franks bestaande Google Sheet. De app gebruikt de bestaande Spreadsheet ID.
- Elke gebruiker logt in met een eigen Google-account. De app maakt een eigen tabblad `Statistieken_<email>` in **dezelfde Sheet** en slaat daar de persoonlijke scores op.
- De knop **Mijn statistieken resetten** wist alleen kolommen D:G van het persoonlijke statistiekentabblad, niet de gedeelde woorden.
- De knop **Over deze app** gebruikt nu een afzonderlijke, eenvoudige knop-handler, onafhankelijk van de hoofdapp.
- **Instellen:** de eigenaar moet de Google Sheet via **Share** met **Editor**-rechten delen met iedere deelnemer. Anders kan de app geen persoonlijk tabblad maken of bijwerken.
- **Privacy en beveiliging:** alle deelnemers met Editor-rechten kunnen technisch ook de woorden en statistieken van andere deelnemers bekijken of wijzigen. Deze oplossing is daarom alleen geschikt voor een kleine, vertrouwde groep. Voor strikt afgeschermde persoonlijke scores en echt gebruikersbeheer is een backend met server-side autorisatie noodzakelijk. Een tabbladnaam is geen beveiligingsgrens.
- **Let op:** synchroniseer eerst je huidige versie en maak een back-up van de Google Sheet. Test de nieuwe app eerst met twee vertrouwde accounts. Gelijktijdige offline synchronisatie van hetzelfde account kan tot verlies van resultaten leiden.

## Versie 5.2: knop Mijn statistieken

De knop **📊 Mijn statistieken** opent een overzicht met het aantal woorden, goede en foute antwoorden, het percentage goed en de leerniveaus **Nieuw, Oefenen, Beheerst**. Je ziet zowel het totaal als een uitsplitsing voor alle vijf categorieën. De cijfers komen uit het persoonlijke profiel dat op dit apparaat is geladen, inclusief nog niet gesynchroniseerde antwoorden. Klik eerst op **Synchroniseren** om resultaten van andere apparaten op te halen. De bestaande knop **Mijn statistieken resetten** blijft beschikbaar.

## Versie 5.3: eigen foto en app-icoon

- De letters **ES** zijn uit de titel verwijderd.
- De door Frank aangeleverde foto staat bovenaan in de app, naast de titel.
- Dezelfde foto wordt gebruikt als app-icoon op Android en bij installatie als PWA.
- Foto en iconen worden lokaal meegeleverd en zijn ook offline beschikbaar.
- De overige functies en de Google Sheets-koppeling blijven ongewijzigd.
- Voor publicatie moeten **acht bestanden** worden geüpload: `index.html`, `app.js`, `sw.js`, `manifest.webmanifest`, `README.md`, `spanje-foto.jpg`, `icon-192.png`, `icon-512.png`.
- Een eerder geïnstalleerde PWA kan het oude icoon bewaren; opnieuw installeren kan nodig zijn.

## Versie 5.4: statistiekenvenster gerepareerd

De knop **Mijn statistieken** vult nu eerst het persoonlijke overzicht en opent daarna het venster. Dit voorkomt dat een leeg venster wordt geopend voordat de gegevens zijn verwerkt. `app.js?v=5.4` zorgt bovendien dat browsers na publicatie de nieuwe JavaScript-versie ophalen. Het service-worker-cacheversienummer is bijgewerkt.

## Versie 5.5: automatische synchronisatie

De app synchroniseert automatisch na een oefensessie, na stoppen, wanneer de internetverbinding terugkeert, wanneer de app weer actief wordt en iedere minuut zolang de app open en aangemeld is. De knop **Nu synchroniseren** blijft beschikbaar voor handmatig verversen. Tijdens een sessie worden antwoorden lokaal opgeslagen en na de sessie naar Google Sheets verstuurd. Dit voorkomt dat de lopende vragen worden onderbroken.

**Beperkingen:** automatische synchronisatie werkt alleen terwijl de app actief/open is en de Google OAuth-toegang nog geldig is. Na verloop van tijd kan opnieuw inloggen nodig zijn. Zonder internet blijven antwoorden lokaal bewaard. Gelijktijdig oefenen op twee apparaten met hetzelfde account kan nog steeds conflicten geven: dit is geen server-side conflictvrije synchronisatie.

## Versie 5.6: wie is actief?

De knop **🟢 Wie is actief?** toont gebruikers die de app in de afgelopen drie minuten actief hadden. Elke ingelogde gebruiker schrijft ongeveer eenmaal per minuut zijn Google-accountadres en tijdstip in kolommen I:J van het eigen `Statistieken_...`-tabblad. Bij het openen van de lijst worden deze tijdstippen uitgelezen.

- Een gebruiker verdwijnt automatisch uit het overzicht zodra het tijdstip ouder dan drie minuten is.
- De app schrijft alleen wanneer deze open, zichtbaar, online en ingelogd is. Een open app betekent niet noodzakelijk dat iemand op dat moment een vraag beantwoordt.
- De lijst toont het volledige e-mailadres aan andere gebruikers met toegang tot de gedeelde Sheet. Informeer deelnemers hierover en vraag hun toestemming voordat je de functie inschakelt.
- De aanwezigheid is **bij benadering**, geen realtime aanwezigheidsdienst. Browserbeperkingen en verlopen Google-tokens kunnen updates vertragen.
- Alleen gebruikers van versie 5.6 of hoger worden weergegeven.
- Het is een functie voor een kleine vertrouwde groep, niet voor vertrouwelijke personeelsmonitoring.

## Versie 5.7: Admin dashboard

De knop **🔐 Admin** verschijnt uitsluitend wanneer het Google-account `frank.van.der.zandt@gmail.com` is herkend. Het dashboard toont:

1. **Recent actief**: accounts waarvan de app in de afgelopen drie minuten een activiteitstijdstip heeft opgeslagen.
2. **Gebruikersprofielen**: alle `Statistieken_...`-tabbladen in de gedeelde Google Sheet, met laatste activiteit indien beschikbaar. Dit zijn accounts die de app hebben gebruikt en gegevens hebben opgeslagen, **niet** de volledige lijst met gebruikers die via Google OAuth toegang hebben gekregen.

**Belangrijke beveiligingsbeperking:** deze versie gebruikt alleen client-side weergavecontrole. De GitHub Pages-code is openbaar en de Google Sheet is met Editor-rechten gedeeld. Daardoor is dit **geen echte toegangsbeveiliging**: een technisch vaardige deelnemer kan nog steeds de onderliggende Sheets-gegevens opvragen. Voor strikt admin-only inzage is een backend nodig die identiteit en autorisatie op de server controleert en gegevens afschermt.

De officiële lijst met OAuth-toegestane gebruikers kun je niet met de bestaande Sheets API opvragen. In Google Cloud **In production** kan de app door meer accounts worden geautoriseerd; een lijst met statistiekentabbladen bewijst niet wie allemaal toegang heeft.
