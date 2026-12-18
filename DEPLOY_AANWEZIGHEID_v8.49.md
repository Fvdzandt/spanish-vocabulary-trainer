# Verplichte deployment v8.52
1. Publiceer `firestore.rules` met `firebase deploy --only firestore:rules`.
2. Publiceer `functions/index.js` met `firebase deploy --only functions`.
3. Roep **eenmalig als admin** de callable functie `migrateLegacyPresence` aan, zodat `lastSeen` uit bestaande `users/{uid}` wordt verwijderd en naar `presence/{uid}` wordt overgezet. Dit is noodzakelijk omdat eigen profielgegevens anders oude lastSeen bevatten.
4. Test: gewone gebruiker mag `presence/{uid}` niet get/list/update; admin wel. `recordPresence` mag alleen actieve geverifieerde gebruikers registreren.
5. Controleer de juiste Firebase projectconfiguratie, functies-regio en hosting vóór livegang.
