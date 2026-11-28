# ePortfolio — Mathieu Brunot

Site statique (HTML/CSS/JS, sans framework ni build), design moderne (fond « aurora », cartes en verre, grille bento), bilingue EN/FR, répondant au cadre CAM L3 FISA :
6 onglets **Welcome · Projects · Career · Mobility · Passions · Civic Engagement**.
Rendu attendu sur Moodle le **3 décembre 2026, 18 h**.

## Aperçu en local

```bash
cd "/home/n7student/Documents/N7/26-27/CAM/eportfilio/site"
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Langues (EN / FR)

Chaque texte existe deux fois, côte à côte dans `index.html` :

```html
<span class="en">Projects</span><span class="fr">Projets</span>
<p class="en">English paragraph…</p>
<p class="fr">Paragraphe en français…</p>
```

Le CSS n'affiche que la langue active. Le bouton EN/FR en haut à droite mémorise le choix.
Langue par défaut : anglais. Lien direct en français : `…/index.html?lang=fr` (ou `?lang=en`).
Pour les attributs (texte alternatif des images, aria-label) : `alt` = anglais, `data-alt-fr` = français.

## Structure

```
index.html          tout le contenu (un <section class="panel"> par onglet)
css/style.css       design (thème clair/sombre automatique)
css/fonts.css       polices auto-hébergées : Geist, Geist Mono, Instrument Serif (RGPD)
js/main.js          onglets (#welcome, #projects…), langue, thème, animations, filtres, lightbox
assets/img/         portrait (recadré) + images ERABLE extraites de la soutenance
assets/docs/        PDF à déposer (CV, lettre, vidéo…)
assets/fonts/       fichiers woff2
```

## À compléter (encadrés orange ✎ sur le site)

Chercher `todo` dans `index.html`. Les encadrés disparaissent à l'impression mais restent
visibles en ligne : **les retirer avant le rendu**.

| Onglet | À faire |
|---|---|
| Welcome | Nom de l'entreprise d'alternance (hero + carte « Now / Maintenant ») |
| Projects | Missions en entreprise (méthode STAR, validé par ton tuteur) |
| Career | Offre d'emploi réelle (titre, entreprise, lien/capture) ; `assets/docs/CV_Mathieu_Brunot_EN.pdf` et `Cover_Letter_Mathieu_Brunot_EN.pdf` **sans téléphone ni adresse** ; 2 entretiens My Job Glasses ; vidéo pitch 3 min (`<video>` dans `.video-frame`) ; passer les `data-status` de la checklist à `done` (la barre de progression se met à jour seule) |
| Mobility | Vérifier les partenariats N7 (Tallinn, Montréal) et le site international de l'employeur |
| Civic | Heures validées : changer `data-hours="0"` sur `.ring-card` (l'anneau se met à jour seul) ; 2e engagement |

## Publication future sur le NAS Synology (pour plus tard)

1. Installer **Web Station** (Centre de paquets), qui crée le dossier partagé `web`.
2. Copier le contenu de `site/` dans `web/eportfolio/` (ou comme site virtuel dédié).
3. Exposer : nom de domaine (DDNS Synology ou le tien), redirection des ports 80/443 sur la box,
   certificat **Let's Encrypt** (Panneau de configuration → Sécurité → Certificat).
4. Tester le lien depuis un autre appareil / réseau 4G avant de le déposer sur Moodle.

Le site n'utilise aucun traceur ni service externe : rien d'autre à configurer.
