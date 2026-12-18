# Schul-Info – DSB für zwei Samsung TVs und einen externen Test-Fernseher

## Ersteinrichtung mit GitHub Pages
1. ZIP entpacken. Den INHALT des entpackten Ordners in das gewünschte GitHub-Repository laden (nicht nur die ZIP-Datei). `index.html` muss im veröffentlichten Ordner liegen.
2. GitHub Pages für diese Quelle aktivieren, z. B. Branch main, Ordner / (root).
3. Auf beiden Samsung-Fernsehern im Internetbrowser dieselbe Pages-Adresse öffnen. Auf TV 1 „Fernseher 1“, auf TV 2 „Fernseher 2“ wählen. Diese Wahl wird im lokalen Browserspeicher gespeichert.
4. Am PC/iPad die gleiche Adresse mit `/controller.html` öffnen (bei einer Adresse mit index.html den Dateinamen ersetzen). Alternativ über Einstellungen auf der Anzeige.

## Änderungen veröffentlichen
1. Im Controller Fernseher 1, 2 oder den Test-Fernseher auswählen. Layout, Links, Hintergrund, Design usw. bearbeiten.
2. Optional „Entwurf speichern“ für dieses Browsergerät. Das speichert NICHT auf GitHub.
3. „Konfiguration exportieren“ erzeugt tv1.json, tv2.json bzw. tv3.json. Bild-Uploads werden als komprimierte JPEG-Daten darin eingebettet. Alternativ ein Bild per HTTPS-URL oder über den Ordner images/ einbinden.
4. In GitHub die entsprechende JSON-Datei unter config/ durch den Export ersetzen und committen. Achte auf den richtigen Dateinamen (ohne „(1)“).
5. Sobald GitHub Pages den Commit veröffentlicht hat, fragt der betroffene TV innerhalb von ca. 15 Sekunden neu ab. Die GitHub-Veröffentlichung selbst kann zusätzliche Zeit benötigen. WebUntis wird nur bei Linkänderung oder beim eigenen Aktualisierungsintervall neu geladen.

## Hinweise
- Beide TVs starten mit dem bereitgestellten WebUntis-Link „Heute 2“ als Plan 1. Für Plan 2 bitte jeweils den gewünschten weiteren Link eintragen. Das Schulbild muss noch hochgeladen werden.
- Ein TV kann über Einstellungen → Fernseher neu auswählen die Zuordnung wechseln. Bei deaktiviertem Einstellungsbutton ggf. Escape/Zurück versuchen oder die Browserdaten löschen.
- Kein GitHub-Token, Server oder SmartThings-Login erforderlich. SmartThings kann die Hardware steuern; eine echte Online-/Aus-Rückmeldung der Geräte ist nicht eingebaut.
- Der TV-Code verwendet einfache HTML/CSS/JavaScript-Funktionen und XMLHttpRequest, keine externen Bibliotheken. Vollbild ist abhängig von Samsung-Modell und Browser; Browserleisten können nicht garantiert ausgeblendet werden. Einstellungen und Vorschau sind für PC/iPad vorgesehen. Test auf den konkreten Fernsehern empfohlen.
- Bei fehlender Verbindung bleibt die letzte erfolgreich geladene Konfiguration im Browser gespeichert, soweit lokaler Speicher möglich ist. WebUntis selbst benötigt Internet. Ein kompletter Offline-Kaltstart ist nicht garantiert.
- WebUntis muss das Einbetten des Monitor-Links in einem iframe zulassen. Falls der Anbieter das blockiert oder eine Anmeldung fordert, kann die Anzeige dies nicht umgehen. Die Plan-URL lässt sich im Controller separat öffnen.
- GitHub Pages liefert die Dateien öffentlich aus. Veröffentliche nur für öffentliche Anzeige freigegebene Inhalte und Links, keine geheimen Zugangsdaten oder personenbezogenen Schul-/Schülerdaten.
- Für lokale Vorschau: im entpackten Ordner `python3 -m http.server 8000` ausführen und http://localhost:8000 öffnen. Beim direkten Öffnen der HTML-Datei (file://) kann der Browser die JSON-Abfrage blockieren.


## Extern testen (neue dritte Anzeige)
- Beim Start „Test-Fernseher“ auswählen. Die Auswahl wird lokal gespeichert wie bei TV 1 und TV 2.
- Im Controller „Test-Fernseher“ anklicken. Unter System kannst du einen eigenen Gerätenamen vergeben. Der Test-Fernseher startet ohne echte WebUntis-Links.
- Änderungen exportieren und ausschließlich config/tv3.json in GitHub ersetzen. TV 1 und TV 2 behalten ihre Konfigurationen. Der Test-Fernseher prüft die Datei alle 15 Sekunden.
- Über den Button „Testanzeige öffnen“ im Controller oder die URL index.html?tv=test kann ein externes Gerät die Testanzeige direkt öffnen. Diese temporäre Direktwahl überschreibt keine gespeicherte TV-Zuordnung.
- Die Testanzeige ist wie das übrige GitHub-Pages-Projekt öffentlich erreichbar; sie ist nicht passwortgeschützt. Nur freigegebene Testdaten verwenden.
- Bei einem Upgrade einer bereits veröffentlichten Version die Dateien config/tv1.json und config/tv2.json **nicht überschreiben**, falls sie bereits individuell angepasst wurden. Neu hinzufügen: config/tv3.json. Die HTML-, CSS- und JS-Dateien ersetzen.
