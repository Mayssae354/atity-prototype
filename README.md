# ATITY — Prototype d'interface (aperçu)

**Aperçu de la future interface : données d'exemple.** Prototype front-end cliquable, sans backend ni appel API externe. UI en français, responsive (desktop first, mobile adapté).

> ATITY est un tiers de confiance au Maroc (Fès-Meknès) pour trouver des ateliers qualifiés, piloter le dossier et contrôler la qualité de pièces usinées sur mesure. ATITY n'est ni le fabricant ni le vendeur de la pièce : l'atelier fabrique et facture la pièce, ATITY facture son service.

**Source de vérité** : les conversations WhatsApp (`Minko.zip`, `ATITY.zip`) et le script validé de la vidéo de présentation, qui actent le cap **ATITY / v5** (100 % Maroc, 48 h max, 2 BC 50/50, tarif 300/500 DH ou 10 % HT, urgence +50 % sur la prestation avec accord écrit). Le PDF « Cahier des charges - Site prototype (MVP concierge) » est une **version antérieure** (ITRI, Europe, DDP/EUR.1, commission 20 %) remplacée par ces décisions ; ses règles obsolètes ne sont pas implémentées.

## Lancer le projet

```bash
npm install
npm run dev
```

Puis ouvrir l'URL affichée par Vite (généralement `http://localhost:5173`).

Autres commandes :

```bash
npm run build   # vérification TypeScript + build de production
npm run test    # 5 tests unitaires de la fonction de tarification (dont les 4 exigés)
npm run preview # sert le build de production sur http://localhost:4173
```

## Kanban & suivi (Mayssae & Minko)

- **Tableau GitHub Projects (Kanban)** : https://github.com/users/Mayssae354/projects/6 — colonnes `Todo / In Progress / Done`, champs `Responsable`, `Phase`, `Priorité`, `Avancement` ; 24 issues liées au dépôt.
- **Milestones** : `M1 · Cadrage v5 & décisions fondateurs`, `M2 · Validation terrain PME (seuil 5/10)`, `M3 · Ateliers qualifiés & non-contournement`, `M4 · Première commande test`, `M5 · Juridique, site & communication`.
- **Labels** : priorité (`P0 · Blocage`, `P1 · Prioritaire`, `P2 · À planifier`), responsable (`Minko`, `Mayssae`, `Équipe`, `Expert externe`), thèmes (`Terrain PME`, `Ateliers`, `Juridique & fiscal`, `Produit & site`, `Première commande`, `Communication`, `Décision écrite`, `Documentation`).

## Déploiement

- **En ligne (Vercel)** : https://atity-prototype.vercel.app — projet `mayssae354s-projects/atity-prototype`, connecté au dépôt GitHub ; chaque push sur `main` déclenche un déploiement de production. Configuration dans `vercel.json` (Vite, `npm run build`, `dist`).
- **Dépôt GitHub** : https://github.com/Mayssae354/atity-prototype
- **Local** : `npm run build` génère un site statique autonome dans `dist/` (aucun backend, aucun appel API), servi par `npm run preview` sur le port `4173` (accessible sur le réseau local via l'IP de la machine).

## Structure des dossiers

```text
public/                  # favicon ; si /public/logo.png existe, le logo peut y être déposé
src/
  config.ts              # coordonnées de contact (WhatsApp, e-mail) et tagline
  types.ts               # Entreprise, Demande, Atelier, Machine, Offre, Commande,
                         # ControleQualite, Entretien, Message, rôles et statuts
  data/seed.ts           # 6 demandes, 4 ateliers (Fès/Meknès), 10 entretiens, offres,
                         # commandes, contrôles qualité, messages — tous « Exemple »
  lib/
    pricing.ts           # calculerFraisService() : fonction pure de tarification
    pricing.test.ts      # tests unitaires Vitest
    ui.tsx               # rôles, 7 étapes, correspondance statut -> étape, badges
  components/
    Layout.tsx           # bannière permanente, en-tête, sélecteur de rôle, navigation, pied de page
    JourneyTimeline.tsx  # parcours en 7 étapes (horizontal desktop / vertical mobile)
  pages/
    Landing.tsx                # A. Page d'accueil
    DemandeForm.tsx            # B. Formulaire demande multi-étapes + confirmation ATITY-000X
    ClientDossiers.tsx         # C + D. Suivi (timeline, messages, documents) et Offre / 2 BC
    QualityView.tsx            # E. Contrôle qualité (cotes, décision, verrouillage livraison)
    WorkshopRegistration.tsx   # F. Inscription atelier + clause de non-contournement
    TeamDashboard.tsx          # G. Kanban, table filtrée, ateliers, constructeur d'offre, alertes
    FieldTracker.tsx           # H. Entretiens terrain + jauge Go / No-Go
  App.tsx                      # état local (mock) et navigation entre écrans
```

## Règles implémentées

- **Périmètre** : 100 % Maroc, Fès-Meknès. Aucune référence à l'export, ni `DDP`, ni `EUR.1`. Transport et matière hors service.
- **Rôles** : sélecteur « Voir en tant que : Client / Atelier / Équipe » dans l'en-tête (sans connexion). Équipe : Minko (terrain, ateliers, QC) et Mayssae (tech, suivi).
- **Parcours** : 7 étapes (Besoin déposé → Qualification technique → Ateliers consultés et prix → Offre envoyée → Suivi de production → Contrôle qualité avant livraison → Livraison et facturation) et statuts `reçue, en qualification, en chiffrage, offre envoyée, acceptée, en fabrication, contrôle qualité, livrée, perdue` (avec motif).
- **Référence obligatoire** : `ATITY-0001`… générée à la création, affichée sur le dossier, les documents et automatiquement préfixée à chaque message envoyé dans la messagerie type WhatsApp.
- **Engagement** : « Offre sous 48 h maximum » et suivi humain WhatsApp/téléphone.
- **Tarification (`src/lib/pricing.ts`)** :
  - frais ATITY = `max(300 DH, 10 % du prix pièce HT)` ;
  - déplacement sur site → `max(500 DH, 10 %)` ;
  - urgence « Machine à l'arrêt » → `+50 %` sur les frais ATITY **uniquement**, jamais sur la pièce, et uniquement après validation écrite (case à cocher + saisie `J'ACCEPTE`) avant lancement.
  - Tests : `1 500 → 300`, `8 000 → 800`, `1 500 + déplacement → 500`, `8 000 + urgence → 1 200` (+ test complémentaire sur l'invariance du prix pièce).
- **2 bons de commande / 2 factures** : BC 1 = pièce (client → atelier), BC 2 = service ATITY (client → ATITY), affichés côte à côte avec la même barre de progression 50 % à la commande / 50 % à la validation.
- **Qualité** : tableau cotes demandées vs mesurées avec ✓ vert / ✕ rouge, emplacements photos, décision « Conforme / Reprise immédiate ». La livraison n'est débloquée que si le contrôle est conforme.
- **Ateliers** : badges `à contacter, contacté, visité, audité` et `partenaire` affiché « qualifié » ; taux horaire marqué confidentiel ; clause de non-contournement.
- **Alertes** : badges visuels « sans réponse atelier >12 h » et « >18 h » dans le tableau de bord (purement visuels).
- **Entretiens terrain** : 10 entretiens d'exemple (3 PME cochent les trois cases) ; jauge « au moins 5 PME sur 10 cochent les trois cases », experts et intermédiaires exclus du calcul.
- **Vocabulaire** : pas de « garantie », « partenaires » (→ « ateliers qualifiés »), « DDP », « EUR.1 » ni « clients » dans les textes commerciaux. Pas de témoignage, logo ou chiffre inventé présenté comme réel. Bannière permanente : « Aperçu de la future interface : données d'exemple ».

## Ce qui est simulé (mock)

- Toutes les entreprises, demandes, ateliers, machines, offres, commandes, contrôles qualité et entretiens sont des **données d'exemple** dans `src/data/seed.ts`.
- Aucun envoi de fichier : les cases « Plan PDF ou STEP » et « Photos » sont des indicateurs de présence, sans stockage ni upload.
- Aucun paiement, facture réelle, SMS, WhatsApp ou e-mail : la messagerie, l'acceptation d'offre, les décisions qualité, les changements de statut et l'inscription atelier modifient uniquement l'état React en mémoire (réinitialisé au rechargement).
- Les coordonnées de contact affichées dans le pied de page (`src/config.ts`) sont les coordonnées ATITY : WhatsApp `0649929835`, e-mail `atity.ma@gmail.com`.
- Les alertes 12 h / 18 h sont des badges visuels calculés sur les données d'exemple, sans minuteur ni notification.
- Le contrôle qualité n'effectue aucune mesure réelle : les cotes et photos sont des emplacements d'exemple.
