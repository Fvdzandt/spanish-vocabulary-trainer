# Controle berichtenprivacy v8.45

- Firestore `adminMessages`: alleen eigenaar (`owner()`) of gebruiker met dezelfde `uid` als bericht mag lezen.
- Alleen eigenaar mag `reply`, `status`, `updatedAt` wijzigen. De overige velden mogen niet worden veranderd.
- De gebruikersquery filtert op `where("uid", "==", user.uid)`.
- Het bericht verschijnt alleen voor de gebruiker met bijbehorende Firebase Auth UID.
- Nieuwe/ongeantwoorde meldingen voor beheerder komen uit de admin-query, niet uit publieke data.
- UI is geen beveiligingsgrens; publiceer de meegeleverde `firestore.rules` in Firebase Console als deze niet actueel zijn.
- **Niet live getest**: voer een test uit met twee verschillende accounts en een adminaccount, inclusief geweigerde cross-user reads.
