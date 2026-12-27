PROJECT: SHADOW HUNTER – iPhone-Testpaket

Dies ist eine eigenständige lokale PWA-Grundversion. Sie speichert im Browser dieses iPhones (localStorage). Sie enthält noch KEINE Cloud-Anbindung und synchronisiert NICHT automatisch mit ChatGPT.

Enthalten:
- E-Rang, Level 1, Start-XP 0
- Datumsgesteuerte Tagesdatensätze in Europe/Berlin; alte Tage bleiben erhalten
- Sieben Trainingsdisziplinen mit XP: Krafttraining 35, Schwimmen 25, Beweglichkeit 10, Tanzen 15, Cardio 15, Kampfsport 25, Hyrox 35
- Tageslimit 160 XP, jede Disziplin einmal pro Datum
- Tagesquest: fünf Kriterien, +5 XP, maximal fünf beanspruchte Tagesquests pro Kalenderwoche
- Ernährung: 2.400 kcal Standardziel, vier Mahlzeiten, Wasser
- Schlafdauer und Bewertung
- Gewicht, Zielgewicht, Jahresübersicht
- JSON-Backup exportieren und importieren

Noch nicht enthalten:
- Cloud-Datenbank / Echtzeit-Synchronisierung
- ChatGPT-Schnittstelle / automatische KI-Auswertung
- Wochenquest +15 XP und 4-Wochen-Serienbonus +30 XP
- Rangprüfungsablauf und Levelsystem (Level bleibt 1)
- Push-Benachrichtigungen

Start:
1. ZIP entpacken.
2. Alle Dateien auf einen statischen HTTPS-Host hochladen (z.B. GitHub Pages).
3. HTTPS-Seite in Safari öffnen.
4. Teilen > Zum Home-Bildschirm.
5. Regelmäßig Backup exportieren und in der iPhone-App „Dateien“ sichern.

Achtung: Ohne HTTPS-Hosting kann die PWA nicht als installierbare Offline-App laufen. Die lokale Browser-Speicherung ist kein Ersatz für ein externes Backup. Die kostenlose Hosting-/Cloud-Einrichtung muss noch erfolgen.
