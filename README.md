# Spaanse woordentrainer v6.14 - categorieen

## Wijzigingen
- De vijf bestaande hoofdgroepen blijven behouden; de overige vier worden niet op subcategorie gefilterd.
- Onderwerpkeuze uitsluitend voor de hoofdgroep Woorden (meerdere tegelijk).
- Google Sheets import leest nu A:H; H is de subcategorie.
- Bestaande Firestore document-IDs en persoonlijke scores blijven behouden.
- Oude rijen zonder H vallen onder Overig.

## Google Sheet
Behoud in ELK van de vijf tabbladen: A Nederlands, B Spaans, C Goed, D Fout, E Reeks, F Volgende herhaling, G Niveau. Voeg H = Categorie toe.
Kopieer alleen A, B en H van de meegeleverde Excel naar de juiste bestaande tabbladen; overschrijf bestaande statistieken niet.

## Installatie
Vervang index.html, app.js en sw.js in je GitHub Pages repository. Laat firebase-config.js, admin.js en firebase.json ongewijzigd. Publiceer, laad de app opnieuw en gebruik als beheerder Settings > Admin > Importeer woorden uit Google Sheets.

## Belangrijk
De import schrijft naar Firestore maar verwijdert geen oude items. Maak vooraf een back-up van Google Sheets en Firestore. De import kan bestaande woorden met dezelfde ID bijwerken, zonder de persoonlijke scores te wijzigen.

## Niet meegeleverd
Bestaande manifest.webmanifest, iconen, spanje-foto.jpg, Firestore-regels en Firebase functions zijn niet aangeleverd. Behoud deze bestanden op de bestaande hosting.

## Versie 6.14
De 24 woordonderwerpen zijn inklapbaar en het hele menu verdwijnt als de hoofdgroep Woorden niet is aangevinkt. De selectie van werkwoorden en vervoegingen blijft ongewijzigd.

## Versie 6.15: afstemming met Spanish Vocabulary Trainer.xlsx
De vijf tabbladnamen zijn exact gekoppeld aan het aangeleverde workbook, inclusief underscores bij de werkwoorden. De zesde tab Statistieken wordt niet geimporteerd. Kolommen A, B en H worden gebruikt; scores zijn per gebruiker in Firestore opgeslagen. De woordlijst bevat 23 benoemde categorieen; 'Overig' verschijnt alleen als er in Firestore nog woorden zonder categorie bestaan.

Maak een back-up voor import. Dit is een controle van het aangeleverde Excel-exportbestand, niet van de actuele live Google Sheet.

## Versie 6.16
Woordonderwerpen staan nu boven Leerniveau/Aantal vragen. Automatische Spaanse uitspraak staat onder Settings en wordt lokaal onthouden.

## Versie 6.17
Uitloggen vraagt eerst bevestiging. Annuleren houdt de gebruiker ingelogd en Settings open. Over de app, Statistieken en Admin hebben een kruisje rechtsboven in plaats van een Sluiten-knop onderaan.

## Versie 6.18
Kleurthema via keuzerondjes Systeem/Licht/Donker. Beide instellingen in blauwe vakken; Over de app heeft versienummer v6.18 op de menuregel.

## Versie 6.19
Bij oefenvragen wordt uitsluitend de Nederlandse vraag getoond, zonder de hoofdgroep tussen haakjes. Categorie-selectie blijft werken.

## Versie 6.20: Getallen
- Zesde hoofdgroep Getallen met selectievakje op het oefenscherm.
- Admin import leest Google Sheet-tabblad Getallen 0-1000, kolommen A:H.
- Deze groep is onafhankelijk van Woorden en de onderwerpfilter.
- Voeg tabblad Getallen 0-1000 uit de meegeleverde Excel eerst toe aan de live Google Sheet (dezelfde spreadsheet-ID), anders mislukt de import.
- Bestaande scores blijven ongewijzigd; nieuwe getallen krijgen eigen Firestore IDs.
