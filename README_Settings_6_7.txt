Spaanse Woordentrainer - versie 6.7 (Settings-navigatie)

Deze correctie zorgt ervoor dat je vanuit Settings naar 'Over de app' of 'Admin' kunt gaan en na Sluiten automatisch terugkomt in Settings.

BELANGRIJK: dit is een aanvullende correctie, niet het volledige pakket.

In GitHub:
1. Open index.html en kies Edit.
2. Zoek onderaan de pagina naar het script dat de Settings-knop bedient.
3. Voeg direct NA dat bestaande script, maar VOOR het app.js-module-script, een nieuw scriptblok toe.
4. Plak daarin de volledige inhoud van settings_return.js (zonder de begin- en eindregels van een extra bestand).
   Voorbeeld: <script> [inhoud settings_return.js] </script>
5. Wijzig 'versie 6.6' in 'versie 6.7' en app.js?v=6.6 in app.js?v=6.7.
6. Wijzig in sw.js de cache-naam spaans-v6-6 in spaans-v6-7 en de verwijzing naar app.js?v=6.7.
7. Commit changes en ververs de app.

Test:
- Settings -> Over de app -> Sluiten: terug naar Settings.
- Settings -> Admin -> Sluiten: terug naar Settings.
- Settings -> Sluiten: terug naar hoofdscherm.
- Een venster dat buiten Settings is geopend, keert niet onbedoeld terug.

Firebase, woordenlijsten en statistieken worden niet gewijzigd.
