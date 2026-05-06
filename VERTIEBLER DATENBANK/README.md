# Vertriebler‑Hub

Dies ist die **Vertriebler‑Hub**‑Web‑App, die Sie lokal erstellt und jetzt auf einem statischen Hosting‑Dienst (z. B. GitHub Pages, Netlify oder Vercel) veröffentlichen können.

## Was ist enthalten?
- `index.html` – UI‑Grundgerüst
- `style.css` – Styling (inkl. modernes Dark‑Mode‑Design)
- `app.js` – Anwendungscode (jetzt mit **jsonbin.io**‑Backend)
- `jsonbin.js` – Wrapper‑Modul für das JSON‑Bin‑Storage
- `README.md` – diese Anleitung
- `.gitignore` – typische Ausschlüsse
- `.github/workflows/pages.yml` – GitHub‑Actions‑Workflow zum automatischen Deploy nach GitHub Pages (optional)

## Schnell‑Start (lokal)
```bash
# Im Projekt‑Ordner (VERTIEBLER DATENBANK) starten
npx -y http-server@latest ./ -p 8080
```
Öffnen Sie http://127.0.0.1:8080 im Browser.  Die App lädt die Daten aus **jsonbin.io** (nachdem Sie die Platzhalter in `jsonbin.js` ersetzt haben).

## Online‑Veröffentlichung (empfohlen: GitHub Pages)
1. **Git‑Repository anlegen**
   - Auf GitHub ein neues Repository erstellen (z. B. `vertriebshub`).
2. **Lokales Repository initialisieren & Dateien committen**
   ```bash
   git init
   git add .
   git commit -m "Initial commit – Vertriebler‑Hub"
   git branch -M main
   git remote add origin https://github.com/<USERNAME>/<REPO>.git
   git push -u origin main
   ```
   (Ersetzen Sie `<USERNAME>` und `<REPO>` durch Ihre Angaben.)
3. **GitHub Pages aktivieren**
   - In den Repository‑Einstellungen → *Pages* → Quelle: `main`‑Branch → `/ (root)`.
   - GitHub erstellt eine URL wie `https://<USERNAME>.github.io/<REPO>/`.
4. **Fertig!** – Ihre Vertriebler‑Hub‑App ist nun überall erreichbar.

## Optional: Automatischer Deploy via GitHub Actions
Der Datei `.github/workflows/pages.yml` liegt bereits ein einfacher Workflow bei. Sobald Sie in den `main`‑Branch pushen, wird automatisch die Seite gebaut und auf GitHub Pages veröffentlicht.

## Hinweis zu `jsonbin.js`
Öffnen Sie die Datei `jsonbin.js` und ersetzen Sie:
```js
export const BIN_ID = "YOUR_BIN_ID";   // z. B. 5f9c4e2a8e1c2a001c7b9d4e
export const API_KEY = "YOUR_PUBLIC_API_KEY"; // aus jsonbin.io‑Dashboard
```
Damit speichert die App alle Daten zentral und ist für alle Benutzer synchron.

---
**Support** – Wenn Sie Fragen zum Deployment haben, melden Sie sich gern!
