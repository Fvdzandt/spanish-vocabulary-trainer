Spaanse Woordentrainer 6.1 - correctie Herhaal uitspraak

Dit is een PATCH, geen complete versie 6.1. De huidige Firebase-app blijft intact.

1. Open in GitHub het bestaande bestand app.js.
2. Zoek de bestaande regel die begint met:
   $('repeat').onclick=
   Verwijder alleen deze bestaande onclick-toewijzing.
3. Voeg de volledige inhoud van herhaal_uitspraak_v6_1.js onderaan app.js toe.
4. Zoek in de functie answer(ok,button) de regel:
   const w=current,s=scores.get(w.id)
   Voeg direct VOOR die regel toe:
   rememberCorrectSpanish(current.es);
5. In index.html: wijzig 'versie 6.0' naar 'versie 6.1' en
   app.js?v=6.0 naar app.js?v=6.1.
6. In sw.js: wijzig spaans-v6-0 naar spaans-v6-1 en
   ./app.js?v=6.0 naar ./app.js?v=6.1.
7. Commit changes en ververs de website. Test de knop na het beantwoorden van een vraag.

Werking:
- Voor het eerste antwoord staat Herhaal uitspraak uit.
- Na ieder antwoord onthoudt de app het juiste Spaanse woord.
- Herhaal uitspraak werkt ook als automatische uitspraak uit staat.
- De knop zegt nooit het antwoord voor de vraag beantwoord is.

Let op: bij het begin van een nieuwe sessie blijft het laatste antwoord beschikbaar.
