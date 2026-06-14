// ← Remplacez par votre mail société/personnel
const MAIL_ENTREPRISE = "contact@masociete-exemple.fr";

const messages = [
    {
        id: 1,
        from: "promo@deal-max.net",
        text: "Félicitations ! Vous avez gagné 1 000 000 €. Cliquez ici maintenant pour réclamer votre prix gratuit avant expiration.",
    },
    {
        id: 2,
        from: "alert@secure-bank.io",
        text: "URGENT : Votre compte sera suspendu sous 24h. Envoyez immédiatement vos coordonnées bancaires pour éviter la fermeture.",
    },
    {
        id: 3,
        from: "marie.dupont@email.com",
        text: "Bonjour, pourriez-vous m'envoyer une copie de ma dernière facture ? Je n'arrive pas à la retrouver dans mon espace client. Merci.",
    },
    {
        id: 4,
        from: "pierre.martin@email.com",
        text: "Je souhaiterais connaître les délais de livraison pour la France métropolitaine. Proposez-vous la livraison express ?",
    },
    {
        id: 5,
        from: "sophie.bernard@email.com",
        text: "Je suis très déçue, ma commande est arrivée avec 5 jours de retard et le produit était abîmé à la réception.",
    },
    {
        id: 6,
        from: "lucas.renard@email.com",
        text: "Cela fait 3 semaines que j'attends mon remboursement. Aucune réponse du service client. C'est inacceptable, je veux une solution immédiate.",
    },
];

const regles = {
    spam: [
        "gagné", "gagnez", "million", "millions", "gratuit", "gratuite", "gratuitement",
        "cliquez", "clique", "cliquer", "urgent", "urgence", "suspendu", "suspension",
        "coordonnées bancaires", "numéro de carte", "cvv", "code secret", "mot de passe",
        "réclamer", "réclamez", "promo", "promotion", "deal", "offre limitée",
        "offre exceptionnelle", "félicitations", "félicitation", "vous avez gagné",
        "loterie", "jackpot", "cadeau", "cadeaux", "sans engagement", "100% gratuit",
        "bitcoin", "crypto", "investissement garanti", "rendement", "profit rapide",
        "viagra", "casino", "pari", "paris sportifs", "héritage", "héritier",
        "nigéria", "prince", "transfert d'argent", "western union", "paypal suspendu",
        "compte bloqué", "compte verrouillé", "action requise", "confirmez votre identité",
        "vérification obligatoire", "dernier avertissement", "expire aujourd'hui",
        "offre expire", "ne manquez pas", "dernière chance", "abonnez-vous maintenant",
        "désinscrire", "gagner de l'argent", "revenu passif", "travail à domicile",
        "http://", "https://", "www.", "bit.ly", "goo.gl", "cliquez ici",
        "offre spéciale", "prix cassé", "soldes exceptionnels", "bon plan",
        "newsletter spam", "courrier indésirable", "arnaque", "escroquerie",
        "phishing", "hameçonnage", "faux compte", "faux message","argent","argent brut",
    ],
    plainte: [
        "déçu", "déçue", "déçus", "retard", "retardé", "abîmé", "abîmée", "cassé", "cassée",
        "inacceptable", "remboursement", "rembourser", "problème", "problèmes",
        "mécontent", "mécontente", "plainte", "plaintes", "réclamation", "réclamer",
        "insatisfait", "insatisfaite", "n'aime pas", "ne le recommande pas",
        "recommande pas", "mauvais", "mauvaise", "nul", "nulle", "horrible",
        "décevant", "décevante", "médiocre", "pas content", "pas contente",
        "pas satisfait", "pas satisfaite", "scandaleux", "scandaleuse", "honteux",
        "honteuse", "inadmissible", "incompétent", "incompétente", "négligence",
        "arnaque", "tromperie", "trompé", "trompée", "volé", "volée", "escroquerie",
        "service déplorable", "aucune réponse", "jamais reçu", "toujours pas",
        "c'est inadmissible", "je suis furieux", "je suis furieuse", "colère",
        "insultant", "insultante", "manque de respect", "pas de sourire",
        "pas de bonjour", "accueil", "clientèle", "ne recommande pas",
    ],
    demande: [
        "pourriez-vous", "pourrais-je", "puis-je", "est-ce que", "est ce que",
        "souhaiterais", "souhaiterions", "je voudrais", "j'aimerais", "je souhaite",
        "je désire", "connaître", "savoir", "envoyer", "envoyez", "transmettre",
        "question", "questions", "information", "informations", "renseignement",
        "renseignements", "délai", "délais", "demande", "demander", "merci",
        "comment", "pourquoi", "quand", "où", "combien", "quel", "quelle",
        "quels", "quelles", "est-il possible", "serait-il possible", "avez-vous",
        "auriez-vous", "pouvez-vous", "peut-on", "besoin de", "j'ai besoin",
        "aide", "assistance", "support", "accompagnement", "guide", "mode d'emploi",
        "procédure", "démarche", "étapes", "comment faire", "comment puis-je",
        "devis", "tarif", "tarifs", "prix", "coût", "facture", "facturation",
        "commande", "commander", "réserver", "réservation", "disponibilité",
        "disponible", "stock", "livraison", "expédition", "suivi", "tracking",
        "horaires", "ouverture", "adresse", "localisation", "contact", "contacter",
        "rappeler", "rappel", "téléphoner", "appeler", "écrire", "mail",
        "email", "courriel", "copie", "duplicata", "document", "attestation",
        "certificat", "justificatif", "modifier", "changer", "mettre à jour",
        "corriger", "annuler", "résilier", "prolonger", "renouveler", "souscrire",
        "abonnement", "compte", "espace client", "mot de passe oublié",
        "réinitialiser", "activer", "désactiver", "option", "formule", "offre",
        "catalogue", "brochure", "documentation", "conditions", "garantie",
        "retour produit", "échange", "sav", "service après-vente", "conseil",
        "recommandation", "avis", "est-ce possible", "y a-t-il", "existe-t-il",
    ],
};

const colonnes = {
    spam: document.getElementById("colSpam"),
    demande: document.getElementById("colDemande"),
    plainte: document.getElementById("colPlainte"),
};

const compteurs = {
    spam: document.getElementById("countSpam"),
    demande: document.getElementById("countDemande"),
    plainte: document.getElementById("countPlainte"),
};

const addForm = document.getElementById("addForm");
const messageInput = document.getElementById("messageInput");
const statusText = document.getElementById("statusText");
const saveStatus = document.getElementById("saveStatus");
const companyMailLink = document.getElementById("companyMailLink");

const API_BASE = "http://localhost:8765";
const API_URL = `${API_BASE}/save`;
const LOAD_URL = `${API_BASE}/load-messages`;

companyMailLink.href = `mailto:${MAIL_ENTREPRISE}`;
companyMailLink.textContent = MAIL_ENTREPRISE;
let nextId = 7;

function classifier(texte) {
    const lower = texte.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const original = texte.toLowerCase();
    const scores = { spam: 0, plainte: 0, demande: 0 };

    for (const [categorie, mots] of Object.entries(regles)) {
        mots.forEach((mot) => {
            const motNorm = mot.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
            if (lower.includes(motNorm) || original.includes(mot.toLowerCase())) {
                scores[categorie]++;
            }
        });
    }

    if (/\?/.test(texte)) scores.demande += 3;
    if (/(https?:\/\/|www\.)/i.test(texte)) scores.spam += 4;
    if (/(^|\s)(comment|pourquoi|quand|ou|combien|quel|quelle)\b/i.test(lower)) {
        scores.demande += 2;
    }
    if (/(urgent|gratuit|gagnez|cliquez)/i.test(lower)) scores.spam += 2;
    if (/(pas content|n'aime pas|inacceptable|deçu|deçue|plainte|recommande pas)/i.test(lower)) {
        scores.plainte += 2;
    }
    if (/(bonjour|bonsoir).*(pourriez|pourrais|souhait|voudrais|aimerais)/i.test(lower)) {
        scores.demande += 2;
    }

    const mots = texte.trim().split(/\s+/).length;
    const majuscules = (texte.match(/[A-ZÀ-Ü]/g) || []).length;
    if (mots > 3 && majuscules / texte.length > 0.35) scores.spam += 3;

    const max = Math.max(scores.spam, scores.plainte, scores.demande);

    if (max === 0) {
        if (/\?/.test(texte)) return "demande";
        if (/(pas|ne |n'|jamais|aucun)/i.test(lower)) return "plainte";
        return "demande";
    }

    if (scores.spam === max) return "spam";
    if (scores.plainte === max) return "plainte";
    return "demande";
}

function creerCarte(msg, categorie) {
    const card = document.createElement("div");
    card.className = "message-card";

    const meta = document.createElement("div");
    meta.className = "message-meta";

    const from = document.createElement("span");
    from.className = "message-from";
    from.textContent = msg.from;

    const tag = document.createElement("span");
    tag.className = "message-tag";
    tag.textContent = categorie;

    const text = document.createElement("p");
    text.className = "message-text";
    text.textContent = msg.text;

    meta.appendChild(from);
    meta.appendChild(tag);
    card.appendChild(meta);
    card.appendChild(text);

    return card;
}

function mettreAJourStatus() {
    const total = messages.length;
    statusText.textContent = `${total} message${total > 1 ? "s" : ""} analysé${total > 1 ? "s" : ""} et classé${total > 1 ? "s" : ""} automatiquement`;
}

function majSaveStatus(type, texte) {
    saveStatus.className = `save-status ${type}`;
    saveStatus.textContent = texte;
}

async function sauvegarderFichier(msg, categorie) {
    try {
        const res = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ categorie, message: msg, mail_entreprise: MAIL_ENTREPRISE }),
        });

        if (!res.ok) return false;

        majSaveStatus("ok", `Enregistré dans messages/${categorie}/MSG-${String(msg.id).padStart(3, "0")}.txt`);
        return true;
    } catch {
        majSaveStatus("warn", "Serveur hors ligne — lancez server.py pour sauvegarder dans des fichiers.");
        return false;
    }
}

function persisterMessages() {
    localStorage.setItem("triage_messages", JSON.stringify(messages));
    localStorage.setItem("triage_nextId", String(nextId));
}

function ajouterDansColonne(msg, categorie) {
    const col = colonnes[categorie];
    const empty = col.querySelector(".empty");
    if (empty) empty.remove();

    const card = creerCarte(msg, categorie);
    col.prepend(card);

    compteurs[categorie].textContent = col.querySelectorAll(".message-card").length;
}

function trierMessages() {
    const resultats = { spam: [], demande: [], plainte: [] };

    messages.forEach((msg) => {
        const categorie = classifier(msg.text);
        resultats[categorie].push(msg);
    });

    for (const [categorie, liste] of Object.entries(resultats)) {
        const col = colonnes[categorie];
        col.innerHTML = "";

        if (liste.length === 0) {
            col.innerHTML = '<p class="empty">Aucun message</p>';
        } else {
            liste.forEach((msg, i) => {
                const card = creerCarte(msg, categorie);
                card.style.animationDelay = `${i * 0.08}s`;
                col.appendChild(card);
            });
        }

        compteurs[categorie].textContent = liste.length;
    }

    mettreAJourStatus();
}

addForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const texte = messageInput.value.trim();
    if (!texte) return;

    const categorie = classifier(texte);
    const msg = {
        id: nextId++,
        from: "nouveau@client.com",
        text: texte,
    };

    messages.push(msg);
    ajouterDansColonne(msg, categorie);
    mettreAJourStatus();
    persisterMessages();
    sauvegarderFichier(msg, categorie);

    messageInput.value = "";
    messageInput.focus();
});

async function initialiser() {
    let charge = false;

    try {
        const res = await fetch(LOAD_URL);
        if (res.ok) {
            const data = await res.json();
            if (data.ok && data.messages.length > 0) {
                messages.length = 0;
                messages.push(...data.messages);
                nextId = data.nextId;
                charge = true;
            }
        }
    } catch {
        // serveur hors ligne
    }

    if (!charge) {
        const sauvegarde = localStorage.getItem("triage_messages");
        if (sauvegarde) {
            messages.length = 0;
            messages.push(...JSON.parse(sauvegarde));
            nextId = parseInt(localStorage.getItem("triage_nextId") || "7", 10);
        }
    }

    trierMessages();
    persisterMessages();
}

initialiser();
