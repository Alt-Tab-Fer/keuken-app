# Keukenmaat

Een keukenapp als installeerbare webapp (PWA): recepten, weekmenu, boodschappen en houdbaarheid. Ontworpen voor een tablet in de keuken, met een eigen telefoonweergave. Alle gegevens blijven in de browser van dit apparaat.

## Starten

Open PowerShell in de map die zowel `keuken-app` als de map `assets` bevat en start daar een lokale server:

```powershell
python -m http.server 8000
```

Open daarna `http://localhost:8000/keuken-app/`. Een PWA en offline gebruik werken op localhost of via HTTPS. Kies **Installeer als app** onder **Meer** (de knop met drie puntjes rechtsboven) wanneer de browser die optie aanbiedt.

## Opbouw van de app

- **Navigatie:** op tablet en computer een balk links, op de telefoon onderaan. De vijf onderdelen zijn Keuken, Recepten, Weekmenu, Boodschappen en Voorraad. De bovenbalk heeft zoeken (sneltoets `/`), **Nieuw recept** en **Meer** (reservekopie maken of terugzetten, intro opnieuw bekijken, installeren).
- **Keuken (beginscherm):** wat er vandaag op het menu staat (met de knop Kookstand), tegels voor het weekmenu, de boodschappen, de houdbaarheid en de recepten, plus een rij gerechten. Alles wat je ziet komt uit je eigen gegevens.
- **Recepten:** zoeken op gerecht, ingrediënt, stap of winkel; categorieën als knoppen en tegels; daaronder alle gerechten.
- **Intro:** bij het eerste gebruik op een apparaat verschijnen de gerechten één voor één onder een warme spotlight. **Overslaan** of Esc stopt de intro meteen. Daarna gaat de app direct naar het beginscherm. Opnieuw bekijken kan via **Meer › Intro opnieuw bekijken**. Staat ‘minder beweging’ aan op het apparaat, dan verschijnt een rustige, stilstaande versie.

### Tablet- en telefoonweergave bekijken

Open in Chrome of Edge de ontwikkelaarstools (F12) en klik op het apparaat-icoon (Ctrl+Shift+M). Kies bijvoorbeeld **iPad Air** (staand en liggend) en **iPhone 12 Pro**, of stel zelf een breedte in. Vanaf 700 pixels breed zie je de tabletweergave met de navigatie links, daaronder de telefoonweergave met de navigatie onderaan. ‘Minder beweging’ test je in de ontwikkelaarstools via **⋮ › More tools › Rendering › Emulate CSS media feature prefers-reduced-motion**.

## Werkt in dit prototype

- Recepten toevoegen, aanpassen en verwijderen.
- Zoeken op gerecht, ingrediënten of bereidingsstappen; filteren op categorie.
- Porties aanpassen; numerieke hoeveelheden schalen mee.
- Totale tijd met uitsplitsing (voorbereiden, koken, oven, rusten), zonder gelijktijdige tijd dubbel te tellen.
- **Recepten**-overzicht met alle categorieën, het aantal gerechten en welke gerechten erin zitten; per categorie een overzicht met afbeeldingen. Het kruimelpad (Recepten › categorie › gerecht) is klikbaar en de terugknop van de browser werkt.
- Porties op basis van het gezelschap: kies personen uit je huishouden (met hun standaard eetpatroon) of stel het aantal personen in, en pas per persoon het aantal porties aan.
- **Weekmenu:** per dag gerechten plannen (vanuit het weekmenu of met ‘Op weekmenu’ bij een recept), met porties per maaltijd. Het startaantal is het gezelschap van het recept, anders het hele huishouden.
- **Boodschappenlijst:** maakt zichzelf uit het weekmenu van die week. Gelijke producten en ingrediënten worden samengevoegd, gegroepeerd per winkel, met hele verpakkingen en kosten. Afvinken, zelf items toevoegen, kopiëren/delen en afdrukken.
- **Houdbaarheid:** vink je een boodschap af, dan vraagt de app tot wanneer het product houdbaar is (datum kiezen of snel +2 dagen, +1 week enzovoort; overslaan mag). Op de lijst staat dan ‘THT 5 dec’ en onder **Voorraad** staat alles gesorteerd: over datum, binnen 3 dagen, later. Valt een geplande maaltijd ná de datum, dan waarschuwt de app in de vraag, bij de maaltijd in het weekmenu en in de voorraad. Vink je een boodschap weer uit, dan verdwijnt de datum. Producten kun je ook zelf toevoegen of met **Op** uit de lijst halen. Het vragen staat aan of uit met de schakelaar op de boodschappenlijst.
- Recept importeren via een AI-assistent: kopieer de opdracht, plak die met een foto of tekst in de AI, en plak het antwoord terug in de app.
- Optionele productinformatie per ingrediënt (merk, product, winkel, verpakking, prijs, prijsdatum) met inkoopkosten, verbruikte waarde en restwaarde.
- Een stap-voor-stap kookstand openen.
- Een afbeelding toevoegen, bekijken, vervangen of verwijderen bij een recept.
- JSON-reservekopieën met recepten en afbeeldingen exporteren of terugzetten.
- App-shell en voorbeeldillustraties offline openen nadat de app online eenmaal geladen is.

## Bewaring en grenzen

Recepten worden in de lokale browseropslag bewaard. Geüploade afbeeldingen worden apart opgeslagen in IndexedDB en zijn daardoor ook na verversen en offline beschikbaar. Afbeeldingen moeten JPG, PNG of WebP zijn en mogen maximaal 5 MB groot zijn. Reservekopieën bevatten de afbeeldingen en kunnen daardoor groter zijn.

Er is geen synchronisatie tussen apparaten, gebruikersbeheer of server/database. Maak daarom regelmatig een reservekopie via **Meer › Reservekopie maken**. De reservekopie bevat ook het huishouden, het weekmenu, de boodschappen en de houdbaarheid.

Kan de app opgeslagen gegevens niet lezen, dan bewaart hij die ongewijzigd onder `keukenmaat-recipes-v1-herstel` in de browseropslag, zodat een volgende opslag ze niet wist. Of de intro al getoond is, staat apart onder `keukenmaat-intro-v1`. De browser kan lokale gegevens verwijderen wanneer de opslag van het apparaat wordt opgeschoond.

## Berekeningen

- **Tijd:** totaal = som van de fasen − “waarvan tegelijk”. De gelijktijdige tijd wordt begrensd, zodat het totaal nooit korter is dan de langste fase.
- **Porties:** de porties van alle personen bij elkaar opgeteld. Een persoon uit het huishouden volgt zijn standaard, tenzij je het in een recept aanpast; met ‘Als standaard’ wordt die aanpassing de nieuwe standaard (stappen van 0,25; 1 is één portie zoals in het recept). Een handmatig aantal gaat voor de berekening.
- **Kosten:** benodigde hoeveelheid (geschaald) en verpakking worden omgerekend naar g, ml of stuks. Verpakkingen = naar boven afgerond (nodig ÷ verpakking). Uitgave = verpakkingen × prijs; verbruikt ≈ (nodig ÷ verpakking) × prijs; over = uitgave − verbruikt. Hetzelfde product op meerdere regels komt in het overzicht uit dezelfde verpakking(en).

De voorbeeldprijzen in de startrecepten zijn fictief.

- **Houdbaarheid:** dagen tot de datum = datum − vandaag. Negatief is over datum, 0 tot en met 3 is ‘binnenkort’ (`EXPIRY_SOON_DAYS` in `app.js`). Een waarschuwing verschijnt als een geplande maaltijd later valt dan de datum.

## Kleuren aanpassen

De kleuren staan bovenaan `app.css` (`--page`, `--surface`, `--ink`, `--amber` voor het warme licht, `--ember` voor ‘let op’ …). De telefoonweergave staat in het blok ‘Telefoon’ onderaan hetzelfde bestand.
