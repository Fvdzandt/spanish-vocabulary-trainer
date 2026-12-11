# Spaanse woordentrainer A1 — versie 6.11

**Gemaakt door:** Frank van der Zandt  
**Datum:** 11 december 2026  
**Contact:** frank.van.der.zandt@gmail.com

*¡Mucho éxito aprendiendo español! ¡Hasta pronto!*

## Over de app

Een Spaanse A1-woordentrainer met vierkeuzevragen Nederlands → Spaans, uitspraak, slimme herhaling, persoonlijke voortgang en een gedeelde woordenlijst. De app is te openen op:

https://fvdzandt.github.io/spanish-vocabulary-trainer/

Op Android kan de website als PWA aan het startscherm worden toegevoegd.

## Oefenfuncties

- Vijf categorieën: **Woorden**, **Werkwoorden**, **Onregelmatige werkwoorden**, **Vervoegingen regelmatig** en **Vervoegingen onregelmatig**.
- Kies één of meerdere categorieën en een leerniveau: **Nieuw**, **Oefenen**, **Beheerst** of **Vandaag herhalen**.
- Kies **5, 10, 20, 30, 50, 100** of **onbeperkt** aantal vragen.
- De app toont vier Spaanse antwoordmogelijkheden en gaat na een antwoord automatisch verder.
- **Spaanse uitspraak** en **Herhaal uitspraak** voor het juiste antwoord van de laatst beantwoorde vraag.
- **Start oefensessie** is zichtbaar vóór een sessie; **Stop** alleen tijdens de sessie.
- Eigen statistieken bekijken en resetten.

## Accounts, gegevens en beveiliging

- Aanmelden met Google via **Firebase Authentication**.
- De gedeelde woordenlijst en persoonlijke scores staan in **Cloud Firestore**.
- Persoonlijke resultaten zijn per Firebase-gebruikers-ID opgeslagen; Firestore Security Rules moeten de toegang beperken.
- Alleen uitgenodigde en actieve gebruikers kunnen de beveiligde gegevens gebruiken.
- De beheerder kan gebruikers uitnodigen, blokkeren, deblokkeren en hun toegang intrekken.
- **Verwijder toegang** is niet hetzelfde als het definitief wissen van het Firebase Authentication-account of alle persoonsgegevens.
- Woorden uit de oorspronkelijke Google Sheet verschijnen pas in Firestore nadat de beheerder ze importeert. Daarna zien gebruikers wijzigingen uit Firestore automatisch.

## Instellingen

Open bovenaan **⚙️ Settings** voor:

- **Inloggen met Google** wanneer je bent uitgelogd, of **Uitloggen** wanneer je bent ingelogd
- **Admin**, alleen zichtbaar voor het beheerdersaccount
- **Kleurthema:** label en keuze Systeem/Licht/Donker op één regel. De keuze blijft lokaal bewaard.
- **Over de app** staat helemaal onderaan in Settings.

Bij het sluiten van **Over de app** of **Admin** kom je terug in Settings; sluit Settings zelf om naar het hoofdscherm te gaan.

## Admin en woordenbeheer — nieuw in versie 6.11

De knop **Importeer woorden uit Google Sheets** is verplaatst van het hoofdscherm naar:

**Settings → Admin → Beheer woordenlijst → Importeer woorden uit Google Sheets**

De beheerder kan hiermee de vijf categorieën uit de bestaande Google Sheet naar Firestore overzetten. De import wijzigt de oorspronkelijke Google Sheet niet. Andere gebruikers kunnen de importfunctie niet via het normale scherm starten. De toegangscontrole in de bestaande app en Firestore-regels blijft noodzakelijk: alleen een verborgen knop is geen beveiliging.

## Wijzigingen per versie

| Versie | Belangrijkste wijziging |
|---|---|
| 6.0 | Firebase-login, gedeelde woordenlijst, persoonlijke scores en Admin-beheer |
| 6.1 | Herhaal uitspraak van het laatst beantwoorde Spaanse woord |
| 6.2 | Start- en Stop-knoppen wisselen op basis van sessiestatus |
| 6.3 | Eigen foto terug als app-afbeelding en icoon |
| 6.4 | Oefenen bovenaan, accountbediening in blauwe titelbalk |
| 6.5 | Licht, Donker en Systeem-thema |
| 6.6 | Settings-menu met tandwiel |
| 6.7 | Vanuit Over de app en Admin terug naar Settings |
| 6.8 | Alleen relevante Inloggen- of Uitloggen-knop zichtbaar |
| 6.9 | Google Sheets-import onder Settings → Admin → Beheer woordenlijst |
| 6.10 | Over de app onderaan Settings en kleurthema op één regel |
| **6.11** | **Leerniveau en Aantal vragen naast elkaar in het oefenscherm** |

## Publicatie op GitHub Pages

De actuele wijziging van versie 6.11 vereist **alleen `index.html` en `README.md`**. Vervang deze twee bestanden in de hoofdmap van je GitHub-repository. Laat `app.js`, `firebase-config.js`, `sw.js`, `manifest.webmanifest` en de afbeeldingen ongemoeid.

1. Download het updatepakket en pak het uit.
2. Upload `index.html` en `README.md` naar de repository en vervang de bestaande bestanden.
3. Klik op **Commit changes** en wacht op GitHub Pages.
4. Vernieuw de app en controleer **versie 6.11**.
5. Test **Settings → Admin → Beheer woordenlijst**, **Over de app** onderaan en de kleurthemakeuze op één regel.

**Let op:** De wijziging is op HTML-structuur gecontroleerd, maar de werking moet na publicatie in de browser worden getest. Je Firestore-database en persoonlijke statistieken worden door deze update niet aangepast.

## Versie 6.11: oefeninstellingen naast elkaar

**Leerniveau** en **Aantal vragen** staan nu in twee kolommen naast elkaar. Op een smal telefoonscherm blijven beide instellingen naast elkaar, met het label boven de keuzelijst om overlap te voorkomen. De keuzeopties, Firebase-koppeling en oefenlogica zijn niet gewijzigd.
