# Spaanse woordentrainer v6.46 - Installeerbare PWA

Deze versie is een Progressive Web App (PWA): een app-icoon op je telefoon en openen zonder browserbalk, zonder Play Store of App Store.

## Publiceren op bestaande GitHub Pages
1. Maak een back-up van de huidige bestanden.
2. Upload **index.html, app.js, conversations.js, sw.js, help.html, manifest.webmanifest, icon-192.png en icon-512.png** naar dezelfde map als de bestaande app. Behoud overige bestanden (firebase-config.js, admin.js, afbeeldingen enz.).
3. Wacht tot GitHub Pages de update publiceert. Open de HTTPS-site in de browser en ververs de pagina. Gebruik eventueel een privévenster als een oude cache zichtbaar blijft.
4. Test eerst in de browser: aanmelden, oefenvraag, gesprekjes, instellingen en synchronisatie.

## Installeren op Android
Open de gepubliceerde HTTPS-site in Chrome. Kies het browsermenu > **App installeren** of **Toevoegen aan startscherm**. Bevestig. Open daarna via het nieuwe app-icoon.

## Installeren op iPhone/iPad
Open de HTTPS-site in Safari. Kies **Delen** > **Zet op beginscherm** (of 'Voeg toe aan beginscherm'). Bevestig. Open via het icoon.

## Installeren op computer
In Chrome of Edge: open de HTTPS-site en gebruik de optie **App installeren** in de adresbalk of het browsermenu als die wordt aangeboden.

## Belangrijke beperkingen
- Een PWA is niet hetzelfde als een native APK of iOS App Store-app. Voor publicatie in appstores is een aparte verpakking en ontwikkelaarsaccount nodig.
- Installatie is afhankelijk van browser, apparaat en HTTPS. De bestaande GitHub Pages-site voldoet normaal aan HTTPS.
- Appbestanden kunnen offline uit cache worden geopend, maar **Firebase-login, synchronisatie en opslaan van oefenresultaten vereisen internet**. Deze versie biedt geen betrouwbare offline-resultatenwachtrij.
- Spraakherkenning en uitspraak zijn afhankelijk van browser- en apparaatondersteuning en kunnen online services gebruiken.
- De huidige gebruikersgegevens blijven in Firebase; de PWA gebruikt dezelfde accounts en dezelfde backend.
- Manifest en iconen worden lokaal meegeleverd; een bestaande manifest.webmanifest kan door dit bestand worden vervangen.

## Technisch
- Manifest: `manifest.webmanifest`, `display: standalone`, relatieve start_url en scope.
- Serviceworker: `sw.js`, versiegebonden cache. API-verzoeken naar andere origins worden niet onderschept.
- Installatieknop wordt door de browser aangeboden als het apparaat dit ondersteunt.

## Automatisch updates ontvangen
Na een nieuwe publicatie op dezelfde GitHub Pages-website controleert de geïnstalleerde app op updates wanneer je haar opent, terugkeert naar de app of na een uur actief gebruik. Bij een nieuwe versie verschijnt een groene melding **Nieuwe versie beschikbaar**. Tik op **Nu bijwerken** om de nieuwe versie te activeren en de app opnieuw te openen. **Later** laat de huidige sessie ongemoeid. Nieuwe versies moeten nog wel door de beheerder in GitHub worden gepubliceerd. De app downloadt updates automatisch via de serviceworker; installeren via de appstore is niet nodig.

De eerste update vanaf een oudere versie met een serviceworker zonder updatebeheer kan één handmatige verversing vereisen.
