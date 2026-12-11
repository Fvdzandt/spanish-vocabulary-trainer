# Spaanse Woordentrainer A1 - versie 6.6

Gemaakt door Frank van der Zandt | 11 december 2026 | frank.van.der.zandt@gmail.com

Deze versie bevat de complete webapp met Firebase Google-login, vijf oefencategorieën, persoonlijke statistieken, slimme herhaling, Spaanse uitspraak en Admin-beheer voor het account van Frank.

## Correctie in 6.1

- **Herhaal uitspraak** spreekt altijd het juiste Spaanse antwoord van de laatst beantwoorde vraag uit.
- Ook als automatische uitspraak is uitgeschakeld.
- De knop is vóór het eerste antwoord uitgeschakeld en wordt daarna beschikbaar.
- Bij een nieuwe sessie wordt het vorige antwoord gewist, zodat het volgende antwoord niet wordt verklapt.

## Upload naar GitHub Pages

1. Maak eerst een back-up van de bestaande appbestanden.
2. Upload alle acht bestanden uit deze ZIP in de root van `spanish-vocabulary-trainer` en vervang de bestaande bestanden.
3. Commit changes en wacht op GitHub Pages.
4. Herlaad de website en controleer dat **versie 6.6** zichtbaar is.
5. Log in met Google en beantwoord een vraag. Test daarna **Herhaal uitspraak**, ook met automatische uitspraak uitgeschakeld.

## Belangrijk

- De bestaande Firebase-database en Firestore-regels hoeven voor deze uitspraakcorrectie niet te worden aangepast.
- De oude Google Sheet wordt alleen gelezen wanneer de Admin bewust een import uitvoert.
- `firebase-config.js` bevat publieke Firebase-webconfiguratie, geen geheime service-accountgegevens.
- Dit pakket is op JavaScript-syntaxis gecontroleerd, maar de uitspraak moet op je eigen apparaat worden getest. De beschikbaarheid van een Spaanse stem hangt af van browser en apparaat.
- Blokkeren of 'Verwijder toegang' verhindert Firestore-toegang, maar verwijdert niet automatisch het Firebase Authentication-account.

¡Hasta pronto!

## Nieuw in versie 6.6: knoppen tijdens een oefensessie

- **Start oefensessie** is alleen zichtbaar als er geen sessie loopt.
- **Stop** verschijnt zodra een sessie start.
- Bij handmatig stoppen of automatisch afronden verdwijnt **Stop** en komt **Start oefensessie** terug.
- Dit verandert niets aan Firebase, de woordenlijst, scores of uitspraak.

## Versie 6.6: originele foto terug

- De door Frank aangeleverde foto is terug als afbeelding bovenaan de app (`spanje-foto.jpg`).
- Dezelfde foto is gebruikt voor de installeerbare Android/PWA-iconen (`icon-192.png` en `icon-512.png`).
- De knopbediening uit 6.2 blijft behouden.
- Upload alle **negen** bestanden uit dit pakket naar de root van GitHub.
- Als Android nog het oude pictogram toont, verwijder de snelkoppeling en installeer de PWA opnieuw.
- Omdat GitHub Pages publiek is, wordt deze foto ook publiek beschikbaar.

## Versie 6.6: nieuwe indeling

- **Oefenen** staat direct onder de blauwe titelbalk als eerste inhoudsblok na inloggen.
- **Over de app**, **Inloggen met Google**, **Uitloggen** en **Admin** staan naast elkaar in de blauwe titelbalk.
- Accountnaam en status staan eveneens in de blauwe titelbalk.
- Op smalle telefoons springen knoppen automatisch naar een volgende regel.
- Alle bestaande element-ID's en Firebase-functionaliteit zijn behouden.

## Versie 6.6: kleurthema

In de blauwe titelbalk staat een keuze **Thema: Systeem / Licht / Donker**.

- **Systeem** volgt automatisch de lichte of donkere instelling van je telefoon/computer en past zich aan als die verandert.
- **Licht** gebruikt altijd het lichte thema.
- **Donker** gebruikt altijd het donkere thema.
- De keuze wordt in de browser op dit apparaat bewaard, ook na het opnieuw openen van de app. Op een ander apparaat kun je een andere voorkeur instellen.
- De Firebase-login, gedeelde woordenlijst, persoonlijke statistieken, foto en Admin-functies zijn ongewijzigd.

## Versie 6.6: Settings-menu

- In de blauwe titelbalk staat voortaan één knop **⚙️ Settings**.
- Deze opent een venster met **Over de app**, **Inloggen met Google**, **Uitloggen**, **Admin** en **Kleurthema (Systeem/Licht/Donker)**.
- De Admin-knop is uitsluitend zichtbaar voor het beheerdersaccount.
- Het instellingenvenster sluit bij de account- en navigatieacties.
- De themavoorkeur blijft per apparaat bewaard.
- Alle bestaande Firebase-, uitspraak-, score- en oefenfuncties zijn ongewijzigd.
