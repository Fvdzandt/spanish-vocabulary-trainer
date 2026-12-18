# Aanwezigheidsgegevens: controle v8.48

- Pad: `users/{uid}`, veld `lastSeen`. Geen aparte publieke presence-collectie.
- `get`: uitsluitend eigen account of beheerder.
- `list`: uitsluitend beheerder, via `owner()` (geverifieerde Firebase Auth e-mail).
- `update`: actieve gebruiker uitsluitend eigen `lastSeen` met `serverTimestamp()`; geen wijziging van status of e-mail.
- Admin kan alle gebruikers beheren volgens bestaande regels.
- Online betekent `lastSeen` jonger dan 150 seconden, niet een gegarandeerde live Firebase Authentication-sessie.
- Controleer in Firebase Rules Playground en met twee testaccounts: eigen lezen toegestaan; ander account lezen/list geweigerd; eigen lastSeen met serverTimestamp toegestaan; status aanpassen geweigerd; admin list toegestaan.
- De bijgeleverde regels zijn NIET automatisch gepubliceerd. Zet `firestore.rules` handmatig live in Firebase Console.
