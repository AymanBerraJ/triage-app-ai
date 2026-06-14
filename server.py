import json
from http.server import HTTPServer, SimpleHTTPRequestHandler
from pathlib import Path

BASE_DIR = Path(__file__).parent
MESSAGES_DIR = BASE_DIR / "messages"
PORT = 8765

MAIL_ENTREPRISE = "contact@masociete-exemple.fr"


class TriageHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(200)
        self.end_headers()

    def do_GET(self):
        if self.path == "/load-messages":
            self._load_messages()
            return
        super().do_GET()

    def _load_messages(self):
        messages = []
        ids_vus = set()

        for categorie in ("spam", "demande", "plainte"):
            dossier = MESSAGES_DIR / categorie
            if not dossier.exists():
                continue

            for fichier in sorted(dossier.glob("MSG-*.txt")):
                contenu = fichier.read_text(encoding="utf-8")
                expediteur = ""
                msg_id = int(fichier.stem.replace("MSG-", ""))
                texte = ""
                corps = False

                for ligne in contenu.split("\n"):
                    if ligne.startswith("De: "):
                        expediteur = ligne[4:]
                    elif ligne.startswith("ID: "):
                        msg_id = int(ligne[4:])
                    elif ligne == "" and not corps:
                        corps = True
                    elif corps:
                        texte += ligne + "\n"

                while msg_id in ids_vus:
                    msg_id += 1
                ids_vus.add(msg_id)

                messages.append({
                    "id": msg_id,
                    "from": expediteur or "inconnu@client.com",
                    "text": texte.strip(),
                })

        messages.sort(key=lambda m: m["id"])
        next_id = max((m["id"] for m in messages), default=0) + 1

        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(
            json.dumps({"ok": True, "messages": messages, "nextId": next_id}).encode()
        )

    def do_POST(self):
        if self.path != "/save":
            self.send_response(404)
            self.end_headers()
            return

        length = int(self.headers.get("Content-Length", 0))
        data = json.loads(self.rfile.read(length))

        categorie = data["categorie"]
        msg = data["message"]
        mail_entreprise = data.get("mail_entreprise", MAIL_ENTREPRISE)

        if categorie not in ("spam", "demande", "plainte"):
            self.send_response(400)
            self.end_headers()
            return

        dossier = MESSAGES_DIR / categorie
        dossier.mkdir(parents=True, exist_ok=True)

        fichier = dossier / f"MSG-{msg['id']:03d}.txt"
        contenu = (
            f"Destinataire: {mail_entreprise}\n"
            f"De: {msg['from']}\n"
            f"Catégorie: {categorie}\n"
            f"ID: {msg['id']}\n\n"
            f"{msg['text']}"
        )
        fichier.write_text(contenu, encoding="utf-8")

        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(
            json.dumps({"ok": True, "path": str(fichier.relative_to(BASE_DIR))}).encode()
        )


if __name__ == "__main__":
    print(f"Serveur Triage App : http://localhost:{PORT}")
    print(f"Ouvrez : http://localhost:{PORT}/Triage%20App.html")
    print("Les messages seront enregistres dans le dossier messages/")
    HTTPServer(("localhost", PORT), TriageHandler).serve_forever()
