# Rheinhessen KI – Website

Produktionsfertige, statische Website für **Rheinhessen KI**, umgesetzt mit Astro und TypeScript. Sie wird über GitHub Actions auf GitHub Pages veröffentlicht und verwendet Formspree ausschließlich als externen Dienst für Kontaktanfragen.

- Produktionsdomain: `https://rheinhessen-ki.de`
- Geschäftliche E-Mail: `service@rheinhessen-ki.de`
- Repository: `dlinzner-bcs/rheinhessen-ki`
- Keine Backend-Infrastruktur, kein Tracking und keine externen Webfonts

## 1. Lokale Installation

Voraussetzungen:

- Node.js 22.23.4 oder neuer (die exakte lokale Referenz steht in `.nvmrc`)
- npm, das mit Node.js geliefert wird
- Git

Repository klonen und Abhängigkeiten anhand der Lockdatei installieren:

```sh
git clone https://github.com/dlinzner-bcs/rheinhessen-ki.git
cd rheinhessen-ki
npm ci
```

Optional kann eine lokale Umgebungskonfiguration angelegt werden:

```sh
cp .env.example .env
```

Tragen Sie die Formspree-ID nur für lokale Tests ein. Die Datei `.env` ist durch `.gitignore` ausgeschlossen. Da `PUBLIC_`-Werte absichtlich in den statischen Build gelangen, darf der Endpunkt keine geheimen Zugangsdaten enthalten.

## 2. Entwicklung und Vorschau

Entwicklungsserver starten:

```sh
npm run dev
```

Astro zeigt die lokale Adresse üblicherweise unter `http://localhost:4321` an.

TypeScript- und Astro-Prüfungen ausführen:

```sh
npm run check
```

Produktionsbuild erstellen und lokal prüfen:

```sh
npm run build
npm run preview
```

Der vollständige statische Output liegt anschließend in `dist/`.

## 3. GitHub-Repository-Konfiguration

1. Repository als `dlinzner-bcs/rheinhessen-ki` auf GitHub anlegen oder dieses Repository verwenden.
2. Den Produktionscode in den Branch `main` übertragen.
3. Unter **Settings → Actions → General** GitHub Actions erlauben.
4. Unter **Settings → Secrets and variables → Actions → Variables** die Repository-Variable `PUBLIC_FORMSPREE_ENDPOINT` anlegen, sobald Formspree eingerichtet ist. Beispiel: `https://formspree.io/f/xxxxxxx`.
5. Keine Formularschlüssel, API-Secrets oder Passwörter als Quellcode committen. Der Endpunkt ist öffentlich und darf nur der von Formspree bereitgestellte Formular-Endpunkt sein; geheime Werte gehören nicht in eine `PUBLIC_`-Variable.
6. Branch-Schutz und verpflichtende Statuschecks können optional ergänzt werden. Der Deployment-Workflow startet bei jedem Push auf `main` und außerdem manuell unter **Actions**.

Ohne konfigurierte Variable wird ein Produktionsbuild erfolgreich erzeugt, das Formular zeigt aber eine klare Hinweisbox, bleibt deaktiviert und sendet nichts. So wird niemals ein erfundener oder falscher Versand behauptet.

## 4. Einrichtung von GitHub Pages

1. Unter **Settings → Pages** bei **Build and deployment** die Quelle **GitHub Actions** wählen. Diese Einstellung ist verpflichtend; bei **Deploy from a branch** startet GitHub zusätzlich einen internen Jekyll-Workflow (`pages-build-deployment`), der Astro-Dateien fälschlich als Jekyll-YAML interpretiert und mit Fehlern wie `Invalid YAML front matter` scheitert. Der eigene Astro-Workflow kann dabei erfolgreich sein, obwohl dieser parallele Alt-Workflow rot bleibt.
2. Sicherstellen, dass der Workflow `.github/workflows/deploy.yml` auf `main` vorhanden ist. Nach dem Umstellen auf **GitHub Actions** wird der interne Jekyll-Workflow nicht mehr für neue Pushes erzeugt; alte fehlgeschlagene Läufe können ignoriert werden.
3. Den ersten Deployment-Lauf unter **Actions** abwarten oder den Workflow manuell starten.
4. Unter **Pages** prüfen, ob die Website erfolgreich bereitgestellt wurde.
5. GitHub Pages verwendet die offizielle Kette aus `configure-pages`, `upload-pages-artifact` und `deploy-pages`. Schreibrechte werden im Workflow auf die minimal benötigten Pages- und ID-Token-Berechtigungen begrenzt.

Die Astro-Konfiguration setzt `site: https://rheinhessen-ki.de`, `output: static` und erzeugt die Sitemap. Eine `base`-Option wird bewusst nicht gesetzt, da eine Root-Custom-Domain verwendet wird.

## 5. Custom Domain

1. Unter **Settings → Pages → Custom domain** `rheinhessen-ki.de` eintragen.
2. **Enforce HTTPS** erst aktivieren, nachdem GitHub ein gültiges Zertifikat ausgestellt hat.
3. Die Datei `public/CNAME` wird von Astro nach `dist/CNAME` kopiert und enthält exakt `rheinhessen-ki.de`.
4. DNS-Einträge bei INWX konfigurieren (siehe nächster Abschnitt).
5. Wenn GitHub eine Domain-Verifizierung anbietet, den dort angezeigten TXT-Eintrag temporär und den am Projekt angezeigten Hostnamen exakt übernehmen. Diesen Wert nicht aus dem Repository ableiten oder erfinden.
6. DNS und Zertifikatserstellung abwarten; anschließend HTTP-zu-HTTPS-Weiterleitung und die vier zentralen Seitenrouten prüfen.

GitHub erlaubt keine sofortige Zertifikatsausstellung, solange ein widersprüchlicher DNS-Eintrag, bestehendes AAAA-Record oder falsch gesetztes CNAME besteht. Änderungen können wegen DNS-Caching einige Zeit benötigen.

## 6. DNS bei INWX

Für den Apex `rheinhessen-ki.de` sind GitHub-Pages-A-Einträge erforderlich. Aktuell werden von GitHub die folgenden IPv4-Zieladressen dokumentiert:

| Typ | Host/Name bei INWX | Ziel |
|---|---|---|
| A | `@` oder leer | `185.199.108.153` |
| A | `@` oder leer | `185.199.109.153` |
| A | `@` oder leer | `185.199.110.153` |
| A | `@` oder leer | `185.199.111.153` |

Falls die Domain in INWX `www.rheinhessen-ki.de` unterstützen soll, zusätzlich ein CNAME wie folgt setzen:

| Typ | Host/Name | Ziel |
|---|---|---|
| CNAME | `www` | `dlinzner-bcs.github.io` |

Vor dem Speichern die aktuell von GitHub Pages angezeigten Werte mit den Tabellen vergleichen. Optional können die von GitHub aktuell dokumentierten IPv6-Einträge ergänzt werden; widersprüchliche alte A-, AAAA- oder Wildcard-Records müssen dann bewusst entfernt werden.

### Bestehende Zoho-Mail-DNS-Einträge erhalten

**Alle vorhandenen Zoho-MX-, SPF- und DKIM-Einträge müssen unverändert bestehen bleiben oder anhand der aktuellen Werte im Zoho-Dashboard korrekt migriert werden.** Website-Records und Mail-Records haben unterschiedliche Aufgaben:

- Alle bestehenden MX-Einträge für den Mailzustellungspunkt nicht zugunsten der GitHub-A-Einträge löschen oder ersetzen.
- Der bestehende TXT-Eintrag mit `v=spf1` darf nicht einfach überschrieben werden. Eine Domain darf für SPF nur eine wirksame SPF-TXT-Policy besitzen. Nur die von Zoho beziehungsweise der tatsächlichen E-Mail-Konfiguration verlangten Bestandteile in diesen einen Eintrag integrieren.
- Alle Zoho-DKIM-CNAME/TXT-Einträge und Selector-Namen beibehalten und nicht mit den `www`- oder Domain-Verifizierungsrecords verwechseln.
- DMARC kann separat eingerichtet oder beibehalten werden, sofern der organisatorisch festgelegte Wert fachlich geprüft wurde. Keine DMARC-Policy ohne Kenntnis der tatsächlichen Mailquellen erfinden.

Bei INWX ist der in Formularen verwendete Hostname abhängig von der Zone (`@`, leer oder Domainname). Vor einer Änderung eine Kopie der aktuellen DNS-Zone beziehungsweise Export anlegen.

## 7. Formspree einrichten

1. Bei Formspree ein Konto anlegen und ein neues Formular erstellen.
2. Im Formularziel beziehungsweise den Einstellungen ausschließlich `service@rheinhessen-ki.de` als Empfänger konfigurieren. Diese Adresse ist absichtlich **nicht** als frei manipulierbarer Formularparameter im HTML enthalten.
3. Prüfen, ob der Formspree-Vertrag beziehungsweise ein AV-Vertrag (DPA), die Datenstandorte, Unterauftragsverarbeiter und Übermittlungsmechanismen zur geplanten Verarbeitung passen. Das muss vor dem realen Empfang personenbezogener Nachrichten abgeschlossen werden.
4. Spam-Filter und – sofern im Produktivplan angeboten und datenschutzrechtlich passend dokumentiert – weitere Formspree-Schutzmechanismen aktivieren. Die Website sendet ein Honeypot-Feld `_gotcha`; Bots sollten damit herausgefiltert werden, ohne eine externe Captcha-Komponente einzubinden.
5. Den bereitgestellten Endpunkt im Format `https://formspree.io/f/…` kopieren. Das Projekt akzeptiert bewusst nur dieses erwartete Format; ein erfundener Platzhalter ist nicht aktiv.
6. Die Formulareinschränkungen so setzen, dass sie zur Produktionsdomain `https://rheinhessen-ki.de` passen, soweit Formspree dies erlaubt.
7. Eine reale Testanfrage absenden und prüfen: HTTP-Weiterleitung, Zustellung bei Zoho, Empfang im Formspree-Dashboard, Spam-Verhalten und die sichtbare Erfolgsmeldung.

Die Website liest Name, E-Mail-Adresse, optional Betreff und Nachricht aus. Sie übermittelt keine personenbezogenen Werte in der URL und protokolliert keine Formulardaten im Client.

## 8. Formular-Endpunkt konfigurieren

Für lokale Entwicklung die Variable in `.env` setzen:

```dotenv
PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/IHRE_REALE_ID
```

Für GitHub Pages die gleiche Variable als **Actions Repository Variable** (`PUBLIC_FORMSPREE_ENDPOINT`) anlegen. Nach einer Änderung den Workflow neu ausführen, denn Astro ersetzt den Wert beim Build. GitHub Pages baut keine Werte zur Laufzeit neu.

Ein leerer, falsch aufgebauter oder nicht zu Formspree gehörender Wert führt nicht zu einer Scheinübermittlung. Das Formular zeigt dann eine verständliche Meldung und bietet als Fallback die E-Mail-Adresse an.

Die `PUBLIC_`-Benennung ist eine technische Astro-Vorgabe, nicht die Kennzeichnung einer geheimen Variable. Niemals API-Token als `PUBLIC_*` ablegen.

## 9. Zoho Mail konfigurieren

1. Domain `rheinhessen-ki.de` im vorhandenen Zoho-Mail-Konto verifizieren.
2. Postfach `service@rheinhessen-ki.de` beziehungsweise den gewählten Alias vollständig einrichten.
3. Die von Zoho angezeigten MX-Einträge bei INWX übernehmen. Bestehende gültige Zoho-Einträge beim Websitesetup nicht entfernen oder duplizieren.
4. Die bestehende SPF-Richtlinie beibehalten und nur nach Zoho-Vorgabe anpassen; nicht mehrere aktive `v=spf1`-TXT-Einträge erzeugen.
5. DKIM im Zoho-Dashboard aktivieren und den exakt angezeigten Selector/Host sowie Zielwert bei INWX setzen. Den Eintrag nicht durch generische Beispielwerte ersetzen.
6. DMARC anhand der realen Absenderquellen und internen Richtlinie prüfen.
7. Absender, Empfang, Spam-Zustellung sowie Antworten an Formspree-Benachrichtigungen testen.
8. Datenresidenz, Vertrag, AVV und Drittlandübermittlungen in der vorbereiteten Datenschutzerklärung ergänzen.

Die im Repository enthaltene Datenschutzerklärung ist ausdrücklich ein Entwurf und nennt offene Punkte mit eckigen Klammern. Sie muss anhand der tatsächlich abgeschlossenen Zoho-, GitHub- und Formspree-Konfiguration rechtlich vervollständigt werden.

## 10. Deployment und Fehlerbehebung

Deployment prüfen:

1. Push auf `main`.
2. **GitHub → Actions → Deploy Astro site to GitHub Pages** öffnen.
3. Prüfen, ob `npm ci`, `npm run build` und `Deploy to GitHub Pages` grün sind.
4. Produktionsdomain aufrufen und HTTPS, alle Routen, Sitemap und Formularzustand testen.

Häufige Fehler:

- **`npm ci` schlägt fehl:** `package-lock.json` muss mit `package.json` synchron sein. Lokale Pakete ggf. mit `npm install` regenerieren und die Lockdatei committen.
- **`pages-build-deployment` meldet Jekyll-/YAML-Fehler:** Das ist ein paralleler Branch-Deployment-Fehler, nicht der Astro-Build. Unter **Settings → Pages → Build and deployment** zwingend **GitHub Actions** auswählen. Der erfolgreiche Workflow heißt `Deploy Astro site to GitHub Pages`. Danach erneut auf `main` pushen; alte fehlerhafte Jekyll-Läufe müssen nicht repariert werden.
- **404 auf Unterseiten:** Die GitHub-Pages-Quelle muss GitHub Actions sein; keine alte Branch-Quelle parallel verwenden. Die CNAME-Datei darf nicht aus `dist/` entfernt werden.
- **Formular meldet „noch nicht freigeschaltet“:** Die Variable heißt exakt `PUBLIC_FORMSPREE_ENDPOINT`, ist als Repository-Variable hinterlegt und der Workflow wurde nach dem Eintragen neu ausgeführt.
- **Formspree antwortet mit 4xx:** Domainfreigabe, Formularstatus, Endpunkt-ID und Formspree-Plan prüfen. Keine Nachrichten werden von der Website fälschlich als erfolgreich dargestellt, da nur HTTP-2xx als Erfolg gilt.
- **GitHub zeigt kein gültiges Zertifikat:** DNS-Zielwerte, vorhandene widersprüchliche CNAME/AAAA-Einträge und die exakte Custom-Domain-Eingabe prüfen. Danach genügend Zeit für DNS/Caches einplanen.
- **E-Mail funktioniert nicht:** GitHub-DNS-Einträge getrennt von Zoho-MX, SPF und DKIM prüfen. Die A-Einträge dürfen die MX-/TXT-/DKIM-Zone nicht ersetzen.

## Projektstruktur

```text
.
├── .github/workflows/deploy.yml
├── public/
│   ├── CNAME
│   ├── favicon.svg
│   ├── og-default.svg
│   └── robots.txt
├── src/
│   ├── components/
│   ├── config/site.ts
│   ├── layouts/
│   ├── pages/
│   └── styles/
├── astro.config.mjs
└── package.json
```

Geschäftliche Daten und Navigationsmetadaten liegen zentral in `src/config/site.ts`. Inhaltsänderungen erfolgen in den jeweiligen Seiten unter `src/pages/`.

## Abschließende Prüfliste vor Freigabe

- [ ] Impressum mit echter Rechtsform, Person/Firma, Anschrift und Pflichtangaben vervollständigen und rechtlich prüfen.
- [ ] Datenschutzerklärung mit Verantwortlichem, Empfängern, Rechtsgrundlagen, Speicherdauern und Aufsichtsbehörde vervollständigen und rechtlich prüfen.
- [ ] GitHub Pages als Quelle auf GitHub Actions stellen.
- [ ] Custom Domain setzen, DNS bei INWX korrekt setzen und HTTPS erzwingen.
- [ ] Bestehende Zoho-MX-, SPF- und DKIM-Records kontrollieren und erhalten.
- [ ] Zoho-Postfach `service@rheinhessen-ki.de` und Auslieferung testen.
- [ ] Formspree erstellen, Empfänger dort fest konfigurieren und AVV/Drittlandfrage prüfen.
- [ ] `PUBLIC_FORMSPREE_ENDPOINT` als Actions-Variable setzen und einen echten End-to-End-Test ausführen.
- [ ] Alle Screens auf Mobil- und Desktopbreiten sowie Tastaturnavigation prüfen.
- [ ] Produktionsbuild und Linkprüfung nach jeder inhaltlichen Änderung wiederholen.
