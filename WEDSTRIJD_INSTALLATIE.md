# Wedstrijd op eigen tijd - versie 6.90

Deze uitbreiding is voorbereid, maar werkt pas na het toevoegen en publiceren van de extra Firestore-regels.

1. Maak een back-up van je ACTIEVE Firestore-regels in Firebase Console > Firestore Database > Rules.
2. Voeg `FIRESTORE_WEDSTRIJD_REGELS_TOEVOEGEN.txt` toe **binnen** de bestaande database-match en **vóór** de afsluitende catch-all deny. Vervang de bestaande regels niet.
3. Controleer de syntax met Rules Playground en test een uitgenodigde, niet-uitgenodigde en geblokkeerde gebruiker.
4. Publiceer pas daarna de nieuwe regels.
5. Upload alle webbestanden van deze ZIP naar GitHub Pages en behoud je bestaande manifest.webmanifest.
6. Test: gebruiker A maakt een uitdaging, deelt de code met uitgenodigde gebruiker B; beide maken de test en zien de ranglijst.

Beperkingen: Deelnemers moeten vooraf als actieve gebruiker geregistreerd zijn. De code is niet voldoende voor toegang zonder uitnodiging. De wedstrijd duurt 48 uur. Scores worden vanuit de browser ingezonden en zijn daarom **niet fraudeveilig**; voor een betrouwbare competitie is een Cloud Function nodig die de antwoorden server-side beoordeelt. Er wordt geen automatische e-mail verstuurd. Resultaten zijn zichtbaar voor alle deelnemers, inclusief hun e-mailadres. Er is geen live implementatie of integratietest uitgevoerd. De bestaande Firestore-regels zijn niet aangepast in Firebase.
