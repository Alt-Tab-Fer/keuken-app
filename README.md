# Keukenmaat

Een lokale receptenapp als installeerbare webapp (PWA). De recepten worden in de browser van dit apparaat bewaard.

## Starten

Open PowerShell in de map die zowel `keuken-app` als de map `assets` bevat en start daar een lokale server:

```powershell
python -m http.server 8000
```

Open daarna `http://localhost:8000/keuken-app/`. Een PWA en offline gebruik werken op localhost of via HTTPS. Kies **Installeer app** in de bovenbalk wanneer de browser die optie aanbiedt.

## Werkt in dit prototype

- Recepten toevoegen, aanpassen en verwijderen.
- Zoeken op gerecht, ingrediënten of bereidingsstappen; filteren op categorie.
- Porties aanpassen; numerieke hoeveelheden schalen mee.
- Totale tijd met uitsplitsing (voorbereiden, koken, oven, rusten), zonder gelijktijdige tijd dubbel te tellen.
- Startpagina **Keuken** met alle categorieën, het aantal gerechten en welke gerechten erin zitten; per categorie een overzicht met afbeeldingen. Het kruimelpad (Keuken › categorie › gerecht) is klikbaar en de terugknop van de browser werkt.
- Porties op basis van het gezelschap: kies personen uit je huishouden (met hun standaard eetpatroon) of stel het aantal personen in, en pas per persoon het aantal porties aan.
- **Weekmenu:** per dag gerechten plannen (vanuit het weekmenu of met ‘Op weekmenu’ bij een recept), met porties per maaltijd. Het startaantal is het gezelschap van het recept, anders het hele huishouden.
- **Boodschappenlijst:** maakt zichzelf uit het weekmenu van die week. Gelijke producten en ingrediënten worden samengevoegd, gegroepeerd per winkel, met hele verpakkingen en kosten. Afvinken, zelf items toevoegen, kopiëren/delen en afdrukken.
- Recept importeren via een AI-assistent: kopieer de opdracht, plak die met een foto of tekst in de AI, en plak het antwoord terug in de app.
- Optionele productinformatie per ingrediënt (merk, product, winkel, verpakking, prijs, prijsdatum) met inkoopkosten, verbruikte waarde en restwaarde.
- Een stap-voor-stap kookstand openen.
- Een afbeelding toevoegen, bekijken, vervangen of verwijderen bij een recept.
- JSON-reservekopieën met recepten en afbeeldingen exporteren of terugzetten.
- App-shell en voorbeeldillustraties offline openen nadat de app online eenmaal geladen is.

## Bewaring en grenzen

Recepten worden in de lokale browseropslag bewaard. Geüploade afbeeldingen worden apart opgeslagen in IndexedDB en zijn daardoor ook na verversen en offline beschikbaar. Afbeeldingen moeten JPG, PNG of WebP zijn en mogen maximaal 5 MB groot zijn. Reservekopieën bevatten de afbeeldingen en kunnen daardoor groter zijn.

Er is geen synchronisatie tussen apparaten, gebruikersbeheer of server/database. Maak daarom regelmatig een reservekopie via **Reservekopie**. De browser kan lokale gegevens verwijderen wanneer de opslag van het apparaat wordt opgeschoond.

## Berekeningen

- **Tijd:** totaal = som van de fasen − “waarvan tegelijk”. De gelijktijdige tijd wordt begrensd, zodat het totaal nooit korter is dan de langste fase.
- **Porties:** de porties van alle personen bij elkaar opgeteld. Een persoon uit het huishouden volgt zijn standaard, tenzij je het in een recept aanpast; met ‘Als standaard’ wordt die aanpassing de nieuwe standaard (stappen van 0,25; 1 is één portie zoals in het recept). Een handmatig aantal gaat voor de berekening.
- **Kosten:** benodigde hoeveelheid (geschaald) en verpakking worden omgerekend naar g, ml of stuks. Verpakkingen = naar boven afgerond (nodig ÷ verpakking). Uitgave = verpakkingen × prijs; verbruikt ≈ (nodig ÷ verpakking) × prijs; over = uitgave − verbruikt. Hetzelfde product op meerdere regels komt in het overzicht uit dezelfde verpakking(en).

De voorbeeldprijzen in de startrecepten zijn fictief.

## Kleuren aanpassen

De hoofdkleuren staan bovenaan het blok ‘Kleurenpalet’ in `app.css` (`--primary`, `--accent`, `--page`, …).
