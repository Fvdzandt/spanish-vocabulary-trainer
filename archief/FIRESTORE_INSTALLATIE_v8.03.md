# Firestore update - maximaal aantal uitdagingen v8.03

De instelling staat in `settings/challenges` (`maxChallenges` 0-100, `updatedAt`).
Iedere actieve gebruiker mag het document lezen; alleen de beheerder mag het wijzigen.

**Bestand:** `Fire5.txt` is je volledige regelset (Fire4.txt + nieuw blok `match /settings/{settingId}`).

1. Open Firebase Console > Firestore Database > Rules.
2. Maak een kopie van de huidige regels.
3. Vervang de regels door de inhoud van `Fire5.txt`, of voeg alleen het blok `APP-INSTELLINGEN (UITDAGINGEN)` toe vlak boven `ALLE OVERIGE TOEGANG BLOKKEREN`.
4. Klik op Publish.
5. Log in als beheerder > Beheer > Uitdagingen: vul een getal in en klik op Opslaan. Controleer in Firestore Data dat `settings/challenges` is aangemaakt.

Zonder gepubliceerde regels kunnen gebruikers de instelling niet lezen; de app gebruikt dan de standaardwaarde 10 en de beheerder kan niet opslaan.

De regels voor de niveautoetsen (`users/{uid}/levelTests/progress`) staan al in Fire4.txt en Fire5.txt.

Let op: de limiet wordt in de app gecontroleerd. Firestore-regels kunnen het aantal uitdagingen van een gebruiker niet tellen; iemand die de code aanpast kan de controle omzeilen.
