# Firestore update - Spaanse niveautoetsen v7.98

De nieuwe toetsen gebruiken `users/{uid}/levelTests/progress`.

1. Open Firebase Console > Firestore Database > Rules.
2. Maak een kopie van de bestaande regels.
3. Voeg **alleen het match-blok** uit `firestore_level_tests.rules.txt` toe **binnen** `match /databases/{database}/documents { ... }`.
4. Vervang de bestaande regels NIET door dit losse blok: dat zou bestaande woorden, gebruikers en uitdagingen kunnen blokkeren.
5. Klik op Publish.
6. Test ingelogd: A1 starten, een antwoord kiezen, teruggaan en op hetzelfde of ander apparaat verdergaan.
7. Controleer in Firestore Data of `users/{uid}/levelTests/progress` ontstaat. Als de synchronisatie faalt, controleer of bovenliggende of conflicterende regels en het authenticatieaccount juist zijn.

Let op: dit is een aanvullend fragment. De volledige bestaande rules zijn niet aangeleverd; daarom zijn de bestaande permissies niet aangepast of geverifieerd. De client-side toets is bedoeld voor oefening, niet voor fraudebestendige certificering.
