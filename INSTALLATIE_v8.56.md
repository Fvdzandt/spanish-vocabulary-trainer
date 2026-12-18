# Versie 8.56: Spark-aanwezigheid

1. Maak een back-up van de actieve Firestore-regels en je GitHub-repository.
2. Vervang de appbestanden uit de ZIP in de repository, commit en push.
3. Publiceer de VOLLEDIGE inhoud van `firestore.rules` in Firebase Console > Cloud Firestore > Rules > Publish.
4. Controleer na publicatie de appversie 8.56 en herlaad de PWA.
5. Log in met twee accounts, wacht 5-10 seconden en open als Admin Gebruikers online. Na ongeveer 150 seconden zonder activiteit wordt een gebruiker als offline getoond.
6. Test Firestore-regels: gewone gebruiker mag alleen eigen `lastSeen` wijzigen met serverTimestamp; mag geen lijst van `users` lezen of andere gebruikers bijwerken.

**Beperking:** gewone gebruikers kunnen hun eigen `lastSeen` via hun eigen profiel lezen en bijwerken. Een admin-only weergave van eigen veldgegevens kan op dit schema niet worden afgedwongen. Er zijn geen Cloud Functions nodig.
