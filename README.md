# 🇪🇸 Spaanse Woordentrainer A1 — versie 4

Een persoonlijk oefenprogramma voor **Spaans op A1-niveau**, gemaakt door **Frank van der Zandt**.

**Datum:** 11 december 2026  
**Voor vragen:** frank.van.der.zandt@gmail.com

## Wat is nieuw in versie 4?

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
2. Download het ZIP-bestand van versie 4 en pak het uit.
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
